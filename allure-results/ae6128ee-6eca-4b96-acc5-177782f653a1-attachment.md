# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: TC_01_Login_Sucessful.spec.js >> Hybrid Authentication Test Suite >> should perform login tests based on external JSON data
- Location: tests\TC_01_Login_Sucessful.spec.js:23:3

# Error details

```
Error: locator.waitFor: Test ended.
Call log:
  - waiting for locator('#flash') to be visible

```

# Test source

```ts
  1  | /**
  2  |  * BasePage Class
  3  |  * Encapsulates common Playwright actions to promote code reuse and readability across Page Objects.
  4  |  */
  5  | export class BasePage {
  6  |   /**
  7  |    * @param {import('@playwright/test').Page} page - Playwright Page object
  8  |    */
  9  |   constructor(page) {
  10 |     this.page = page;
  11 |   }
  12 | 
  13 |   /**
  14 |    * Navigates to the specified URL
  15 |    * @param {string} path - Target path or URL
  16 |    */
  17 |   async navigate(path) {
  18 |     await this.page.goto(path);
  19 |   }
  20 | 
  21 |   /**
  22 |    * Clicks on the element matching the selector
  23 |    * @param {string} selector - CSS or XPath selector
  24 |    */
  25 |   async click(selector) {
  26 |     const element = this.page.locator(selector);
  27 |     await element.waitFor({ state: 'visible' });
  28 |     await element.click();
  29 |   }
  30 | 
  31 |   /**
  32 |    * Fills the input field matching the selector with the provided text
  33 |    * @param {string} selector - CSS or XPath selector
  34 |    * @param {string} text - Text value to input
  35 |    */
  36 |   async fill(selector, text) {
  37 |     const element = this.page.locator(selector);
  38 |     await element.waitFor({ state: 'visible' });
  39 |     await element.fill(text);
  40 |   }
  41 | 
  42 |   /**
  43 |    * Retrieves the text content of the element matching the selector
  44 |    * @param {string} selector - CSS or XPath selector
  45 |    * @returns {Promise<string>} - Text content of the element
  46 |    */
  47 |   async getText(selector) {
  48 |     const element = this.page.locator(selector);
> 49 |     await element.waitFor({ state: 'visible' });
     |                   ^ Error: locator.waitFor: Test ended.
  50 |     const text = await element.textContent();
  51 |     return text ? text.trim() : '';
  52 |   }
  53 | 
  54 |   /**
  55 |    * Checks if the element matching the selector is visible in the viewport
  56 |    * @param {string} selector - CSS or XPath selector
  57 |    * @returns {Promise<boolean>} - True if visible, false otherwise
  58 |    */
  59 |   async isElementVisible(selector) {
  60 |     try {
  61 |       await this.page.locator(selector).waitFor({ state: 'visible', timeout: 3000 });
  62 |       return true;
  63 |     } catch {
  64 |       return false;
  65 |     }
  66 |   }
  67 | }
  68 | 
```