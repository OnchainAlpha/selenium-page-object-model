# Selenium Page Object Model Generator for Python

**[Try the live demo →](https://onchainalpha.github.io/selenium-page-object-model/)** · [All demos](https://onchainalpha.github.io/onchain-bureau-demos/)

Define the fields of a fictional workshop form and inspect the matching Python page object. Change an element ID while keeping the test method stable.

![A two-field booking form beside a generated BookingPage class with reusable text and checkbox methods](preview.png)

## Try it in your browser

1. Each row describes a method suffix, a local element ID suffix and a type. The default `guest` row creates a text box with ID `field-guest-name` and a Python method called `set_guest`.
2. Select **Rename locator**. The field’s ID changes to `field-guest-label`. The test still calls `set_guest`.
3. Select **Duplicate ID** to see how conflicting definitions are caught before generation.

Use lowercase letters, digits and underscores for names. Start with a letter. Local ID suffixes may also contain hyphens. The generator accepts up to six unique fields with types `text` and `checkbox`. Edits recreate the fixture and clear its field values. Generated code is plain text.

The generated methods fill local fields. The test owns its assertions. No code from the editor is run. This independent Wirebrain simulation runs offline in JavaScript. It has no official affiliation with Selenium.

## Selenium Python example

With the default fixture open in `driver`, this excerpt shows the generated text action and a separate assertion in a test.

```python
from selenium.webdriver.common.by import By

class BookingPage:
    def __init__(self, driver):
        self.driver = driver

    def set_guest(self, value):
        field = self.driver.find_element(By.ID, "field-guest-name")
        field.clear()
        field.send_keys(value)

page = BookingPage(driver)
page.set_guest("Sam")
assert driver.find_element(By.ID, "field-guest-name").get_attribute("value") == "Sam"
```

See [the Selenium documentation](https://www.selenium.dev/documentation/test_practices/encouraged/page_object_models/) for the corresponding API and concepts. The demo displays the behavior locally and never executes Python or connects to a remote browser.

## Use the JavaScript

[Read the implementation](model.js) · [See the tests](model.test.cjs)

```js
const { buildPage } = require("./model.js");
const page = buildPage("guest | guest-name | text");
console.log(page.fields[0].id, page.code.includes("def set_guest(")); // field-guest-name true
```

[Download the demo](https://github.com/OnchainAlpha/selenium-page-object-model/archive/refs/heads/main.zip), extract the ZIP and open `index.html`. Run `node --test model.test.cjs` with Node.js 22. The JavaScript example needs no package installation.

## More from Wirebrain

**Want the rest of the code?** Join [Web3 BD Hub](https://t.me/web3bdhub) by referral or email [info@onchainbureau.com](mailto:info@onchainbureau.com?subject=GitHub%20%2F%20selenium-page-object-model) to request access. Mention `selenium-page-object-model` and what you’re building.

[Explore Wirebrain](https://wirebrain.onchainbureau.com/) · [Onchain Bureau](https://onchainbureau.com/) · [All Onchain Bureau and Wirebrain projects](https://github.com/OnchainAlpha/onchain-bureau-demos)
