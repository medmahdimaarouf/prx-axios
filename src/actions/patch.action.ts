import { ActionObservable, Option, PrxAction, TaskContext } from "@proxtractor/common";
import { AxiosResponse } from "axios";
import { AxiosAction, AxiosResponseTaskContext } from "../interfaces";

@PrxAction({
  selector: "axios-patch",
})
export class AxiosPatchAction extends AxiosAction<AxiosResponseTaskContext> {
  @Option({ name: "url", required: true })
  url: string;
  @Option({ name: "body" , required: true})
  body: Object = {};
  @Option({ name: "params" })
  params: Map<string, string>;
  @Option({ name: "headers" })
  headers: Map<string, string>;

  start(context: TaskContext): ActionObservable<AxiosResponseTaskContext> {
    return new ActionObservable(async (subscriber) => {
      await this.agent
        .patch<AxiosResponse>(this.url, { params: this.params, headers: this.headers, body: this.body })
        .then(async (response) => {
          await subscriber.next(new AxiosResponseTaskContext(context, response));
        })
        .catch((e) => subscriber.error(e));
    });
  }
}
