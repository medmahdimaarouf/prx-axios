import { AxiosResponse } from "axios";
import { JSDOM } from "jsdom";
import { PrxAxiosDriver } from "src/axios.driver";
import { Action, ActionObservable, DataAction, IDataSchemaNode, Option, PrxAction } from "../core";
import { AxiosActionContext } from "./context";

export abstract class AxiosAction extends Action<PrxAxiosDriver>{ }
export abstract class AxiosDataAction<D extends IDataSchemaNode> extends DataAction<PrxAxiosDriver, D>{ }

@PrxAction({
    selector: 'axios-get'
})
export class AxiosGetAction extends AxiosAction {
    @Option({ name: 'url' })
    url: string;
    @Option({ name: 'params' })
    params: Map<string, string>;
    @Option({ name: 'headers' })
    headers: Map<string, string>;
    start(context: AxiosActionContext): ActionObservable<AxiosActionContext> {
        return new ActionObservable(async subscriber => {
            this.driver.agent.get<AxiosResponse>(this.url, { params: this.params, headers: this.headers }).then(async response => {
                const dom = new JSDOM(response.data);
                context.domScope = dom.window.document.body;
                context.response = response;
                await subscriber.next(context);
                await subscriber.complete(context);
            }).catch(e => subscriber.error(e))
        })
    }
}

@PrxAction({
    selector: 'axios-post'
})
export class AxiosPostAction extends AxiosAction {
    @Option({ name: 'url' })
    url: string;
    @Option({ name: 'body' })
    body: any;
    @Option({ name: 'params' })
    params: Map<string, string>;
    @Option({ name: 'headers' })
    headers: Map<string, string>;
    start(context: AxiosActionContext): ActionObservable<AxiosActionContext> {
        return new ActionObservable(async subscriber => {
           this.driver.agent.post<AxiosResponse>(this.url, { params: this.params, headers: this.headers, body: this.body }).then(async response => {
                const dom = new JSDOM(response.data);
                context.domScope = dom.window.document.body;
                context.response = response;
                await subscriber.next(context);
                await subscriber.complete(context);
            }).catch(e => subscriber.error(e))
        })
    }
}


@PrxAction({
    selector: 'axios-put'
})
export class AxiosPutAction extends AxiosAction {
    @Option({ name: 'url' })
    url: string;
    @Option({ name: 'body' })
    body: any;
    @Option({ name: 'params' })
    params: Map<string, string>;
    @Option({ name: 'headers' })
    headers: Map<string, string>;
    start(context: AxiosActionContext): ActionObservable<AxiosActionContext> {
        return new ActionObservable(async subscriber => {
           this.driver.agent.put<AxiosResponse>(this.url, { params: this.params, headers: this.headers, body: this.body }).then(async response => {
                const dom = new JSDOM(response.data);
                context.domScope = dom.window.document.body;
                context.response = response;
                await subscriber.next(context);
                await subscriber.complete(context);
            }).catch(e => subscriber.error(e))
        })
    }
}

@PrxAction({
    selector: 'axios-patch'
})
export class AxiosPatchAction extends AxiosAction {
    @Option({ name: 'url' })
    url: string;
    @Option({ name: 'body' })
    body: any;
    @Option({ name: 'params' })
    params: Map<string, string>;
    @Option({ name: 'headers' })
    headers: Map<string, string>;
    start(context: AxiosActionContext): ActionObservable<AxiosActionContext> {
        return new ActionObservable(async subscriber => {
           this.driver.agent.patch<AxiosResponse>(this.url, { params: this.params, headers: this.headers, body: this.body }).then(async response => {
                const dom = new JSDOM(response.data);
                context.domScope = dom.window.document.body;
                context.response = response;
                await subscriber.next(context);
                await subscriber.complete(context);
            }).catch(e => subscriber.error(e))
        })
    }
}


@PrxAction({
    selector: 'axios-patch'
})
export class AxiosDeleteAction extends AxiosAction {
    @Option({ name: 'url' })
    url: string;
    @Option({ name: 'params' })
    params: Map<string, string>;
    @Option({ name: 'headers' })
    headers: Map<string, string>;
    start(context: AxiosActionContext): ActionObservable<AxiosActionContext> {
        return new ActionObservable(async subscriber => {
           this.driver.agent.delete<AxiosResponse>(this.url, { params: this.params, headers: this.headers }).then(async response => {
                const dom = new JSDOM(response.data);
                context.domScope = dom.window.document.body;
                context.response = response;
                await subscriber.next(context);
                await subscriber.complete(context);
            }).catch(e => subscriber.error(e))
        })
    }
}

export * from "./context";
