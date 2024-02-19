import { ActionContext, ActionObservable, Option, PrxAction } from "@proxtractor/common";
import { AxiosResponse } from "axios";
import { AxiosAction, AxiosActionContext } from "src/interfaces";

@PrxAction({
  selector: "axios-post",
})
export class AxiosPostAction extends AxiosAction<AxiosActionContext> {
  @Option({ name: "url" })
  url: string;
  @Option({ name: "body" })
  body: Object;
  @Option({ name: "params" })
  params: Map<string, string>;
  @Option({ name: "headers" })
  headers: Map<string, string>;

  start(context: AxiosActionContext): ActionObservable<ActionContext> {
    return new ActionObservable(async (subscriber) => {
      this.agent
        .post<AxiosResponse>(this.url, { params: this.params, headers: this.headers, body: this.body })
        .then(async (response) => {
          context.response = response;
          await subscriber.next(context);
          await subscriber.complete(context);
        })
        .catch((e) => subscriber.error(e));
    });
  }
}
