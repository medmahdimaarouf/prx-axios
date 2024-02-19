import { ActionContext } from "@proxtractor/common";
import { AxiosResponse } from "axios";

export class AxiosActionContext extends ActionContext {
  response: AxiosResponse;
  constructor(parent: ActionContext, response: AxiosResponse) {
    super(parent);
    this.response = response;
  }
}
