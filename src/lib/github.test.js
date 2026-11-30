import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { friendlyErrorMessage } from "./github.js";

const apiError = (statusCode, githubStatus) =>
  Object.assign(
    new Error(`GitHub API error (${githubStatus}): {"message":"API rate limit exceeded for 1.2.3.4. (But here's the good news: …)"}`),
    { statusCode, githubStatus },
  );

describe("friendlyErrorMessage", () => {
  it("maps 404 to user not found", () => {
    const err = Object.assign(new Error("GitHub user not found"), { statusCode: 404 });
    assert.equal(friendlyErrorMessage(err), "GitHub user not found");
  });

  it("maps the rate limit (403 → 429) to a short hint", () => {
    assert.equal(
      friendlyErrorMessage(apiError(429, 403)),
      "GitHub rate limit reached — try again later",
    );
  });

  it("maps other GitHub failures to unavailable", () => {
    assert.equal(friendlyErrorMessage(apiError(502, 503)), "GitHub is unavailable right now");
  });

  it("never returns the raw API body", () => {
    for (const err of [apiError(429, 403), apiError(502, 500), new Error("boom")]) {
      const msg = friendlyErrorMessage(err);
      assert.ok(!msg.includes("{"), msg);
      assert.ok(msg.length <= 60, msg);
    }
  });
});
