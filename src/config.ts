import { IDriverConfiguration } from "./core";

export interface PrxAxiosDriverConfig extends IDriverConfiguration {
    headers: Record<string, string>;
    proxies: Record<string, string>;
    data?: any,
    storage?: {
        directory: string,
        files_prefix?: string
    }
}