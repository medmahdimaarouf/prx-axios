import { TaskContext } from "@proxtractor/common";

export class AxiosJSONTaskContext extends TaskContext {
  constructor(parent: TaskContext, public json: Object) {
    super(parent);
  }
}
