import { Action, ActionObservable, Option, PrxAction } from "@proxtractor/common";
import { AxiosResponse } from "axios";
import { DomElementTaskContext, DOMTaskContext } from "prx-dom";
import { AxiosResponseTaskContext } from "../../contexts";
import { AxiosHttpAgentService } from "../../services";
import { AxiosAction } from "../../interfaces";


@PrxAction({
    selector: 'axios-fetch-link'
})
export class FetchLinkAction extends AxiosAction<DOMTaskContext> {
    @Option({ name: 'css-selector', required: false })
    cssSelector?: string ;

    @Option({ name: 'base-url', required: false })
    baseUrl: string = '';

    @Option({ name: 'params', required: false })
    params: Map<string, string> = new Map();

    @Option({ name: "headers", required: false })
    headers: Map<string, string> = new Map();

    constructor(public agent: AxiosHttpAgentService) {
        super(agent);
    }
    start(context: DOMTaskContext | DomElementTaskContext): ActionObservable<AxiosResponseTaskContext> {
        return new ActionObservable(async subscriber => {
            const parentElement: Element = context instanceof DomElementTaskContext ? context.node:context.document.body ;
            const linkElement: Element | undefined = this.cssSelector?parentElement.querySelectorAll(this.cssSelector).item(0):(context instanceof DomElementTaskContext ? parentElement:parentElement.querySelectorAll('a').item(0));
            if (!linkElement) subscriber.error(new Error(`No link element found with CSS selector '${this.cssSelector}'`));
            else {
                const link: string | null = linkElement.getAttribute('href');
                if (link == null) subscriber.error(new Error(`Selected link element doesn't have href attribute value`));
                else if (link.length == 0) subscriber.error(new Error(`Selected link element has empty href attribute`));
                else {
                    await this.agent
                        .get<AxiosResponse>((this.baseUrl + link).split('/').filter(c => c != '').join('/'), { params: this.params, headers: this.headers })
                        .then(async (response) => {
                            await subscriber.next(new AxiosResponseTaskContext(context, response));
                        })
                        .catch((e) => subscriber.error(e));
                }
            }
        })
    }
}