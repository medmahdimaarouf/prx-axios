import { TaskContext } from "@proxtractor/common";
import { AxiosResponseTaskContext } from "./axios_response.context";
import { AxiosRequestHeaders, AxiosResponse } from "axios";

describe("AxiosResponseTaskContext", () => {
  const parentContext: TaskContext = new TaskContext();
  const axiosResponse: AxiosResponse<any, any> = {
    data: {},
    status: 200,
    statusText: "OK",
    headers: {},
    config: { headers: {} as AxiosRequestHeaders },
  };
  it("should create an instance", () => {
    expect(new AxiosResponseTaskContext(parentContext, axiosResponse)).toBeTruthy();
  });
});
