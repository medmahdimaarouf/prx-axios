import { PrxTest } from "@proxtractor/testing";
import { AxiosJSONResponseAction } from "./json-response.action";

describe("AxiosJSONResponseAction", () => {
  let axiosJSONResponseAction: AxiosJSONResponseAction;

  beforeEach(async () => {
    const module = await PrxTest.createTestModule({});
    axiosJSONResponseAction = module.getInjector("axios-json-response").resolve<AxiosJSONResponseAction>();
  });

  it("should be created", () => {
    expect(axiosJSONResponseAction).toBeTruthy();
  });
});
