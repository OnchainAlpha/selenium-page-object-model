const test = require("node:test");
const assert = require("node:assert/strict");
const { buildPage } = require("./model.js");

test("renaming a locator preserves the public setter", () => {
  for (const id of ["guest-name", "guest-label"]) {
    const page = buildPage("guest | " + id + " | text");
    assert.ok(page.code.includes("def set_guest("));
    assert.ok(page.code.includes("field-" + id));
  }
});
test("checkbox changes are conditional", () => {
  const page = buildPage("kit|kit|checkbox");
  assert.ok(page.code.includes("if field.is_selected() != value:"));
  assert.ok(!page.code.includes("send_keys"));
});
test("rejects conflicting and unsafe definitions", () => {
  for (const text of [
    "",
    "a|same|text\nb|same|checkbox",
    "a|first|text\na|next|text",
    "x()|a|text",
    "a|hello'|text",
    "a|aa|script",
  ])
    assert.throws(() => buildPage(text));
});
