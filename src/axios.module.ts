import { PrxModule } from "@proxtractor/common";
import { AxiosDeleteAction, AxiosGetAction, AxiosPostAction, AxiosPutAction } from "./actions";
import { AxiosHttpAgent } from "./axios.agent";

@PrxModule({
  decalration: [AxiosGetAction, AxiosPutAction, AxiosPostAction, AxiosDeleteAction],
  exports: [AxiosGetAction, AxiosPutAction, AxiosPostAction, AxiosDeleteAction],
  providers: [AxiosHttpAgent],
})
export class PrxAxiosModule {}
