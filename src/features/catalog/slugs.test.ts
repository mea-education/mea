// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const rows = (...slugs: string[]) => new Response(JSON.stringify(slugs.map((slug) => ({ slug }))), { status: 200 });

describe("getLiveSlugs", () => {
  beforeEach(() => {
    vi.resetModules();
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://example.supabase.co");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "test-key");
  });
  afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); vi.useRealTimers(); });

  it("reads published slugs once and keeps them for five minutes", async () => {
    vi.useFakeTimers();
    const fetch = vi.fn((url: string) => Promise.resolve(url.includes("/universities?") ? rows("um", "ukm") : rows("law")));
    vi.stubGlobal("fetch", fetch);
    const { getLiveSlugs } = await import("./slugs");
    const first = await getLiveSlugs();
    expect([...first!.universities]).toEqual(["um", "ukm"]);
    expect(fetch.mock.calls[0][0]).toContain("published=eq.true");
    await getLiveSlugs();
    expect(fetch).toHaveBeenCalledTimes(2);
    vi.advanceTimersByTime(5 * 60 * 1000 + 1);
    await getLiveSlugs();
    expect(fetch).toHaveBeenCalledTimes(4);
  });

  it("returns null when the database can't be reached", async () => {
    vi.stubGlobal("fetch", vi.fn(() => Promise.reject(new Error("offline"))));
    vi.spyOn(console, "error").mockImplementation(() => {});
    const { getLiveSlugs } = await import("./slugs");
    expect(await getLiveSlugs()).toBeNull();
  });
});
