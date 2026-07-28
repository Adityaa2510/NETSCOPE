export type HttpMethod =
  | 'GET'
  | 'POST'
  | 'PUT'
  | 'PATCH'
  | 'DELETE'
  | 'HEAD'
  | 'OPTIONS'
  | 'CONNECT'
  | 'TRACE';

export interface HttpHeader {
  name: string;
  value: string;
}

export interface RequestCookie {
  name: string;
  value: string;
  domain?: string;
  path?: string;
  expires?: string;
  httpOnly?: boolean;
  secure?: boolean;
  sameSite?: 'Strict' | 'Lax' | 'None' | 'Unspecified';
}

export type RequestKind = 'document' | 'xhr' | 'fetch' | 'websocket' | 'sse' | 'graphql' | 'other';

/**
 * NetScope's internal, normalized representation of one network request.
 * Built by mapping a chrome.devtools.network HAR entry — see
 * src/services/network-capture.ts — into a flatter shape the rest of the
 * app (store, security engine, tables, charts) can consume without ever
 * touching raw HAR again.
 */
export interface NetworkRequest {
  id: string;
  method: HttpMethod;
  url: string;
  domain: string;
  protocol: string; // e.g. "http/1.1", "h2", "h3"
  scheme: 'http' | 'https' | 'ws' | 'wss' | 'other';
  status: number;
  statusText: string;
  mimeType: string;
  kind: RequestKind;
  requestHeaders: HttpHeader[];
  responseHeaders: HttpHeader[];
  cookies: RequestCookie[];
  requestBodySize: number;
  responseBodySize: number;
  durationMs: number;
  timeToFirstByteMs: number;
  initiator: string;
  startedAt: number; // epoch ms
  isFavorite?: boolean;
}

export interface DashboardMetrics {
  totalRequests: number;
  successfulRequests: number;
  failedRequests: number;
  apiRequests: number;
  activeDomains: number;
  avgResponseTimeMs: number;
  totalBytesDown: number;
  totalBytesUp: number;
  securityScore: number;
}
