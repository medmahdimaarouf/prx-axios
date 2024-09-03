import { TaskContext } from "@proxtractor/common";
import { AxiosResponse } from "axios";
import { DOMWindow } from "jsdom";
import { JSDOM } from "jsdom";

export class AxiosResponseTaskContext extends TaskContext {

  private response: AxiosResponse;

  get statusText(): string {
    return this.response.statusText;
  }

  get status(): number {
    return this.response.status;
  }

  get originalResponse() {
    return this.response;
  }

  public get isEmptyResponse(): boolean {
    return !this.response.data || this.getPlainTextResponse().length == 0;
  }

  constructor(parent: TaskContext, response: AxiosResponse) {
    super(parent);
    this.response = response;
  }

  public parseDOMWindowResponse(): DOMWindow | undefined {
    return !this.isEmptyResponse ? new JSDOM(this.getPlainTextResponse()).window : undefined;
  }

  public parseXMLDocumentResponse(): Document | undefined {
    return !this.isEmptyResponse ? new JSDOM(this.getPlainTextResponse()).window.document : undefined;
  }

  public parseJSONResponse(): Object | undefined {
    return !this.isEmptyResponse ? JSON.parse(this.getPlainTextResponse()) : undefined;
  }

  public getPlainTextResponse(): string {
    return new String(this.response.data || "").valueOf();
  }

  clone(other?: AxiosResponseTaskContext): AxiosResponseTaskContext {
    return new AxiosResponseTaskContext(this.parent!, this.response);
  }
}
