import { TaskContext } from "@proxtractor/common";
import { AxiosResponseTaskContext } from "./axios_response.context";
import { AxiosRequestHeaders, AxiosResponse } from "axios";
import { DOMTaskContext } from "prx-dom";

describe("AxiosResponseTaskContext", () => {
  const parentContext: TaskContext = new DOMTaskContext({} as TaskContext, document);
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
