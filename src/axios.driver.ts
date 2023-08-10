import { Axios } from 'axios';
import { AxiosHttpAgent } from './agent';
import { HttpAgentDriver, Injectable } from './core';
import { PrxAxiosModule } from './axios.module';

export class PrxAxiosDriverConfig {
  headers: Record<string, string>;
  proxies: Record<string, string>;
  data?: any;
  storage?: {
    directory: string;
    files_prefix?: string;
  };
}

@Injectable({
  provideIn: PrxAxiosModule,
})
export class PrxAxiosDriver implements HttpAgentDriver<AxiosHttpAgent> {
  agent: AxiosHttpAgent;
  config: PrxAxiosDriverConfig;
  constructor(c: PrxAxiosDriverConfig) {
    this.config = c;
  }
  getAgent(): Promise<AxiosHttpAgent> {
    return new Promise((resolve, reject) => {
      resolve(this.agent);
    });
  }

  loadAgent(): Promise<AxiosHttpAgent> {
    return new Promise((resolve, reject) => {
      this.agent = new AxiosHttpAgent(new Axios(this.config || {}));
      resolve(this.agent);
    });
  }
  closeAgent(): void {}
}
