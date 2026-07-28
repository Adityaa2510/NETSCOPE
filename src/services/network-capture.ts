import type { HttpHeader, HttpMethod, NetworkRequest, RequestKind } from '@/types/network';

let counter = 0;
function nextId(): string {
  counter += 1;
  return `req_${Date.now()}_${counter}`;
}

function toHeaderList(
  headers: { name: string; value: string }[] | undefined,
): HttpHeader[] {
  return (headers ?? []).map((h) => ({ name: h.name, value: h.value }));
}

function getHeader(headers: HttpHeader[], name: string): string | undefined {
  return headers.find((h) => h.name.toLowerCase() === name.toLowerCase())?.value;
}

function classifyScheme(url: string): NetworkRequest['scheme'] {
  if (url.startsWith('https://')) return 'https';
  if (url.startsWith('http://')) return 'http';
  if (url.startsWith('wss://')) return 'wss';
  if (url.startsWith('ws://')) return 'ws';
  return 'other';
}

function classifyKind(url: string, mimeType: string, resourceType?: string): RequestKind {
  const scheme = classifyScheme(url);
  if (scheme === 'ws' || scheme === 'wss') return 'websocket';
  if (mimeType.includes('text/event-stream')) return 'sse';
  if (url.includes('graphql')) return 'graphql';
  if (resourceType === 'xhr') return 'xhr';
  if (resourceType === 'fetch') return 'fetch';
  if (resourceType === 'document') return 'document';
  if (mimeType.startsWith('application/json')) return 'fetch';
  return 'other';
}

/**
 * Normalizes a single chrome.devtools.network.Request (a HAR entry) into
 * NetScope's internal NetworkRequest. This is the one place in the app
 * that should ever touch the raw HAR shape.
 */
export function mapHarEntryToRequest(
  entry: chrome.devtools.network.Request,
): NetworkRequest {
  const { request, response, time, startedDateTime } = entry;
  const requestHeaders = toHeaderList(request.headers);
  const responseHeaders = toHeaderList(response.headers);

  let domain = '';
  try {
    domain = new URL(request.url).hostname;
  } catch {
    domain = 'unknown';
  }

  const mimeType = response.content?.mimeType ?? 'unknown';
  const timings = entry.timings;
  const timeToFirstByteMs =
    (timings?.blocked ?? 0) +
    (timings?.dns ?? 0) +
    (timings?.connect ?? 0) +
    (timings?.ssl ?? 0) +
    (timings?.send ?? 0) +
    (timings?.wait ?? 0);

  return {
    id: nextId(),
    method: request.method as HttpMethod,
    url: request.url,
    domain,
    protocol: response.httpVersion || request.httpVersion || 'unknown',
    scheme: classifyScheme(request.url),
    status: response.status,
    statusText: response.statusText,
    mimeType,
    kind: classifyKind(request.url, mimeType, (entry as { _resourceType?: string })._resourceType),
    requestHeaders,
    responseHeaders,
    cookies: (request.cookies ?? []).map((c) => ({
      name: c.name,
      value: c.value,
      domain: c.domain,
      path: c.path,
      expires: c.expires,
    })),
    requestBodySize: Math.max(request.bodySize ?? 0, 0),
    responseBodySize: Math.max(response.bodySize ?? response.content?.size ?? 0, 0),
    durationMs: time,
    timeToFirstByteMs,
    initiator: getHeader(requestHeaders, 'referer') ?? domain,
    startedAt: new Date(startedDateTime).getTime(),
  };
}

type RequestListener = (request: NetworkRequest) => void;

/**
 * Subscribes to chrome.devtools.network.onRequestFinished for the
 * inspected tab. This is the ONLY network-visibility mechanism NetScope
 * uses — it relies entirely on the supported DevTools API, the same one
 * that powers Chrome's own Network panel, rather than webRequest,
 * chrome.debugger, or any interception layer. As a consequence, capture
 * is scoped to the inspected tab and only happens while this DevTools
 * window is open, exactly like the native Network panel.
 */
export function startNetworkCapture(onRequest: RequestListener): () => void {
  const listener = (harEntry: chrome.devtools.network.Request) => {
    onRequest(mapHarEntryToRequest(harEntry));
  };

  chrome.devtools.network.onRequestFinished.addListener(listener);

  return () => {
    chrome.devtools.network.onRequestFinished.removeListener(listener);
  };
}
