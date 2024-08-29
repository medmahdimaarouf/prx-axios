import { ActionObservable, Option, PrxAction } from "@proxtractor/common";
import { DOMTaskContext } from "prx-dom";
import { AxiosResponseTaskContext } from "../../contexts";
import { AxiosAction } from "../../interfaces";
import { AxiosHttpAgentService } from "../../services/axios-agent.service/axios-agent.service";

@PrxAction({
  selector: "axios-dom-response",
})
export class AxiosDomResponseAction extends AxiosAction<AxiosResponseTaskContext> {
  constructor(protected agent: AxiosHttpAgentService) {
    super(agent)
  }
  start(context: AxiosResponseTaskContext): ActionObservable<DOMTaskContext> {
    return new ActionObservable(async (subscriber) => {
      const document = context.parseXMLDocumentResponse();
      if (!document) subscriber.error(new Error(`Enable to parse response document`));
      else await subscriber.next(new DOMTaskContext(context, document));
    });
  }
}
