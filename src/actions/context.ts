import { AxiosResponse } from "axios";
import { AxiosHttpAgent } from "../agent";
import { ActionContext, Agent } from "../core";

export class AxiosActionContext extends ActionContext<AxiosHttpAgent>{
    response: AxiosResponse;
    domScope?: HTMLElement;
    constructor(parent: ActionContext<AxiosHttpAgent>, response: AxiosResponse, domScope?: HTMLElement) {
        super(parent.agent, parent);
        this.response = response;
        this.domScope = domScope;
    }
}