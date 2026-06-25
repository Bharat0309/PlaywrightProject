/**
 * BasePage Class
 * Encapsulates common Playwright actions to promote code reuse and readability across Page Objects.
 */
export class BasePage {
  /**
   * @param {import('@playwright/test').Page} page - Playwright Page object
   */
  constructor(page) {
    this.page = page;
  }

  /**
   * Navigates to the specified URL
   * @param {string} path - Target path or URL
   */
  async navigate(path) {
    await this.page.goto(path);
  }

  /**
   * Clicks on the element matching the selector
   * @param {string} selector - CSS or XPath selector
   */
  async click(selector) {
    const element = this.page.locator(selector);
    await element.waitFor({ state: 'visible' });
    await element.click();
  }

  /**
   * Fills the input field matching the selector with the provided text
   * @param {string} selector - CSS or XPath selector
   * @param {string} text - Text value to input
   */
  async fill(selector, text) {
    const element = this.page.locator(selector);
    await element.waitFor({ state: 'visible' });
    await element.fill(text);
  }

  /**
   * Retrieves the text content of the element matching the selector
   * @param {string} selector - CSS or XPath selector
   * @returns {Promise<string>} - Text content of the element
   */
  async getText(selector) {
    const element = this.page.locator(selector);
    await element.waitFor({ state: 'visible' });
    const text = await element.textContent();
    return text ? text.trim() : '';
  }

  /**
   * Checks if the element matching the selector is visible in the viewport
   * @param {string} selector - CSS or XPath selector
   * @returns {Promise<boolean>} - True if visible, false otherwise
   */
  async isElementVisible(selector) {
    try {
      await this.page.locator(selector).waitFor({ state: 'visible', timeout: 3000 });
      return true;
    } catch {
      return false;
    }
  }
}
