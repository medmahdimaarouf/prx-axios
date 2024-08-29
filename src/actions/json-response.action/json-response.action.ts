import { ActionObservable, PrxAction, TaskContext } from "@proxtractor/common";
import { AxiosJSONTaskContext, AxiosResponseTaskContext } from "../../contexts";
import { AxiosAction } from "../../interfaces";
import { AxiosHttpAgentService } from "../../services/axios-agent.service/axios-agent.service";
@PrxAction({
  selector: "axios-json-response",
})
export class AxiosJSONResponseAction extends AxiosAction<AxiosResponseTaskContext> {
  constructor(protected agent: AxiosHttpAgentService) {
    super(agent);
  }
  start(context: AxiosResponseTaskContext): ActionObservable<TaskContext> {
    return new ActionObservable(async (subscriber) => {
      const json = context.parseJSONResponse();
      if (!json) subscriber.error(new Error(`Enable to parse response JSON`));
      else await subscriber.next(new AxiosJSONTaskContext(context, json));
    });
  }
}
