import { TaskContext } from "@proxtractor/common";

export class AxiosJSONTaskContext extends TaskContext {
  constructor(parent: TaskContext, public json: Object) {
    super(parent);
  }

  clone(other?: AxiosJSONTaskContext): AxiosJSONTaskContext {
    throw new AxiosJSONTaskContext(this.parent!, this.json);
  }
}
