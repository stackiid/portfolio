import assert from "node:assert/strict";
import test from "node:test";
import { validateContact, whatsappUrl } from "../src/utils/contact.js";

const draft = {
  name: "علی",
  contact: "alex+work@example.com",
  message: "Can we talk about React & design?",
};

test("accepts a Unicode name, email aliases and a trimmed message", () => {
  assert.deepEqual(validateContact("email", draft), {});
});

test("reports each invalid field and treats whitespace as empty", () => {
  const errors = validateContact("email", {
    name: " ",
    contact: " ",
    message: "         a",
  });
  assert.deepEqual(Object.keys(errors), ["name", "contact", "message"]);
});

test("invalid addresses and malformed domains are rejected", () => {
  for (const contact of [
    "a..a@example.org",
    "test@mail",
    "u@-test.org",
    "a@b.co\ncc@example.com",
    "a@b..io",
  ]) {
    assert.ok(validateContact("email", { ...draft, contact }).contact);
  }
});

test("enforces message and name limits when browser constraints are skipped", () => {
  const issues = validateContact("email", {
    ...draft,
    name: "a".repeat(81),
    message: "x".repeat(2001),
  });
  assert.ok(issues.name && issues.message);
  assert.ok(
    validateContact("email", { ...draft, message: "too short" }).message,
  );
});

test("WhatsApp accepts international numbers and rejects empty formatting or excessive digits", () => {
  assert.deepEqual(
    validateContact("whatsapp", { ...draft, contact: "+92 300 1234567" }),
    {},
  );
  for (const contact of [
    "+--------",
    "03001234567",
    "+12345",
    "+1234567890123456",
    "abc1234567",
  ]) {
    assert.ok(validateContact("whatsapp", { ...draft, contact }).contact);
  }
});

test("the WhatsApp draft stays inside one query field", () => {
  const url = new URL(
    whatsappUrl("123456789", { ...draft, contact: "+92 300 1234567" }),
  );
  assert.equal(url.origin, "https://wa.me");
  assert.deepEqual([...url.searchParams.keys()], ["text"]);
  assert.ok(url.searchParams.get("text").includes(draft.message));
  assert.ok(url.searchParams.get("text").includes(draft.name));
});
