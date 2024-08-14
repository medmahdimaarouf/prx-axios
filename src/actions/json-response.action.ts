import { ActionObservable, PrxAction, TaskContext } from "@proxtractor/common";
import { AxiosAction, AxiosJSONTaskContext, AxiosResponseTaskContext } from "../interfaces";
@PrxAction({
  selector: "axios-json-response",
})
export class AxiosJSONResponseAction extends AxiosAction<AxiosResponseTaskContext> {
  start(context: AxiosResponseTaskContext): ActionObservable<TaskContext> {
    return new ActionObservable(async (subscriber) => {
      const json = context.parseJSONResponse();
      if (!json) subscriber.error(new Error(`Enable to parse response JSON`));
      else await subscriber.next(new AxiosJSONTaskContext(context, json));
    });
  }
}
