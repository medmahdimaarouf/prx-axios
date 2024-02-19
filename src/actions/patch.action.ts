import { ActionContext, ActionObservable, Option, PrxAction } from "@proxtractor/common";
import { AxiosResponse } from "axios";
import { AxiosAction, AxiosActionContext } from "src/interfaces";

@PrxAction({
  selector: "axios-patch",
})
export class AxiosPatchAction extends AxiosAction<AxiosActionContext> {
  @Option({ name: "url" })
  url: string;
  @Option({ name: "body" })
  body: any;
  @Option({ name: "params" })
  params: Map<string, string>;
  @Option({ name: "headers" })
  headers: Map<string, string>;

  start(context: ActionContext): ActionObservable<AxiosActionContext> {
    return new ActionObservable(async (subscriber) => {
      this.agent
        .patch<AxiosResponse>(this.url, { params: this.params, headers: this.headers, body: this.body })
        .then(async (response) => {
          await subscriber.complete(new AxiosActionContext(context, response));
        })
        .catch((e) => subscriber.error(e));
    });
  }
}
