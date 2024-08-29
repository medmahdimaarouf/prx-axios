import { PrxTest } from "@proxtractor/testing";
import { AxiosHttpAgentService } from "./axios-agent.service";

describe("AxiosHttpAgentService", () => {
  let axiosHttpAgentService: AxiosHttpAgentService;

  beforeEach(async () => {
    const module = await PrxTest.createTestModule({});
    axiosHttpAgentService = module.getInjector(AxiosHttpAgentService).resolve<AxiosHttpAgentService>();
  });

  it("should be created", () => {
    expect(axiosHttpAgentService).toBeTruthy();
  });
});
