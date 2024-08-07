import { ActionObservable, Option, PrxAction, TaskContext } from "@proxtractor/common";
import { AxiosResponse } from "axios";
import { AxiosAction, AxiosActionContext } from "src/interfaces";

@PrxAction({
  selector: "axios-delete",
})
export class AxiosDeleteAction extends AxiosAction<AxiosActionContext> {
  @Option({ name: "url", required: true })
  url: string;
  @Option({ name: "params" })
  params: Map<string, string>;
  @Option({ name: "headers" })
  headers: Map<string, string>;

  start(context: TaskContext): ActionObservable<AxiosActionContext> {
    return new ActionObservable(async (subscriber) => {
      await this.agent
        .get<AxiosResponse>(this.url, { params: this.params, headers: this.headers })
        .then(async (response) => {
          await subscriber.next(new AxiosActionContext(context, response));
        })
        .catch((e) => subscriber.error(e));
    });
  }
}
