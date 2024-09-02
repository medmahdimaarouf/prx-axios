import { TaskContext } from "@proxtractor/common";

export class AxiosDOMTaskContext extends TaskContext {
  constructor(parent: TaskContext, public document: Document) {
    super(parent);
  }

  clone(other?: AxiosDOMTaskContext): AxiosDOMTaskContext {
    throw new AxiosDOMTaskContext(this.parent!, this.document);
  }
}
