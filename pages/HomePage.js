import { BasePage } from './BasePage.js';

/**
 * HomePage Class
 * Inherits from BasePage and implements selectors and methods specifically for the Home Page.
 */
export class HomePage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    // Call the parent constructor with the page instance
    super(page);
    
    // Target home URL
    this.headerTitle = '//div[contains(text(),"Swag Labs")]';
    this.hamburgerMenuButton = '#react-burger-menu-btn';
    
  }

  async getHeaderTitleText() {
    return await this.getText(this.headerTitle);
  }

  async clickHamburgerMenu() {
    return await this.click(this.hamburgerMenuButton);
  }

}
