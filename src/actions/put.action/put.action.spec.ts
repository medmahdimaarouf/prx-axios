import { PrxTest } from "@proxtractor/testing";
import { AxiosPutAction } from "./put.action";

describe("AxiosPutAction", () => {
  let axiosPutAction: AxiosPutAction;

  beforeEach(async () => {
    const module = await PrxTest.createTestModule({});
    axiosPutAction = module.getInjector("axios-put").resolve<AxiosPutAction>();
  });

  it("should be created", () => {
    expect(axiosPutAction).toBeTruthy();
  });
});
