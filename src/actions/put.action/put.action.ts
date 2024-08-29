import { ActionObservable, Option, PrxAction, TaskContext } from "@proxtractor/common";
import { AxiosResponse } from "axios";
import { AxiosResponseTaskContext } from "../../contexts";
import { AxiosAction } from "../../interfaces";
import { AxiosHttpAgentService } from "../../services/axios-agent.service/axios-agent.service";

@PrxAction({
  selector: "axios-put",
})
export class AxiosPutAction extends AxiosAction<AxiosResponseTaskContext> {
  @Option({ name: "url", required: true })
  url: string = "";
  @Option({ name: "body", required: true })
  body: Object = {};
  @Option({ name: "params" })
  params: Map<string, string> = new Map<string, string>();
  @Option({ name: "headers" })
  headers: Map<string, string> = new Map<string, string>();
  constructor(protected agent: AxiosHttpAgentService) {
    super(agent);
  }
  start(context: TaskContext): ActionObservable<AxiosResponseTaskContext> {
    return new ActionObservable(async (subscriber) => {
      await this.agent
        .put<AxiosResponse>(this.url, { params: this.params, headers: this.headers, body: this.body })
        .then(async (response) => {
          await subscriber.next(new AxiosResponseTaskContext(context, response));
        })
        .catch((e) => subscriber.error(e));
    });
  }
}
