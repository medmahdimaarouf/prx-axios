import { PrxTest } from "@proxtractor/testing";
import { AxiosPostAction } from "./post.action";

describe("AxiosGetAction", () => {
  let axiosPostAction: AxiosPostAction;

  beforeEach(async () => {
    const module = await PrxTest.createTestModule({});
    axiosPostAction = module.getInjector("axios-post").resolve<AxiosPostAction>();
  });

  it("should be created", () => {
    expect(axiosPostAction).toBeTruthy();
  });
});
