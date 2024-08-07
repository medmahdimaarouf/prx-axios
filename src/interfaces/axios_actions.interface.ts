import { Action, TaskContext } from "@proxtractor/common";
import { AxiosHttpAgent } from "src/axios.agent";

export abstract class AxiosAction<C extends TaskContext> extends Action {
  constructor(protected agent: AxiosHttpAgent) {
    super();
  }
}
