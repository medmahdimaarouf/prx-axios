import { PrxTest } from "@proxtractor/testing";
import { AxiosGetAction } from "./get.action";

describe("AxiosGetAction", () => {
  let axiosGetAction: AxiosGetAction;

  beforeEach(async () => {
    const module = await PrxTest.createTestModule({});
    axiosGetAction = module.getInjector("axios-get").resolve<AxiosGetAction>();
  });

  it("should be created", () => {
    expect(axiosGetAction).toBeTruthy();
  });
});
