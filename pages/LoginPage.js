import { BasePage } from './BasePage.js';

/**
 * LoginPage Class
 * Inherits from BasePage and implements selectors and methods specifically for the Login Page.
 */
export class LoginPage extends BasePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    // Call the parent constructor with the page instance
    super(page);
    
    // Target login URL
    this.loginUrl = 'https://www.saucedemo.com/';

    // Selectors
    this.usernameInput = '#user-name';
    this.passwordInput = '#password';
    this.loginButton = '#login-button';
    this.flashMessage = '#flash';
    this.logoutButton = '#logout_sidebar_link';
  }

  
  /**
   * Navigates to the login page
   */
  async navigateToLogin() {
    await this.navigate(this.loginUrl);
  }

  /**
   * Performs the login action by filling in credentials and clicking submit
   * @param {string} username - User username
   * @param {string} password - User password
   */
  async login(username, password) {
    // Fill credentials using inherited BasePage helper functions
    await this.fill(this.usernameInput, username);
    await this.fill(this.passwordInput, password);
    
    // Click the submit button using BasePage helper function
    await this.click(this.loginButton);
  }

  /**
   * Retrieves the text of the status notification (flash message)
   * @returns {Promise<string>}
   */
  async getFlashMessageText() {
    return await this.getText(this.flashMessage);
  }

  /**
   * Checks if the logout button is visible, indicating a successful login
   * @returns {Promise<boolean>}
   */
  async isLogoutButtonVisible() {
    return await this.isElementVisible(this.logoutButton);
  }

  async clickLogoutButton() {
    await this.click(this.logoutButton);
  }
}
