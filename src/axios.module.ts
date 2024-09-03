import { CommonModule, PrxModule } from "@proxtractor/common";
import { PrxDomModule } from "prx-dom";
import { AxiosDeleteAction, AxiosGetAction, AxiosPostAction, AxiosPutAction } from "./actions";
import { AxiosDomResponseAction } from "./actions/dom-response.action/dom-response.action";
import { AxiosJSONResponseAction } from "./actions/json-response.action/json-response.action";
import { AxiosHttpAgentService } from "./services/axios-agent.service/axios-agent.service";
import { FetchLinkAction } from "./actions/fetch-link.action/fetch-link.action";

@PrxModule({
  decalration: [AxiosGetAction, AxiosPutAction, AxiosPostAction, AxiosDeleteAction, AxiosDomResponseAction, FetchLinkAction, AxiosJSONResponseAction],
  imports: [CommonModule, PrxDomModule],
  exports: [AxiosGetAction, AxiosPutAction, AxiosPostAction, AxiosDeleteAction, AxiosDomResponseAction,FetchLinkAction, AxiosJSONResponseAction],
  providers: [AxiosHttpAgentService],
})
export class PrxAxiosModule { }
