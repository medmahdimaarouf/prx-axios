import { AxiosAction } from "./actions";
import { AxiosHttpAgent } from "./agent";
import { PrxAxiosDriverConfig } from "./config";
import { ConfiguredDriver, HttpAgentDriver, PrxDriver } from "./core";

@PrxDriver({
    agent: AxiosHttpAgent,
    baseAction: AxiosAction
})
export class PuppeteerDriver extends ConfiguredDriver<PrxAxiosDriverConfig> implements HttpAgentDriver<AxiosHttpAgent> {
    agent: AxiosHttpAgent;
    constructor(c: PrxAxiosDriverConfig) { super(c) }
    getAgent(): Promise<AxiosHttpAgent> {
        return new Promise((resolve, reject) => {

        })
    }

    loadAgent(): Promise<AxiosHttpAgent> {
        return new Promise((resolve, reject) => {

        })
    }
    closeAgent(): void {
        throw new Error("Method not implemented.");
    }
}

export * from "./actions";
export * from "./agent";