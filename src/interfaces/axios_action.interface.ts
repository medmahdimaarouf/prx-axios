import { Action, TaskContext } from "@proxtractor/common";
import { AxiosHttpAgentService } from "../services/axios-agent.service/axios-agent.service";

export abstract class AxiosAction<C extends TaskContext> extends Action {
  constructor(protected agent: AxiosHttpAgentService) {
    super();
  }
}
