import { Inject, PrxInjectable } from "@proxtractor/common";
import { Axios, AxiosRequestConfig, RawAxiosRequestHeaders } from "axios";

@PrxInjectable()
export class AxiosHttpAgentService {
  agent: Axios;

  constructor(@Inject('request-config',{optional:true}) options?: AxiosRequestConfig) {
    this.agent = new Axios(options || {});
  }

  get<AxiosResponse>(url: string, options?: { params?: Map<string, string>; headers?: Map<string, string> }): Promise<AxiosResponse> {
    return this.agent.get(
      url,
      options
        ? {
            params: options!.params,
            headers: this._parseHeaders(options!.headers),
          }
        : undefined
    );
  }

  post<AxiosResponse>(
    url: string,
    options?: {
      params?: Map<string, string>;
      body?: Object;
      headers?: Map<string, string>;
    }
  ): Promise<AxiosResponse> {
    return this.agent.post(
      url,
      options ? (options ? options!.body : undefined) : undefined,
      options
        ? {
            params: options!.params,
            headers: this._parseHeaders(options!.headers),
          }
        : undefined
    );
  }

  put<AxiosResponse>(
    url: string,
    options?: {
      params?: Map<string, string>;
      body?: Object;
      headers?: Map<string, string>;
    }
  ): Promise<AxiosResponse> {
    return this.agent.put(
      url,
      options ? options!.body : undefined,
      options
        ? {
            params: options!.params,
            headers: this._parseHeaders(options!.headers),
          }
        : undefined
    );
  }
  patch<AxiosResponse>(
    url: string,
    options?: {
      params?: Map<string, string>;
      body?: Object;
      headers?: Map<string, string>;
    }
  ): Promise<AxiosResponse> {
    return this.agent.patch(
      url,
      options ? options!.body : undefined,
      options
        ? {
            params: options!.params,
            headers: this._parseHeaders(options!.headers),
          }
        : undefined
    );
  }
  delete<AxiosResponse>(url: string, options?: { params?: Map<string, string>; headers?: Map<string, string> }): Promise<AxiosResponse> {
    return this.agent.delete(
      url,
      options
        ? {
            params: options!.params,
            headers: this._parseHeaders(options!.headers),
          }
        : undefined
    );
  }

  _parseHeaders(headers?: Map<string, string>): RawAxiosRequestHeaders {
    let result: RawAxiosRequestHeaders = {};
    for (let [key, value] of headers || new Map()) result[key] = value;
    return result;
  }
}
