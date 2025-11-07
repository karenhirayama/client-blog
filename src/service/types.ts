export interface ApiConfig extends RequestInit {
  headers?: Record<string, string>;
  body?: any;
}
