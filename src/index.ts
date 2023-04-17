import { Axios } from "axios";
import { AxiosAction } from "./actions";
import { AxiosHttpAgent } from "./agent";
import { PrxAxiosDriverConfig } from "./config";
import { ConfiguredDriver, HttpAgentDriver, PrxDriver } from "./core";

@PrxDriver({
    agent: AxiosHttpAgent,
    baseAction: AxiosAction
})
export class AxiosDriver extends ConfiguredDriver<PrxAxiosDriverConfig> implements HttpAgentDriver<AxiosHttpAgent> {
    agent: AxiosHttpAgent;
    constructor(c: PrxAxiosDriverConfig) { super(c) }
    getAgent(): Promise<AxiosHttpAgent> {
        return new Promise((resolve, reject) => {
            resolve(this.agent)
        })
    }

    loadAgent(): Promise<AxiosHttpAgent> {
        return new Promise((resolve, reject) => {
            this.agent = new AxiosHttpAgent(new Axios(this.config || {}));
            resolve(this.agent);
        })
    }
    closeAgent(): void {

    }
}

export * from "./actions";
export * from "./agent";