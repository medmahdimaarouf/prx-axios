import { PrxTest } from "@proxtractor/testing";
import { AxiosDomResponseAction } from "./dom-response.action";

describe("AxiosDomResponseAction", () => {
  let axiosDomResponseAction: AxiosDomResponseAction;

  beforeEach(async () => {
    const module = await PrxTest.createTestModule({});
    axiosDomResponseAction = module.getInjector("axios-dom-response").resolve<AxiosDomResponseAction>();
  });

  it("should be created", () => {
    expect(axiosDomResponseAction).toBeTruthy();
  });
});
