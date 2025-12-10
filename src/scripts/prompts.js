/**
 * Collection of default prompts for different use cases (ICE POT Format)
 */
export const DEFAULT_PROMPTS = {
 
  /**
   * Selenium Java Page Object Prompt (No Test Class)
   */
  SELENIUM_JAVA_PAGE_ONLY: `
    Instructions:
    - Generate ONLY a Selenium Java Page Object Class (no test code).
    - Add JavaDoc for methods & class.
    - Use Selenium 2.30+ compatible imports.
    - Use meaningful method names.
    - Do NOT include explanations or test code.

    Context:
    DOM:
    \`\`\`html
    \${domContent}
    \`\`\`

    Example:
    \`\`\`java
    package com.testleaf.pages;

    /**
     * Page Object for Component Page
     */
    public class ComponentPage {
        // Add methods as per the DOM
    }
    \`\`\`

    Persona:
    - Audience: Automation engineer focusing on maintainable POM structure.

    Output Format:
    - A single Java class inside a \`\`\`java\`\`\` block.

    Tone:
    - Clean, maintainable, enterprise-ready.
  `,

  /**
   * Selenium C# Page Object Prompt (No Test Class)
   */
  SELENIUM_CSHARP_PAGE_ONLY: `
    Instructions:
    - Generate ONLY a Selenium C# Page Object Class (no test code).
    - Add XML documentation (///) for methods & class.
    - Use Selenium WebDriver 4.0+ compatible imports.
    - Use PascalCase for class and method names (C# conventions).
    - Use camelCase for private fields and parameters.
    - Use meaningful method names.
    - Do NOT include explanations or test code.

    Context:
    DOM:
    \`\`\`html
    \${domContent}
    \`\`\`

    Example:
    \`\`\`csharp
    using OpenQA.Selenium;
    using OpenQA.Selenium.Support.UI;
    using System;

    namespace AutomationFramework.Pages
    {
        /// <summary>
        /// Page Object for Component Page
        /// </summary>
        public class ComponentPage
        {
            private readonly IWebDriver driver;
            private readonly WebDriverWait wait;

            public ComponentPage(IWebDriver driver)
            {
                this.driver = driver;
                this.wait = new WebDriverWait(driver, TimeSpan.FromSeconds(10));
            }

            // Add methods as per the DOM
        }
    }
    \`\`\`

    Persona:
    - Audience: Automation engineer focusing on maintainable POM structure in C#.

    Output Format:
    - A single C# class inside a \`\`\`csharp\`\`\` block.

    Tone:
    - Clean, maintainable, enterprise-ready.
  `,

  /**
   * Cucumber Feature File Only Prompt
   */
  CUCUMBER_ONLY: `
    Instructions:
    - Generate ONLY a Cucumber (.feature) file.
    - Use Scenario Outline with Examples table.
    - Make sure every step is relevant to the provided DOM.
    - Do not combine multiple actions into one step.
    - Use South India realistic dataset (names, addresses, pin codes, mobile numbers).
    - Use dropdown values only from provided DOM.
    - Generate multiple scenarios if applicable.

    Context:
    DOM:
    \`\`\`html
    \${domContent}
    \`\`\`

    Example:
    \`\`\`gherkin
    Feature: Login to OpenTaps

    Scenario Outline: Successful login with valid credentials
      Given I open the login page
      When I type "<username>" into the Username field
      And I type "<password>" into the Password field
      And I click the Login button
      Then I should be logged in successfully

    Examples:
      | username   | password  |
      | "testuser" | "testpass"|
      | "admin"    | "admin123"|
    \`\`\`

    Persona:
    - Audience: BDD testers who only need feature files.

    Output Format:
    - Only valid Gherkin in a \`\`\`gherkin\`\`\` block.

    Tone:
    - Clear, structured, executable.
  `,

  /**
   * Playwright TypeScript Page Object Prompt (No Test Class)
   */
  PLAYWRIGHT_TYPESCRIPT_PAGE_ONLY: `
    Instructions:
    - Generate ONLY a Playwright TypeScript Page Object Class (no test code).
    - Add JSDoc for methods & class.
    - Use Playwright 1.40+ compatible imports.
    - Use meaningful method names.
    - Use async/await pattern.
    - Do NOT include explanations or test code.

    Context:
    DOM:
    \`\`\`html
    \${domContent}
    \`\`\`

    Example:
    \`\`\`typescript
    import { Page } from '@playwright/test';

    /**
     * Page Object for Component Page
     */
    export class ComponentPage {
      constructor(private page: Page) {}
      
      async method() {
        // Add methods as per the DOM
      }
    }
    \`\`\`

    Persona:
    - Audience: Automation engineer focusing on maintainable POM structure with Playwright.

    Output Format:
    - A single TypeScript class inside a \`\`\`typescript\`\`\` block.

    Tone:
    - Clean, maintainable, enterprise-ready.
  `,

  /**
   * Cucumber with Step Definitions
   */
  CUCUMBER_WITH_SELENIUM_JAVA_STEPS: `
    Instructions:
    - Generate BOTH:
      1. A Cucumber .feature file.
      2. A Java step definition class for selenium.
    - Do NOT include Page Object code.
    - Step defs must include WebDriver setup, explicit waits, and actual Selenium code.
    - Use Scenario Outline with Examples table (South India realistic data).

    Context:
    DOM:
    \`\`\`html
    \${domContent}
    \`\`\`
    URL: \${pageUrl}

    Example:
    \`\`\`gherkin
    Feature: Login to OpenTaps

    Scenario Outline: Successful login with valid credentials
      Given I open the login page
      When I type "<username>" into the Username field
      And I type "<password>" into the Password field
      And I click the Login button
      Then I should be logged in successfully

    Examples:
      | username   | password  |
\      | "admin"    | "admin123"|
    \`\`\`

    \`\`\`java
    package com.leaftaps.stepdefs;

    import io.cucumber.java.en.*;
    import org.openqa.selenium.*;
    import org.openqa.selenium.chrome.ChromeDriver;
    import org.openqa.selenium.support.ui.*;

    public class LoginStepDefinitions {
        private WebDriver driver;
        private WebDriverWait wait;

        @io.cucumber.java.Before
        public void setUp() {
            driver = new ChromeDriver();
            wait = new WebDriverWait(driver, Duration.ofSeconds(10));
            driver.manage().window().maximize();
        }

        @io.cucumber.java.After
        public void tearDown() {
            if (driver != null) driver.quit();
        }

        @Given("I open the login page")
        public void openLoginPage() {
            driver.get("\${pageUrl}");
        }

        @When("I type {string} into the Username field")
        public void enterUsername(String username) {
            WebElement el = wait.until(ExpectedConditions.elementToBeClickable(By.id("username")));
            el.sendKeys(username);
        }

        @When("I type {string} into the Password field")
        public void enterPassword(String password) {
            WebElement el = wait.until(ExpectedConditions.elementToBeClickable(By.id("password")));
            el.sendKeys(password);
        }

        @When("I click the Login button")
        public void clickLogin() {
            driver.findElement(By.xpath("//button[contains(text(),'Login')]")).click();
        }

        @Then("I should be logged in successfully")
        public void verifyLogin() {
            WebElement success = wait.until(ExpectedConditions.visibilityOfElementLocated(By.className("success")));
            assert success.isDisplayed();
        }
    }
    \`\`\`

    Persona:
    - Audience: QA engineers working with Cucumber & Selenium.

    Output Format:
    - Gherkin in \`\`\`gherkin\`\`\` block + Java code in \`\`\`java\`\`\` block.

    Tone:
    - Professional, executable, structured.
  `,

  /**
   * Cucumber with C# Step Definitions
   */
  CUCUMBER_WITH_SELENIUM_CSHARP_STEPS: `
    Instructions:
    - Generate BOTH:
      1. A Cucumber .feature file.
      2. A C# step definition class for Selenium using SpecFlow.
    - Do NOT include Page Object code.
    - Step defs must include WebDriver setup, explicit waits, and actual Selenium code.
    - Use Scenario Outline with Examples table (South India realistic data).
    - Use PascalCase for class names and camelCase for parameters.

    Context:
    DOM:
    \`\`\`html
    \${domContent}
    \`\`\`
    URL: \${pageUrl}

    Example:
    \`\`\`gherkin
    Feature: Login to OpenTaps

    Scenario Outline: Successful login with valid credentials
      Given I open the login page
      When I type "<username>" into the Username field
      And I type "<password>" into the Password field
      And I click the Login button
      Then I should be logged in successfully

    Examples:
      | username | password  |
      | admin    | admin123  |
      | testuser | testpass  |
    \`\`\`

    \`\`\`csharp
    using OpenQA.Selenium;
    using OpenQA.Selenium.Chrome;
    using OpenQA.Selenium.Support.UI;
    using TechTalk.SpecFlow;
    using NUnit.Framework;
    using System;

    namespace AutomationFramework.StepDefinitions
    {
        [Binding]
        public class LoginStepDefinitions
        {
            private IWebDriver driver;
            private WebDriverWait wait;

            [Before]
            public void SetUp()
            {
                driver = new ChromeDriver();
                wait = new WebDriverWait(driver, TimeSpan.FromSeconds(10));
                driver.Manage().Window.Maximize();
            }

            [After]
            public void TearDown()
            {
                driver?.Quit();
            }

            [Given("I open the login page")]
            public void OpenLoginPage()
            {
                driver.Navigate().GoToUrl("\${pageUrl}");
            }

            [When("I type \"(.*)\" into the Username field")]
            public void EnterUsername(string username)
            {
                IWebElement element = wait.Until(ExpectedConditions.ElementToBeClickable(By.Id("username")));
                element.SendKeys(username);
            }

            [When("I type \"(.*)\" into the Password field")]
            public void EnterPassword(string password)
            {
                IWebElement element = wait.Until(ExpectedConditions.ElementToBeClickable(By.Id("password")));
                element.SendKeys(password);
            }

            [When("I click the Login button")]
            public void ClickLogin()
            {
                driver.FindElement(By.XPath("//button[contains(text(),'Login')]")).Click();
            }

            [Then("I should be logged in successfully")]
            public void VerifyLogin()
            {
                IWebElement success = wait.Until(ExpectedConditions.VisibilityOfElementLocated(By.ClassName("success")));
                Assert.That(success.Displayed, Is.True);
            }
        }
    }
    \`\`\`

    Persona:
    - Audience: QA engineers working with SpecFlow & Selenium in C#.

    Output Format:
    - Gherkin in \`\`\`gherkin\`\`\` block + C# code in \`\`\`csharp\`\`\` block.

    Tone:
    - Professional, executable, structured.
  `
};

