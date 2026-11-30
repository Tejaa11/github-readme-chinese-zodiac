import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { normalizeUsername } from "./username.js";

describe("normalizeUsername", () => {
  it("keeps a plain login as is", () => {
    assert.equal(normalizeUsername("octocat"), "octocat");
    assert.equal(normalizeUsername("  octocat  "), "octocat");
  });

  it("strips a leading @", () => {
    assert.equal(normalizeUsername("@octocat"), "octocat");
  });

  it("strips a github.com profile URL and trailing slash", () => {
    assert.equal(normalizeUsername("https://github.com/octocat"), "octocat");
    assert.equal(normalizeUsername("http://www.github.com/octocat/"), "octocat");
    assert.equal(normalizeUsername("HTTPS://GitHub.com/octocat"), "octocat");
  });

  it("strips a trailing .svg", () => {
    assert.equal(normalizeUsername("octocat.svg"), "octocat");
  });

  it("returns empty for missing input", () => {
    assert.equal(normalizeUsername(null), "");
    assert.equal(normalizeUsername(""), "");
  });

  it("leaves other URLs alone so the regex still rejects them", () => {
    assert.equal(
      /^[a-zA-Z0-9-]{1,39}$/.test(normalizeUsername("https://gitlab.com/octocat")),
      false,
    );
  });
});
