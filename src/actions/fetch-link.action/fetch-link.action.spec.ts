import { PrxTest } from "@proxtractor/testing";
import { FetchLinkAction } from "./fetch-link.action";

describe("FetchLinkAction", () => {
  let fetchLinkAction: FetchLinkAction;

  beforeEach(async () => {
    const module = await PrxTest.createTestModule({});
    fetchLinkAction = module.getInjector("axios-fetch-link").resolve<FetchLinkAction>();
  });

  it("should be created", () => {
    expect(fetchLinkAction).toBeTruthy();
  });
});
