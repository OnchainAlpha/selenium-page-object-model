function buildPage(definitions) {
  if (typeof definitions !== "string") throw new TypeError("Use text definitions.");
  const lines = definitions.split(/\r\n?|\n/u).filter((line) => line.trim());
  if (lines.length < 1 || lines.length > 6)
    throw new Error("Provide one to six field definitions.");
  const names = new Set(),
    ids = new Set(),
    fields = [];
  const code = [
    "from selenium.webdriver.common.by import By",
    "",
    "class BookingPage:",
    "    def __init__(self, driver):",
    "        self.driver = driver",
  ];
  for (const [i, line] of lines.entries()) {
    const pieces = line.split("|").map((piece) => piece.trim());
    const [name, suffix, type] = pieces;
    if (
      pieces.length !== 3 ||
      !/^[a-z][a-z0-9_]{0,30}$/u.test(name) ||
      !/^[a-z][a-z0-9_-]{0,30}$/u.test(suffix) ||
      !["text", "checkbox"].includes(type)
    )
      throw new Error("Check row " + (i + 1) + ". Use name | id | text or checkbox.");
    const id = "field-" + suffix;
    if (names.has(name)) throw new Error("Duplicate method name on row " + (i + 1) + ".");
    if (ids.has(id)) throw new Error("Duplicate ID on row " + (i + 1) + ".");
    names.add(name);
    ids.add(id);
    fields.push({ name, id, type });
    code.push(
      "",
      "    def set_" + name + "(self, value):",
      '        field = self.driver.find_element(By.ID, "' + id + '")',
    );
    if (type === "text") code.push("        field.clear()", "        field.send_keys(value)");
    else code.push("        if field.is_selected() != value:", "            field.click()");
  }
  return { fields, code: code.join("\n") };
}

if (typeof module !== "undefined") module.exports = { buildPage };
