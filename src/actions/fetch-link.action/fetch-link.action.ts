import { Action, ActionObservable, TaskContext, Option, PrxAction } from "@proxtractor/common";
import { AxiosResponse } from "axios";
import { DomElementTaskContext } from "prx-dom";
import { AxiosDOMTaskContext, AxiosResponseTaskContext } from "src/contexts";
import { AxiosHttpAgentService } from "src/services";

@PrxAction({
    selector: 'axios-fetch-link'
})
export class FetchLinkAction extends Action {
    @Option({ name: 'css-selector', required: false })
    cssSelector: string = 'a';
    @Option({ name: 'base-url', required: false })
    baseUrl: string = '';
    @Option({ name: 'params', required: false })
    params: Map<string, string> = new Map();
    @Option({ name: "headers", required: false })
    headers: Map<string, string> = new Map();
    constructor(private agent: AxiosHttpAgentService) {
        super();
    }
    start(context: AxiosDOMTaskContext | DomElementTaskContext): ActionObservable<AxiosResponseTaskContext> {
        return new ActionObservable(async subscriber => {
            const parentElement: Element = context instanceof AxiosDOMTaskContext ? context.document.body : context.node;
            const linkElement: Element | undefined = parentElement.querySelectorAll(this.cssSelector).item(0);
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