import { afterEach, describe, expect, test, vi } from "bun:test";
import { doApiRequest } from "../../src/lib/request-handler";

describe("doApiRequest", () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  test("throws the message from an API error response", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(
        new Response(
          JSON.stringify({
            errors: [
              {
                code: 400,
                message: "Invalid request",
                status: 400,
                details: null,
              },
            ],
          }),
          { status: 400 },
        ),
      ),
    );

    await expect(doApiRequest("key", "/endpoint")).rejects.toThrow(
      "Invalid request",
    );
  });

  test("throws for an error payload even when the HTTP status is successful", async () => {
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValue(
          new Response(JSON.stringify({ errors: [] }), { status: 200 }),
        ),
    );

    await expect(doApiRequest("key", "/endpoint")).rejects.toThrow(
      "API returned an error response",
    );
  });

  test("throws for unsuccessful HTTP responses without an API error payload", async () => {
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue(new Response("Unavailable", { status: 503 })),
    );

    await expect(doApiRequest("key", "/endpoint")).rejects.toThrow(
      "API request failed with status 503",
    );
  });

  test("returns a successful API response", async () => {
    const apiResponse = { data: { value: "ok" }, status: 200 };
    vi.stubGlobal(
      "fetch",
      vi
        .fn()
        .mockResolvedValue(
          new Response(JSON.stringify(apiResponse), { status: 200 }),
        ),
    );

    await expect(doApiRequest("key", "/endpoint")).resolves.toEqual(
      apiResponse,
    );
  });
});
