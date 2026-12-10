import { RUNTIME } from "../../../src/core/runtime";
import { getFetchFn } from "../../../src/core/fetcher/getFetchFn";

describe("Test for getFetchFn", () => {
    it("should get native fetch function", async () => {
        if (RUNTIME.type == "node") {
            if (RUNTIME.parsedVersion != null && RUNTIME.parsedVersion >= 18) {
                expect(await getFetchFn()).toBe(fetch);
            } else {
                await expect(getFetchFn()).rejects.toThrow(
                    "This environment does not provide a global fetch. @flatfile/api requires Node.js 18+ or a runtime with native fetch.",
                );
            }
        }
    });

    it("should get fetch function", async () => {
        if (RUNTIME.type == "browser") {
            const fetchFn = await getFetchFn();
            expect(typeof fetchFn).toBe("function");
            expect(fetchFn.name).toBe("fetch");
        }
    });

    it("should throw when global fetch is unavailable", async () => {
        const globalAny = globalThis as any;
        const originalFetch = globalAny.fetch;
        delete globalAny.fetch;
        try {
            await expect(getFetchFn()).rejects.toThrow(
                "This environment does not provide a global fetch. @flatfile/api requires Node.js 18+ or a runtime with native fetch.",
            );
        } finally {
            globalAny.fetch = originalFetch;
        }
    });
});
