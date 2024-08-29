import { TaskContext } from "@proxtractor/common";
import { AxiosRequestHeaders, AxiosResponse } from "axios";
import { AxiosJSONTaskContext } from "./axios-json.context";

describe("AxiosJSONTaskContext", () => {
  const parentContext: TaskContext = new TaskContext();
  const axiosResponse: AxiosResponse<any, any> = {
    data: {},
    status: 200,
    statusText: "OK",
    headers: {},
    config: { headers: {} as AxiosRequestHeaders },
  };
  it("should create an instance", () => {
    expect(new AxiosJSONTaskContext(parentContext, {})).toBeTruthy();
  });
});
