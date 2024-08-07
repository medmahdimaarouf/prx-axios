import { TaskContext } from "@proxtractor/common";
import { AxiosResponse } from "axios";

export class AxiosActionContext extends TaskContext {
  response: AxiosResponse;
  constructor(parent: TaskContext, response: AxiosResponse) {
    super(parent);
    this.response = response;
  }
}
