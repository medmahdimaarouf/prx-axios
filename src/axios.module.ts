import { PrxModule } from "@proxtractor/common";
import { AxiosDeleteAction, AxiosGetAction, AxiosPostAction, AxiosPutAction } from "./actions";
import { AxiosHttpAgent } from "./axios.agent";
import { AxiosDomResponseAction } from "./actions/dom-response.action";
import { AxiosJSONResponseAction } from "./actions/json-response.action";

@PrxModule({
  decalration: [AxiosGetAction, AxiosPutAction, AxiosPostAction, AxiosDeleteAction, AxiosDomResponseAction, AxiosJSONResponseAction],
  exports: [AxiosGetAction, AxiosPutAction, AxiosPostAction, AxiosDeleteAction, AxiosDomResponseAction, AxiosJSONResponseAction],
  providers: [AxiosHttpAgent],
})
export class PrxAxiosModule {}
//Crops Flow
