// @vitest-environment node
import { NextRequest } from "next/server";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { getLiveSlugs } from "@/features/catalog/slugs";
import { proxy } from "./proxy";

vi.mock("@/features/catalog/slugs", () => ({ getLiveSlugs: vi.fn() }));
const slugs = vi.mocked(getLiveSlugs);

const visit = (path: string) => proxy(new NextRequest(`http://localhost:3000${path}`));

describe("proxy: real 404s", () => {
  beforeEach(() => {
    slugs.mockResolvedValue({ universities: new Set(["universiti-malaya"]), programs: new Set(["law"]) });
  });

  it("lets known pages through", async () => {
    expect((await visit("/universities/universiti-malaya")).headers.get("x-middleware-next")).toBe("1");
    expect((await visit("/programs/law")).headers.get("x-middleware-next")).toBe("1");
  });

  it("answers unknown pages with a 404", async () => {
    for (const path of ["/universities/nope", "/programs/universiti-malaya"]) {
      const res = await visit(path);
      expect(res.status).toBe(404);
      expect(res.headers.get("x-middleware-rewrite")).toContain("/_not-found-page");
    }
  });

  it("lets everything through when the database can't be reached", async () => {
    slugs.mockResolvedValue(null);
    expect((await visit("/universities/nope")).headers.get("x-middleware-next")).toBe("1");
  });
});
