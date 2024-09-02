import { TaskContext } from "@proxtractor/common";
import { AxiosRequestHeaders, AxiosResponse } from "axios";
import { AxiosJSONTaskContext } from "./axios-json.context";
import { AxiosDOMTaskContext } from "../axios-dom.context/axios-dom.context";

describe("AxiosJSONTaskContext", () => {
  const parentContext: TaskContext = new AxiosDOMTaskContext({} as TaskContext, document);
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
