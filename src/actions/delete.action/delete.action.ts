import { ActionObservable, Option, PrxAction, TaskContext } from "@proxtractor/common";
import { AxiosResponse } from "axios";
import { AxiosHttpAgentService } from "../../services/axios-agent.service/axios-agent.service";
import { AxiosResponseTaskContext } from "../../contexts";
import { AxiosAction } from "../../interfaces";

@PrxAction({
  selector: "axios-delete",
})
export class AxiosDeleteAction extends AxiosAction<AxiosResponseTaskContext> {
  @Option({ name: "url", required: true })
  url: string = "";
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
        .get<AxiosResponse>(this.url, { params: this.params, headers: this.headers })
        .then(async (response) => {
          await subscriber.next(new AxiosResponseTaskContext(context, response));
        })
        .catch((e) => subscriber.error(e));
    });
  }
}
