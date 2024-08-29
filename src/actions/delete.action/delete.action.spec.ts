import { PrxTest } from "@proxtractor/testing";
import { AxiosDeleteAction } from "./delete.action";

describe("AxiosDeleteAction", () => {
  let axiosDeleteAction: AxiosDeleteAction;

  beforeEach(async () => {
    const module = await PrxTest.createTestModule({});
    axiosDeleteAction = module.getInjector("axios-delete").resolve<AxiosDeleteAction>();
  });

  it("should be created", () => {
    expect(axiosDeleteAction).toBeTruthy();
  });
});
