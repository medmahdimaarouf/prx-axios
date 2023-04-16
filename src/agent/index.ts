import { Axios, RawAxiosRequestHeaders } from "axios";
import { HttpAgent } from "../core";

export class AxiosHttpAgent extends HttpAgent {

    agent: Axios;

    constructor(agent: Axios) {
        super()
        this.agent = agent;
    }

    post<AxiosResponse>(url: string, options?: { params?: Map<string, string>; body?: Object; headers?: Map<string, string>; }): Promise<AxiosResponse> {
        return this.agent.post(url, options!.body, { params: options!.params, headers: this._parseHeaders(options!.headers) });
    }
    get<AxiosResponse>(url: string, options?: { params?: Map<string, string>; headers?: Map<string, string>; }): Promise<AxiosResponse> {
        return this.agent.get(url/*, { params: options!.params, headers: this._parseHeaders(options!.headers) }*/);
    }
    put<AxiosResponse>(url: string, options?: { params?: Map<string, string>; body?: Object; headers?: Map<string, string>; }): Promise<AxiosResponse> {
        return this.agent.put(url, options!.body, { params: options!.params, headers: this._parseHeaders(options!.headers) });
    }
    patch<AxiosResponse>(url: string, options?: { params?: Map<string, string>; body?: Object; headers?: Map<string, string>; }): Promise<AxiosResponse> {
        return this.agent.patch(url, options!.body, { params: options!.params, headers: this._parseHeaders(options!.headers) });
    }
    delete<AxiosResponse>(url: string, options?: { params?: Map<string, string>, headers?: Map<string, string> }): Promise<AxiosResponse> {
        return this.agent.delete(url, { params: options!.params, headers: this._parseHeaders(options!.headers) });
    }

    _parseHeaders(headers?: Map<string, string>): RawAxiosRequestHeaders {
        let result: RawAxiosRequestHeaders = {};
        for (let [key, value] of headers || new Map()) result[key] = value;
        return result;
    }
}