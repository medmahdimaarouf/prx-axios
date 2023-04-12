import { Action, ActionContext, ActionObservable, DataAction, IDataSchemaNode, Option, PrxAction } from "core";
import { AxiosHttpAgent } from "../agent";

export abstract class AxiosAction extends Action<AxiosHttpAgent>{ }
export abstract class PuppeteerDataAction<D extends IDataSchemaNode> extends DataAction<AxiosHttpAgent, D>{ }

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
    start(context: ActionContext<AxiosHttpAgent>): ActionObservable<ActionContext<AxiosHttpAgent>> {
        return new ActionObservable(async subscriber => {
            context.agent.get(this.url, { params: this.params, headers: this.headers }).then(async response => {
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
    start(context: ActionContext<AxiosHttpAgent>): ActionObservable<ActionContext<AxiosHttpAgent>> {
        return new ActionObservable(async subscriber => {
            context.agent.post(this.url, { params: this.params, headers: this.headers, body: this.body }).then(async response => {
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
    start(context: ActionContext<AxiosHttpAgent>): ActionObservable<ActionContext<AxiosHttpAgent>> {
        return new ActionObservable(async subscriber => {
            context.agent.put(this.url, { params: this.params, headers: this.headers, body: this.body }).then(async response => {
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
    start(context: ActionContext<AxiosHttpAgent>): ActionObservable<ActionContext<AxiosHttpAgent>> {
        return new ActionObservable(async subscriber => {
            context.agent.patch(this.url, { params: this.params, headers: this.headers, body: this.body }).then(async response => {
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
    start(context: ActionContext<AxiosHttpAgent>): ActionObservable<ActionContext<AxiosHttpAgent>> {
        return new ActionObservable(async subscriber => {
            context.agent.delete(this.url, { params: this.params, headers: this.headers }).then(async response => {
                await subscriber.next(context);
                await subscriber.complete(context);
            }).catch(e => subscriber.error(e))
        })
    }
}

