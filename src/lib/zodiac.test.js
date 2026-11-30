import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { signFromBirthdate, validateZodiacParams } from "./zodiac.js";

describe("signFromBirthdate", () => {
  it("maps a real date to its animal year", () => {
    assert.equal(signFromBirthdate("1995-04-24").id, "pig");
    assert.equal(signFromBirthdate("1996-02-29").id, "rat");
  });

  it("rejects dates that do not exist", () => {
    assert.equal(signFromBirthdate("1995-02-31"), null);
    assert.equal(signFromBirthdate("1995-04-31"), null);
    assert.equal(signFromBirthdate("1995-02-29"), null);
    assert.equal(signFromBirthdate("1995-13-01"), null);
  });

  it("rejects other formats", () => {
    assert.equal(signFromBirthdate("04/24/1995"), null);
    assert.equal(signFromBirthdate("1995-4-24"), null);
  });
});

describe("validateZodiacParams", () => {
  it("accepts valid or missing params", () => {
    assert.equal(validateZodiacParams({}), null);
    assert.equal(validateZodiacParams({ sign: "Tiger" }), null);
    assert.equal(validateZodiacParams({ birthdate: "1995-04-24" }), null);
  });

  it("reports an unknown sign", () => {
    assert.match(validateZodiacParams({ sign: "tigr" }), /^Unknown sign "tigr"/);
  });

  it("caps a long sign in the message", () => {
    const msg = validateZodiacParams({ sign: "x".repeat(200) });
    assert.ok(msg.length < 60, msg);
  });

  it("reports an invalid birthdate", () => {
    const msg = "birthdate must be a real date in YYYY-MM-DD";
    assert.equal(validateZodiacParams({ birthdate: "04/24/1995" }), msg);
    assert.equal(validateZodiacParams({ birthdate: "1995-02-31" }), msg);
  });
});
