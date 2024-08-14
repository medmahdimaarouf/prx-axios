import { ActionObservable, PrxAction, TaskContext } from "@proxtractor/common";
import { AxiosAction, AxiosDOMTaskContext, AxiosResponseTaskContext } from "../interfaces";

@PrxAction({
    selector:'axios-dom-response'
})
export class AxiosDomResponseAction extends AxiosAction<AxiosResponseTaskContext> {
  start(context: AxiosResponseTaskContext): ActionObservable<TaskContext> {
    return new ActionObservable(async (subscriber) => {
      const document = context.parseXMLDocumentResponse();
      if (!document) subscriber.error(new Error(`Enable to parse response document`));
      else await subscriber.next(new AxiosDOMTaskContext(context, document));
    });
  }
}
