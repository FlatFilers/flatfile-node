/**
 * Returns a fetch function based on the runtime.
 *
 * Node.js 18+, browsers, Deno, Bun, workers and edge runtimes all provide a
 * global fetch, which the SDK uses directly. The node-fetch dependency was
 * removed (CVE-2026-146588: credential exposure via cross-port redirect, no
 * upstream fix), so environments without global fetch fail fast.
 */
export async function getFetchFn(): Promise<any> {
    // `typeof` is safe for undeclared globals, unlike a bare reference.
    if (typeof fetch == "function") {
        return fetch;
    }

    throw new Error(
        "This environment does not provide a global fetch. @flatfile/api requires Node.js 18+ or a runtime with native fetch.",
    );
}
