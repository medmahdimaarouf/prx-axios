import { Action, ActionContext } from "@proxtractor/common";
import { AxiosHttpAgent } from "src/axios.agent";

export abstract class AxiosAction<C extends ActionContext> extends Action {
  constructor(protected agent: AxiosHttpAgent) {
    super();
  }
}