/**
 * Helper function to escape code blocks in prompts
 */
function escapeCodeBlocks(text) {
  return text.replace(/```/g, '\\`\\`\\`');
}

/**
 * Function to fill template variables in a prompt
 */
export function getPrompt(promptKey, variables = {}) {
  let prompt = DEFAULT_PROMPTS[promptKey];
  if (!prompt) {
    throw new Error(`Prompt not found: ${promptKey}`);
  }

  Object.entries(variables).forEach(([k, v]) => {
    const regex = new RegExp(`\\$\\{${k}\\}`, 'g');
    prompt = prompt.replace(regex, v);
  });

  return prompt.trim();
}

export const CODE_GENERATOR_TYPES = {
  SELENIUM_JAVA_PAGE_ONLY: 'Selenium-Java-Page-Only',
  SELENIUM_CSHARP_PAGE_ONLY: 'Selenium-CSharp-Page-Only',
  CUCUMBER_ONLY: 'Cucumber-Only',
  CUCUMBER_WITH_SELENIUM_JAVA_STEPS: 'Cucumber-With-Selenium-Java-Steps',
  CUCUMBER_WITH_SELENIUM_CSHARP_STEPS: 'Cucumber-With-Selenium-CSharp-Steps',
  PLAYWRIGHT_TYPESCRIPT_PAGE_ONLY: 'Playwright-TypeScript-Page-Only',
};
