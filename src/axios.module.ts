import {
  AxiosAction,
  AxiosDeleteAction,
  AxiosGetAction,
  AxiosPostAction,
  AxiosPutAction,
} from "./actions";
import { AxiosHttpAgent } from "./agent";
import { ModuleWithProvider, PrxModule } from "./core";
import { PrxAxiosDriver, PrxAxiosDriverConfig } from "./axios.driver";



@PrxModule({
  decalration: [
    AxiosGetAction,
    AxiosPutAction,
    AxiosPostAction,
    AxiosDeleteAction,
    AxiosAction,
  ],
  imports: [],
  exports: [
    AxiosGetAction,
    AxiosPutAction,
    AxiosPostAction,
    AxiosDeleteAction,
    AxiosAction,
  ],
  providers: [
    {
      provider: PrxAxiosDriverConfig,
    },
    PrxAxiosDriver
  ],
})
export class PrxAxiosModule {
  static forRoot(
    config: PrxAxiosDriverConfig
  ): ModuleWithProvider<PrxAxiosModule> {
    return {
      module: PrxAxiosModule,
      providers: [
        {
          provider: PrxAxiosDriverConfig,
          useValue: config,
        },
      ],
    };
  }

  static forChild(
    config: PrxAxiosDriverConfig
  ): ModuleWithProvider<PrxAxiosModule> {
    return {
      module: PrxAxiosModule,
      providers: [
        {
          provider: PrxAxiosDriverConfig,
          useValue: config,
        },
      ],
    };
  }
}
