import { AxiosResponse } from "axios";
import { ActionContext, Agent } from "../core";

export class AxiosActionContext extends ActionContext{
    response: AxiosResponse;
    domScope?: HTMLElement;
    constructor(parent: ActionContext, response: AxiosResponse, domScope?: HTMLElement) {
        super(parent);
        this.response = response;
        this.domScope = domScope;
    }
}