// SDET Academy data — modules, lessons and feature data.
// Detailed lessons are keyed "moduleId::Topic title" with all 12 sections.
// Topics without a lesson entry show an honest 'in preparation' page.
window.SDET_DATA = {
 "modules": [
  {
   "id": "testing",
   "icon": "🧭",
   "name": "Testing Fundamentals",
   "desc": "Testing principles, SDLC/STLC, test design, defect lifecycle, Agile and risk-based testing.",
   "topics": [
    "Testing principles & terminology",
    "SDLC and STLC",
    "Testing levels and types",
    "Test design techniques",
    "Test case design and review",
    "Defect lifecycle and reporting",
    "Agile, Scrum and Jira",
    "Risk-based testing",
    "Test metrics and test strategy"
   ]
  },
  {
   "id": "java",
   "icon": "☕",
   "name": "Core Java Programming",
   "desc": "Java foundations, OOP, strings, collections, exceptions, streams, concurrency and coding.",
   "topics": [
    "Java platform: JDK, JRE & JVM",
    "Data types, variables and operators",
    "Control flow and loops",
    "Arrays and strings",
    "OOP concepts",
    "Classes, objects and constructors",
    "Inheritance, overriding and overloading",
    "Interfaces and abstract classes",
    "Collections Framework",
    "Generics and wrapper classes",
    "Exception handling",
    "Java 8 features and lambda expressions",
    "Streams API",
    "equals, hashCode and toString",
    "Multithreading and ThreadLocal",
    "File handling and Properties",
    "Java coding interview problems"
   ]
  },
  {
   "id": "dsa",
   "icon": "🧩",
   "name": "DSA for SDET Interviews",
   "desc": "Interview-focused data structures, problem-solving patterns and complexity analysis.",
   "topics": [
    "Time and space complexity",
    "Arrays and strings patterns",
    "HashMap and HashSet problems",
    "Two pointers",
    "Sliding window",
    "Stack and queue",
    "Sorting and searching",
    "Recursion and basic linked lists",
    "Problem-solving and edge cases"
   ]
  },
  {
   "id": "selenium",
   "icon": "🌐",
   "name": "Selenium WebDriver",
   "desc": "Browser automation, locators, waits, browser controls, POM and robust UI automation.",
   "topics": [
    "Selenium fundamentals",
    "CSS Selectors",
    "XPath",
    "WebDriver methods",
    "WebElement methods",
    "Waits and synchronization",
    "Dropdown handling",
    "Alerts and frames",
    "Windows and tabs",
    "Actions class",
    "JavaScriptExecutor",
    "POM and PageFactory",
    "Selenium Grid"
   ]
  },
  {
   "id": "testng",
   "icon": "🧪",
   "name": "TestNG",
   "desc": "Lifecycle, XML, attributes, data-driven tests, parallel execution, listeners, retries and reports.",
   "topics": [
    "Lifecycle & Annotations",
    "testng.xml: Suite, Test & Class",
    "@Test Attributes",
    "Assertions: Hard vs Soft",
    "Grouping",
    "Parameters & DataProvider",
    "Dependencies and execution order",
    "Parallel Execution",
    "Listeners",
    "Retry Mechanism",
    "Reporting and screenshots",
    "Factory, Maven Surefire and CI"
   ]
  },
  {
   "id": "cucumber",
   "icon": "🥒",
   "name": "Cucumber & BDD",
   "desc": "Behaviour-driven development, Gherkin, step definitions, hooks, runners and reporting.",
   "topics": [
    "BDD concepts and benefits",
    "Gherkin syntax and keywords",
    "Feature files and scenarios",
    "Step definitions and expressions",
    "Hooks and tags",
    "Scenario Outline and Examples",
    "Runner configuration and plugins",
    "Cucumber with Selenium and TestNG"
   ]
  },
  {
   "id": "api",
   "icon": "🔌",
   "name": "API Testing & REST Assured",
   "desc": "HTTP, REST, JSON, authentication, API validation, automation and service-level testing.",
   "topics": [
    "API testing fundamentals",
    "HTTP methods, status codes and headers",
    "REST principles and idempotency",
    "Postman collections and environments",
    "Request and response validation",
    "JSON and JSONPath",
    "Authentication: API keys, OAuth and JWT",
    "REST Assured basics",
    "Serialization and deserialization",
    "API chaining and schema validation",
    "Negative, boundary and contract testing"
   ]
  },
  {
   "id": "sql",
   "icon": "🗄️",
   "name": "SQL & Database Testing",
   "desc": "Relational database concepts, SQL queries, joins, subqueries, window functions and JDBC.",
   "topics": [
    "Database fundamentals and keys",
    "SELECT, WHERE, ORDER BY and DISTINCT",
    "Aggregate functions and GROUP BY",
    "INNER, LEFT, RIGHT and self joins",
    "Subqueries and CTEs",
    "INSERT, UPDATE and DELETE",
    "Constraints, indexes and transactions",
    "Window functions and ranking",
    "JDBC database validation",
    "Data integrity and backend test scenarios"
   ]
  },
  {
   "id": "framework",
   "icon": "🏗️",
   "name": "Automation Framework Design",
   "desc": "Design a maintainable test framework with reusable components, test data, logs and reports.",
   "topics": [
    "Automation framework architecture",
    "Page Object Model and component objects",
    "DriverFactory and ThreadLocal",
    "BaseTest and lifecycle design",
    "Configuration and environment management",
    "Test data management and DataProvider",
    "Reusable waits, actions and utilities",
    "Logging and failure screenshots",
    "Reporting: Extent and Allure concepts",
    "Maven project structure and dependencies",
    "Design patterns: Singleton, Factory and Builder",
    "Framework design interview and trade-offs"
   ]
  },
  {
   "id": "devops",
   "icon": "⚙️",
   "name": "Git, CI/CD & Engineering Tools",
   "desc": "Version control, build tools, pipelines, containers, Linux basics and quality gates.",
   "topics": [
    "Git fundamentals and daily commands",
    "Branching, merge, rebase and conflicts",
    "GitHub pull requests and code review",
    "Maven lifecycle and build profiles",
    "Jenkins pipeline fundamentals",
    "GitHub Actions workflow basics",
    "CI test execution, reports and artifacts",
    "Docker fundamentals for test environments",
    "Linux command-line essentials",
    "Environment variables and secrets management"
   ]
  },
  {
   "id": "quality",
   "icon": "📈",
   "name": "Advanced Quality Engineering",
   "desc": "Senior SDET concepts: performance, reliability, security awareness, observability and system design.",
   "topics": [
    "Test pyramid and test strategy",
    "Microservices and distributed systems testing",
    "Performance testing fundamentals",
    "Load, stress and endurance concepts",
    "Test doubles: mocks, stubs and fakes",
    "Contract testing and service virtualization",
    "Logs, metrics and observability",
    "Flaky test diagnosis and suite optimization",
    "Quality ownership and engineering metrics"
   ]
  }
 ],
 "lessons": {
  "selenium::Selenium fundamentals": {
   "what": "Selenium WebDriver is a browser-automation library. Your Java code sends commands (open page, find element, click, type) to a real browser and reads results back, exactly like a user would.",
   "why": "Manual regression of the same flows every release is slow and error-prone. Selenium gives fast, repeatable UI checks, cross-browser coverage, and evidence (screenshots, logs) for every run.",
   "how": [
    "Your test script uses the Selenium client library (Java bindings).",
    "Each command is sent as an HTTP request using the W3C WebDriver protocol (JSON payloads).",
    "A browser-specific driver executable (ChromeDriver, GeckoDriver, EdgeDriver) receives the command.",
    "The driver controls the real browser and returns the result (element reference, text, title).",
    "A session is created when you instantiate the driver and ends with driver.quit(). In Selenium 4, Selenium Manager auto-downloads the correct driver, so no System.setProperty path is needed."
   ],
   "syntax": "WebDriver is an interface; ChromeDriver/FirefoxDriver/EdgeDriver are implementations. Programming to the interface lets you switch browsers by changing one line. Key objects: WebDriver (browser), WebElement (page element), By (locator), Select, Actions, WebDriverWait.",
   "code": "import org.openqa.selenium.By;\nimport org.openqa.selenium.WebDriver;\nimport org.openqa.selenium.chrome.ChromeDriver;\n\npublic class SeleniumBasics {\n    public static void main(String[] args) {\n        // Selenium 4: driver binary is managed automatically\n        WebDriver driver = new ChromeDriver();\n        try {\n            driver.manage().window().maximize();\n            driver.get(\"https://example.com\");          // waits for page load\n            System.out.println(driver.getTitle());        // read page title\n            System.out.println(driver.getCurrentUrl());\n            driver.findElement(By.linkText(\"More information...\")).click();\n            driver.navigate().back();                     // browser history\n            driver.navigate().forward();\n            driver.navigate().refresh();\n        } finally {\n            driver.quit(); // closes ALL windows and ends the session\n        }\n    }\n}",
   "framework": "In a framework, driver creation lives in one DriverFactory class, not in every test. Tests receive a ready driver from BaseTest (@BeforeMethod), page objects use that same driver, and teardown always calls quit() in @AfterMethod so sessions never leak — critical for parallel and CI runs.",
   "flow": [
    "Test starts -> DriverFactory creates ChromeDriver with ChromeOptions (headless in CI).",
    "Session ID is created; every command carries this session.",
    "driver.get(url) loads the page; findElement returns a WebElement reference.",
    "Actions (click/sendKeys) execute in the browser; assertions verify text/state.",
    "driver.quit() deletes the session and closes the browser."
   ],
   "mistakes": [
    "Using driver.close() instead of quit() — close() closes only the current window; the session/driver process can stay alive.",
    "Hard-coding driver paths with System.setProperty — outdated in Selenium 4.",
    "Creating a new driver inside every page object instead of sharing one session.",
    "No try/finally or teardown, so a failed assertion leaves zombie browsers in CI."
   ],
   "qa": {
    "basic": [
     [
      "What is Selenium WebDriver?",
      "A W3C-standard browser automation API: client library sends HTTP/JSON commands to a browser driver, which controls the real browser."
     ],
     [
      "close() vs quit()?",
      "close() closes the current window; quit() closes all windows, ends the session and stops the driver. Always quit() in teardown."
     ]
    ],
    "intermediate": [
     [
      "How does Selenium work internally?",
      "Script -> Java client library -> W3C WebDriver protocol over HTTP -> ChromeDriver -> browser. Each command is a request/response; a session ID ties them together."
     ],
     [
      "Why program to the WebDriver interface?",
      "So the same tests run on Chrome/Firefox/Edge by swapping the implementation in DriverFactory, with zero test-code changes."
     ]
    ],
    "advanced": [
     [
      "Selenium 4 improvements?",
      "W3C protocol (no JSON Wire), Selenium Manager for driver binaries, relative locators, CDP access via DevTools, improved Grid with Docker support."
     ],
     [
      "How do you run headless in CI?",
      "ChromeOptions.addArguments('--headless=new','--no-sandbox','--disable-dev-shm-usage'), passed to ChromeDriver in DriverFactory based on a config flag."
     ]
    ]
   },
   "practice": [
    "Launch Chrome, open a site, print title and URL, navigate back/forward/refresh, then quit.",
    "Switch the same script to Firefox/Edge by changing only the driver line.",
    "Explain the architecture aloud in 90 seconds without notes."
   ],
   "revision": [
    "Script -> client library -> W3C protocol -> driver -> browser.",
    "Selenium 4 = no driver path needed (Selenium Manager).",
    "get() waits for page load; navigate() handles history.",
    "quit() always in teardown."
   ],
   "oneline": "Selenium WebDriver automates real browsers through the W3C protocol: my Java code talks to ChromeDriver, which drives Chrome, and I always end the session with quit()."
  },
  "selenium::XPath": {
   "what": "XPath is a query language to locate elements in the HTML DOM by structure, attributes or text. In Selenium: driver.findElement(By.xpath(\"...\"))",
   "why": "Real applications often lack stable ids. XPath can find elements CSS cannot: by visible text, by parent/ancestor, by following sibling, or relative to another element (e.g. the price next to a product name).",
   "how": [
    "Absolute XPath starts from /html and follows the full tree — brittle, avoid it.",
    "Relative XPath starts with // and searches anywhere in the DOM — always prefer this.",
    "Predicates in [] filter nodes: attribute, text, position, contains().",
    "Axes move around a known node: parent, ancestor, following-sibling, preceding-sibling, child, descendant."
   ],
   "syntax": "//tag[@attribute='value'] · //tag[text()='Login'] · //tag[contains(text(),'Log')] · //tag[contains(@class,'btn')] · //tag[@id='a' and @type='submit'] · (//tag)[2] second match · //label[text()='Email']/following-sibling::input · //div[@class='card']//span[@class='price']",
   "code": "import org.openqa.selenium.By;\nimport org.openqa.selenium.WebDriver;\nimport org.openqa.selenium.WebElement;\nimport org.openqa.selenium.chrome.ChromeDriver;\nimport java.util.List;\n\npublic class XPathExamples {\n    public static void main(String[] args) {\n        WebDriver driver = new ChromeDriver();\n        driver.get(\"https://example.com/products\");\n\n        // By attribute\n        WebElement search = driver.findElement(By.xpath(\"//input[@id='search']\"));\n        // By visible text (exact and partial)\n        driver.findElement(By.xpath(\"//button[text()='Search']\")).click();\n        driver.findElement(By.xpath(\"//a[contains(text(),'Deal')]\")).click();\n        // Relative to a label: input after the Email label\n        WebElement email = driver.findElement(\n            By.xpath(\"//label[text()='Email']/following-sibling::input\"));\n        // All product prices inside cards\n        List<WebElement> prices = driver.findElements(\n            By.xpath(\"//div[contains(@class,'card')]//span[contains(@class,'price')]\"));\n        for (WebElement p : prices) System.out.println(p.getText());\n        // Dynamic value built at runtime\n        String product = \"Laptop\";\n        driver.findElement(By.xpath(\n            \"//div[text()='\" + product + \"']/following-sibling::button\")).click();\n        driver.quit();\n    }\n}",
   "framework": "Page objects store XPath as By constants, built from stable attributes/text, never absolute paths. For tables and product lists, one XPath returns all rows/cards and the test loops — e.g. collect every price, parse to double, assert max/min. Dynamic XPaths are built with String.format in a helper method.",
   "flow": [
    "Inspect element in DevTools; note stable attribute or text.",
    "Write relative XPath starting with //.",
    "Test it in DevTools console: $x(\"//button[text()='Search']\") must return exactly 1 node.",
    "Use findElement for one, findElements for many; add explicit wait before interacting."
   ],
   "mistakes": [
    "Absolute XPath /html/body/div[3]/... breaks on any layout change.",
    "Using index [1] everywhere instead of a meaningful predicate.",
    "contains(@class,'btn') matching 'btn-primary-large' unintentionally — check uniqueness.",
    "Text with extra spaces: use normalize-space() — //button[normalize-space()='Search'].",
    "Forgetting quotes inside dynamic XPath strings."
   ],
   "qa": {
    "basic": [
     [
      "Absolute vs relative XPath?",
      "Absolute starts at /html (brittle); relative starts with // and searches anywhere (preferred)."
     ],
     [
      "How to locate by text?",
      "//tag[text()='Exact'] or contains(text(),'partial')."
     ]
    ],
    "intermediate": [
     [
      "XPath vs CSS selector?",
      "CSS is faster/simpler for id/class/attribute; XPath wins for text-based, parent and sibling traversal. I default to CSS/id and use XPath when structure/text is the only stable anchor."
     ],
     [
      "How do you handle dynamic elements?",
      "Anchor on stable text/attributes with contains() and axes, build XPath at runtime with the dynamic value, and wait explicitly for visibility."
     ]
    ],
    "advanced": [
     [
      "Find the price of a specific product in a list.",
      "//div[text()='ProductName']/ancestor::div[contains(@class,'card')]//span[contains(@class,'price')] — anchor on name, go up to card, then down to price."
     ],
     [
      "Why did your XPath return multiple elements?",
      "Predicate not unique; tighten with ancestor scope or additional attribute, and verify count with $x() in console before coding."
     ]
    ]
   },
   "practice": [
    "Write XPath for: login button by text, input after a label, all rows of a table, second product card.",
    "On any e-commerce page, collect all prices with one XPath and print max/min.",
    "Convert 3 absolute XPaths to relative ones."
   ],
   "revision": [
    "// = relative, always. Predicates [] filter. Axes move from a known node.",
    "text(), contains(), normalize-space() for text matching.",
    "Verify uniqueness in DevTools with $x() before using."
   ],
   "oneline": "I use relative XPath anchored on stable text or attributes, with axes like following-sibling and ancestor for dynamic layouts, and I verify uniqueness in DevTools first."
  },
  "selenium::Waits and synchronization": {
   "what": "Waits make Selenium pause until the page/element is ready, instead of failing because the UI was slower than the script. Three types: implicit, explicit (WebDriverWait + ExpectedConditions), and fluent wait.",
   "why": "Modern pages load data asynchronously (AJAX, loaders, animations). Without synchronization you get NoSuchElementException, ElementNotInteractableException and flaky tests that pass locally and fail in CI.",
   "how": [
    "Implicit wait: driver-level setting; findElement polls the DOM for up to X seconds. Applies to every findElement.",
    "Explicit wait: wait for one specific condition on one element (visible, clickable, text present). Best practice.",
    "Fluent wait: explicit wait with custom polling interval and ignored exceptions.",
    "Page load timeout and script timeout are separate driver timeouts — not element waits."
   ],
   "syntax": "new WebDriverWait(driver, Duration.ofSeconds(10)).until(ExpectedConditions.visibilityOfElementLocated(By.id(\"x\"))) · elementToBeClickable · presenceOfElementLocated (in DOM, may be hidden) · invisibilityOfElementLocated (loader gone) · textToBePresentInElementLocated · alertIsPresent · frameToBeAvailableAndSwitchToIt · stalenessOf",
   "code": "import org.openqa.selenium.By;\nimport org.openqa.selenium.WebDriver;\nimport org.openqa.selenium.WebElement;\nimport org.openqa.selenium.chrome.ChromeDriver;\nimport org.openqa.selenium.support.ui.ExpectedConditions;\nimport org.openqa.selenium.support.ui.WebDriverWait;\nimport java.time.Duration;\n\npublic class WaitsExample {\n    public static void main(String[] args) {\n        WebDriver driver = new ChromeDriver();\n        driver.get(\"https://example.com/login\");\n\n        // Explicit wait: the right tool for dynamic UI\n        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(15));\n\n        WebElement user = wait.until(\n            ExpectedConditions.visibilityOfElementLocated(By.id(\"username\")));\n        user.sendKeys(\"killadi\");\n\n        // Wait until loader disappears, then click when clickable\n        wait.until(ExpectedConditions.invisibilityOfElementLocated(By.id(\"loader\")));\n        wait.until(ExpectedConditions.elementToBeClickable(By.id(\"loginBtn\"))).click();\n\n        // Wait for result text\n        wait.until(ExpectedConditions.textToBePresentInElementLocated(\n            By.id(\"welcome\"), \"Welcome\"));\n        driver.quit();\n    }\n}",
   "framework": "Frameworks wrap waits in a WaitUtils/utility class: waitForVisible(locator), waitForClickable(locator), waitForLoaderToDisappear(). Page objects call these instead of Thread.sleep. One global explicit-wait timeout comes from config; implicit wait is kept at 0 to avoid unpredictable combined delays.",
   "flow": [
    "Identify what changes: element appears, becomes clickable, loader hides, text updates.",
    "Pick the matching ExpectedCondition.",
    "until() polls (default every 500 ms) until true or timeout.",
    "On timeout you get TimeoutException — a clear signal of what never became ready."
   ],
   "mistakes": [
    "Thread.sleep() — fixed delay: too short = flaky, too long = slow suite. Never in framework code.",
    "Mixing implicit + explicit waits — total wait becomes unpredictable (Selenium docs warn against it).",
    "presenceOfElementLocated when you actually need visibility/clickability.",
    "Implicit wait does not wait for navigation/page load — that is pageLoadTimeout."
   ],
   "qa": {
    "basic": [
     [
      "Implicit vs explicit wait?",
      "Implicit is a global findElement polling setting; explicit waits for a specific condition on a specific element. Explicit is preferred."
     ],
     [
      "Why not Thread.sleep?",
      "It always waits the full time and still flakes if the UI is slower; condition waits return as soon as ready and fail with a clear timeout."
     ]
    ],
    "intermediate": [
     [
      "visibility vs presence?",
      "Presence = in DOM (may be hidden). Visibility = in DOM and displayed with size > 0. Clicking needs elementToBeClickable."
     ],
     [
      "How do you handle a loader/spinner?",
      "Wait for invisibilityOfElementLocated(loader) before interacting; this also fixes most ElementClickInterceptedException cases."
     ]
    ],
    "advanced": [
     [
      "Fluent wait use case?",
      "Custom polling + ignoring NoSuchElement/StaleElement while polling, e.g. checking a value that updates every second."
     ],
     [
      "Your test passes locally, fails in CI with timeout. Debug?",
      "Check headless rendering, slower CI machine (raise condition timeout, not sleep), network/data differences, and screenshot + page source captured on failure by the listener."
     ]
    ]
   },
   "practice": [
    "Replace 3 Thread.sleep calls with explicit waits.",
    "Wait for a dropdown's options to load, then select by text.",
    "Wait for loader invisibility before clicking submit."
   ],
   "revision": [
    "Explicit wait + ExpectedConditions is the default tool.",
    "Never mix implicit and explicit; never Thread.sleep.",
    "Clickable for clicks, visibility for reading, invisibility for loaders."
   ],
   "oneline": "I synchronize with explicit waits and ExpectedConditions — clickable before clicking, invisibility for loaders — and I never use Thread.sleep or mix implicit with explicit waits."
  },
  "selenium::Dropdown handling": {
   "what": "A dropdown lets the user pick one (or many) options. Two kinds: standard HTML <select> element, handled with Selenium's Select class; and custom dropdowns built with div/ul/li, handled by clicking and choosing from a list.",
   "why": "Forms everywhere use dropdowns (country, category, sort-by, filters). Using Select on a custom dropdown throws UnexpectedTagNameException — recognizing the type first is the skill interviewers test.",
   "how": [
    "Inspect the element tag. If <select>: wrap in Select, use selectByVisibleText / selectByValue / selectByIndex, verify with getFirstSelectedOption().",
    "If div/button + ul/li: click to open, explicit-wait for options to be visible, loop options, click matching text.",
    "Multi-select: isMultiple(), select several, deselectAll() (only valid for multi-select)."
   ],
   "syntax": "Select s = new Select(element); s.selectByVisibleText(\"India\"); s.selectByValue(\"IN\"); s.selectByIndex(2); s.getOptions(); s.getFirstSelectedOption().getText();",
   "code": "import org.openqa.selenium.By;\nimport org.openqa.selenium.WebDriver;\nimport org.openqa.selenium.WebElement;\nimport org.openqa.selenium.chrome.ChromeDriver;\nimport org.openqa.selenium.support.ui.ExpectedConditions;\nimport org.openqa.selenium.support.ui.Select;\nimport org.openqa.selenium.support.ui.WebDriverWait;\nimport java.time.Duration;\nimport java.util.List;\n\npublic class DropdownExample {\n    public static void main(String[] args) {\n        WebDriver driver = new ChromeDriver();\n        driver.get(\"https://example.com/register\");\n\n        // 1) Standard <select> dropdown\n        WebElement countryEl = driver.findElement(By.id(\"country\"));\n        Select country = new Select(countryEl);\n        country.selectByVisibleText(\"India\");\n        // country.selectByValue(\"IN\");   // by value attribute\n        // country.selectByIndex(2);      // by position (least stable)\n        System.out.println(\"Selected: \" +\n            country.getFirstSelectedOption().getText()); // verify\n\n        // 2) Custom dropdown (div + list items) - Select class will NOT work\n        driver.findElement(By.id(\"cityDropdown\")).click(); // open it\n        WebDriverWait wait = new WebDriverWait(driver, Duration.ofSeconds(10));\n        List<WebElement> options = wait.until(\n            ExpectedConditions.visibilityOfAllElementsLocatedBy(\n                By.cssSelector(\"#cityList li\")));\n        for (WebElement option : options) {\n            if (option.getText().trim().equalsIgnoreCase(\"Chennai\")) {\n                option.click();\n                break;\n            }\n        }\n        driver.quit();\n    }\n}",
   "framework": "Page objects expose selectCountry(String), selectCity(String) methods; tests pass data from DataProvider/Excel. A reusable DropdownUtils handles both types: detect tag name, branch to Select or click-and-loop, always verify the selected value afterwards.",
   "flow": [
    "Check tag name: select or custom?",
    "Standard: Select class + selectByVisibleText (most readable/stable).",
    "Custom: click open -> wait options visible -> loop -> click match.",
    "Verify selection (getFirstSelectedOption or displayed text) before asserting."
   ],
   "mistakes": [
    "Using Select on a div — UnexpectedTagNameException.",
    "selectByIndex when option order changes with data.",
    "Not waiting for custom options to render before looping (empty list).",
    "Matching text without trim()/equalsIgnoreCase — whitespace breaks equality."
   ],
   "qa": {
    "basic": [
     [
      "How do you select from a dropdown?",
      "For <select>, Select class with selectByVisibleText/Value/Index; verify with getFirstSelectedOption()."
     ],
     [
      "How to get all options?",
      "select.getOptions() returns List<WebElement>; loop and getText()."
     ]
    ],
    "intermediate": [
     [
      "Custom dropdown handling?",
      "Click to open, explicit-wait for options, loop and click by text. Select class only works on <select> tags."
     ],
     [
      "Multi-select dropdown?",
      "Check isMultiple(), select multiple options, getAllSelectedOptions(), deselectAll()/deselectByVisibleText()."
     ]
    ],
    "advanced": [
     [
      "Options load via API after opening. Handle?",
      "Explicit wait on visibilityOfAllElementsLocatedBy and on option count > 1; retry opening if list is stale after re-render."
     ],
     [
      "Searchable dropdown (type to filter)?",
      "Click, sendKeys partial text into the input, wait for filtered suggestions, click exact match."
     ]
    ]
   },
   "practice": [
    "Select by visible text, value and index; print all options and the selected one.",
    "Handle a custom dropdown by looping options and clicking 'India'.",
    "Write a reusable selectByText(locator, text) utility for both types."
   ],
   "revision": [
    "<select> = Select class. Custom = click, wait, loop, click.",
    "Always verify with getFirstSelectedOption().",
    "visibleText > value > index for stability."
   ],
   "oneline": "First I check the tag: for a standard select I use the Select class and verify with getFirstSelectedOption; for custom dropdowns I click, wait for options, and click the matching text."
  },
  "testng::Lifecycle & Annotations": {
   "what": "TestNG lifecycle annotations control what runs before/after suites, tests, classes and methods, so setup and cleanup are automatic and ordered.",
   "why": "Without lifecycle hooks, every test repeats browser launch, login and cleanup code. Annotations separate setup/teardown from test logic and guarantee cleanup even when a test fails.",
   "how": [
    "@BeforeSuite (once, before everything) -> @BeforeTest (before XML <test>) -> @BeforeClass (once per class) -> @BeforeMethod (before EVERY test) -> @Test -> @AfterMethod (after EVERY test) -> @AfterClass -> @AfterTest -> @AfterSuite.",
    "Scope rule: Suite = whole run, Test = XML <test> block, Class = one class, Method = each test method.",
    "Configuration methods run even if the test fails (unless alwaysRun issues with dependencies/groups)."
   ],
   "syntax": "@BeforeSuite @BeforeTest @BeforeClass @BeforeMethod @Test @AfterMethod @AfterClass @AfterTest @AfterSuite · @BeforeGroups/@AfterGroups for group-scoped setup.",
   "code": "import org.testng.annotations.*;\n\npublic class LifecycleExample {\n\n    @BeforeSuite\n    public void beforeSuite() {\n        System.out.println(\"1. BeforeSuite - once: load config, init report\");\n    }\n    @BeforeClass\n    public void beforeClass() {\n        System.out.println(\"2. BeforeClass - once per class: create page objects\");\n    }\n    @BeforeMethod\n    public void beforeMethod() {\n        System.out.println(\"3. BeforeMethod - EVERY test: launch browser, login\");\n    }\n    @Test(priority = 1)\n    public void testOne() { System.out.println(\"4. Test One\"); }\n\n    @Test(priority = 2)\n    public void testTwo() { System.out.println(\"4. Test Two\"); }\n\n    @AfterMethod\n    public void afterMethod() {\n        System.out.println(\"5. AfterMethod - EVERY test: screenshot, quit browser\");\n    }\n    @AfterClass\n    public void afterClass() {\n        System.out.println(\"6. AfterClass - once per class: release resources\");\n    }\n    @AfterSuite\n    public void afterSuite() {\n        System.out.println(\"7. AfterSuite - once: flush report\");\n    }\n}",
   "framework": "Real framework: BaseTest holds @BeforeMethod (DriverFactory launch + login) and @AfterMethod (screenshot on failure + quit). Test classes extend BaseTest and contain only @Test methods. @BeforeClass creates page objects with the shared driver when tests in a class share state; fresh-browser-per-test (@BeforeMethod) is the safer default for independence and parallel runs.",
   "flow": [
    "Suite starts: @BeforeSuite loads config/report.",
    "Class starts: @BeforeClass prepares class data/page objects.",
    "For each test: @BeforeMethod fresh browser -> @Test -> @AfterMethod cleanup.",
    "Class ends: @AfterClass. Suite ends: @AfterSuite flushes report."
   ],
   "mistakes": [
    "Launching browser in @BeforeClass and sharing across tests — one failure/state leak breaks later tests; also unsafe in parallel.",
    "Cleanup only inside the test — skipped when assertion fails. Put cleanup in @AfterMethod.",
    "Depending on order of multiple @BeforeMethod methods — not guaranteed; design one clear setup or use dependsOnMethods for config where needed.",
    "Forgetting alwaysRun=true on teardown when groups/dependencies cause skips."
   ],
   "qa": {
    "basic": [
     [
      "@BeforeMethod vs @BeforeClass?",
      "BeforeMethod runs before every test (fresh start); BeforeClass runs once before the first test in the class."
     ],
     [
      "Does @AfterMethod run if test fails?",
      "Yes, normally — that is why screenshots and quit() belong there."
     ]
    ],
    "intermediate": [
     [
      "@BeforeTest vs @BeforeMethod?",
      "BeforeTest is scoped to the XML <test> tag; BeforeMethod is scoped to each @Test method."
     ],
     [
      "Where do you launch/quit the browser and why?",
      "Launch in @BeforeMethod for test independence, quit in @AfterMethod so cleanup always happens; driver via ThreadLocal for parallel safety."
     ]
    ],
    "advanced": [
     [
      "Multiple @BeforeMethod in parent and child class — order?",
      "Superclass configuration methods run before subclass ones for @Before*, reverse for @After*."
     ],
     [
      "Setup fails in @BeforeMethod — what happens to the test?",
      "Test is skipped, @AfterMethod still runs; report shows configuration failure, which listeners can capture distinctly."
     ]
    ]
   },
   "practice": [
    "Write a class with all annotations and two tests; predict then verify the print order.",
    "Move browser launch/quit into BaseTest lifecycle methods.",
    "Explain your framework flow using lifecycle terms in 60 seconds."
   ],
   "revision": [
    "Suite once, Class once, Method every test.",
    "BeforeMethod = fresh browser/login. AfterMethod = screenshot/quit.",
    "Cleanup in @After* so failure cannot skip it."
   ],
   "oneline": "TestNG lifecycle gives me fresh setup per test with @BeforeMethod and guaranteed cleanup with @AfterMethod, while suite/class hooks handle one-time config and reporting."
  },
  "testng::Parallel Execution": {
   "what": "Parallel execution runs multiple tests at the same time in different threads, cutting suite time from, say, 60 minutes to 15 with 4 threads.",
   "why": "Regression suites grow; running serially blocks releases and CI feedback. Parallel execution is the standard answer — but only if tests are independent and the WebDriver is thread-safe.",
   "how": [
    "Configure in testng.xml: parallel attribute + thread-count.",
    "parallel=\"methods\": test methods run concurrently (most common for Selenium).",
    "parallel=\"classes\": classes concurrent, methods inside a class serial.",
    "parallel=\"tests\": XML <test> blocks concurrent (e.g. one per browser).",
    "Each thread must own its WebDriver: ThreadLocal<WebDriver> in DriverFactory."
   ],
   "syntax": "<suite name=\"Regression\" parallel=\"methods\" thread-count=\"4\">\n  <test name=\"UI Tests\">\n    <classes>\n      <class name=\"tests.LoginTest\"/>\n      <class name=\"tests.SearchTest\"/>\n    </classes>\n  </test>\n</suite>",
   "code": "public class DriverFactory {\n    // One driver PER THREAD - the key to parallel safety\n    private static final ThreadLocal<WebDriver> driver = new ThreadLocal<>();\n\n    public static void initDriver(String browser) {\n        WebDriver d = browser.equalsIgnoreCase(\"firefox\")\n            ? new FirefoxDriver() : new ChromeDriver();\n        driver.set(d);\n    }\n    public static WebDriver getDriver() { return driver.get(); }\n    public static void quitDriver() {\n        if (driver.get() != null) { driver.get().quit(); driver.remove(); }\n    }\n}\n// BaseTest: @BeforeMethod initDriver(), @AfterMethod quitDriver()\n// Page objects always call DriverFactory.getDriver()",
   "framework": "Framework rules: no static shared WebDriver, no shared mutable test data, each test creates its own data or uses unique values, reports must be thread-safe (ExtentReports with synchronized/thread-local test nodes), screenshots named with test name + timestamp. DataProvider can also run parallel with parallel=true.",
   "flow": [
    "Suite XML sets parallel mode + thread-count.",
    "TestNG thread pool picks test methods and runs them concurrently.",
    "Each thread: @BeforeMethod creates its own driver (ThreadLocal) -> test -> @AfterMethod quits and removes.",
    "Results merge into one report; total time ~= longest thread chain."
   ],
   "mistakes": [
    "static WebDriver shared across threads — browsers overwrite each other, random failures.",
    "Tests depending on execution order or shared data (same user account edited by two tests).",
    "thread-count too high for the machine/Grid — CPU/memory thrash makes it slower.",
    "Non-thread-safe reporting/logging causing corrupted or missing results."
   ],
   "qa": {
    "basic": [
     [
      "What is parallel execution in TestNG?",
      "Running tests simultaneously in multiple threads, configured with parallel and thread-count in testng.xml."
     ],
     [
      "parallel modes?",
      "methods, classes, tests (and instances). Methods is most granular for Selenium suites."
     ]
    ],
    "intermediate": [
     [
      "How do you make WebDriver thread-safe?",
      "ThreadLocal<WebDriver> in DriverFactory: set in @BeforeMethod, get everywhere, quit + remove in @AfterMethod."
     ],
     [
      "thread-count meaning?",
      "Maximum threads in the pool running tests concurrently; tune to machine/Grid capacity."
     ]
    ],
    "advanced": [
     [
      "Parallel + DataProvider?",
      "@DataProvider(parallel = true) runs data rows concurrently; combined with parallel methods, watch total thread explosion."
     ],
     [
      "Tests pass serially, fail in parallel. Causes?",
      "Shared driver/data, order dependence, timing/load on app, report thread-safety. Isolate data, ThreadLocal driver, unique users."
     ]
    ]
   },
   "practice": [
    "Run a 4-test suite serially, then parallel=\"methods\" thread-count=\"4\"; compare time.",
    "Convert a static driver framework to ThreadLocal.",
    "Explain why shared static driver fails with a concrete scenario."
   ],
   "revision": [
    "parallel + thread-count in XML. Methods mode is standard.",
    "ThreadLocal<WebDriver> is non-negotiable.",
    "Independent tests + unique data = safe parallel."
   ],
   "oneline": "I run TestNG in parallel with parallel='methods' and a tuned thread-count, and I keep each thread's browser isolated with ThreadLocal<WebDriver>."
  },
  "testng::Listeners": {
   "what": "Listeners are TestNG callback interfaces that react to test events — start, pass, fail, skip — without changing test code. Main one: ITestListener.",
   "why": "You need screenshots on failure, logging, report updates and retry hooks for every test. Listeners centralize this cross-cutting logic instead of copy-pasting try/catch into hundreds of tests.",
   "how": [
    "Implement ITestListener: onTestStart, onTestSuccess, onTestFailure, onTestSkipped, onStart, onFinish.",
    "ITestResult gives test name, status, throwable, and access to the test instance (to fetch driver).",
    "Register via @Listeners annotation on class, or <listeners> in testng.xml (preferred: one place for whole suite), or ServiceLoader.",
    "Other listeners: ISuiteListener, IInvokedMethodListener, IAnnotationTransformer (retry), IReporter."
   ],
   "syntax": "public class TestListener implements ITestListener { onTestFailure(ITestResult result) {...} } · XML: <listeners><listener class-name=\"utils.TestListener\"/></listeners>",
   "code": "import org.testng.ITestListener;\nimport org.testng.ITestResult;\nimport org.openqa.selenium.OutputType;\nimport org.openqa.selenium.TakesScreenshot;\nimport org.openqa.selenium.WebDriver;\nimport java.io.File;\nimport java.nio.file.Files;\nimport java.nio.file.Paths;\n\npublic class TestListener implements ITestListener {\n\n    @Override\n    public void onTestStart(ITestResult result) {\n        System.out.println(\"STARTED: \" + result.getName());\n    }\n\n    @Override\n    public void onTestFailure(ITestResult result) {\n        System.out.println(\"FAILED: \" + result.getName());\n        System.out.println(\"Reason: \" + result.getThrowable());\n        // Screenshot using this thread's driver\n        WebDriver driver = DriverFactory.getDriver();\n        if (driver != null) {\n            File src = ((TakesScreenshot) driver)\n                    .getScreenshotAs(OutputType.FILE);\n            try {\n                Files.copy(src.toPath(), Paths.get(\n                    \"screenshots/\" + result.getName() + \".png\"));\n            } catch (Exception e) { e.printStackTrace(); }\n        }\n    }\n\n    @Override\n    public void onTestSuccess(ITestResult result) {\n        System.out.println(\"PASSED: \" + result.getName());\n    }\n\n    @Override\n    public void onTestSkipped(ITestResult result) {\n        System.out.println(\"SKIPPED: \" + result.getName());\n    }\n}\n// testng.xml:\n// <listeners><listener class-name=\"utils.TestListener\"/></listeners>",
   "framework": "Framework use: listener creates ExtentTest node on start, logs pass/fail, attaches failure screenshot, flushes on suite finish. Because listener code runs on the test's thread, ThreadLocal driver access is correct even in parallel runs. Keep listener logic defensive — an exception inside a listener can disturb reporting.",
   "flow": [
    "Suite starts -> onStart. Each test -> onTestStart.",
    "Test ends -> onTestSuccess / onTestFailure / onTestSkipped with ITestResult.",
    "Listener logs, screenshots (failure), updates report.",
    "Suite ends -> onFinish: flush report, summary."
   ],
   "mistakes": [
    "Registering listener in XML and annotation both — events fire twice, duplicate report entries.",
    "Casting test instance to get driver when driver is ThreadLocal — just use DriverFactory.getDriver().",
    "Heavy logic/exceptions inside listener masking the real test result.",
    "Forgetting thread-safety of report objects in parallel execution."
   ],
   "qa": {
    "basic": [
     [
      "What is a TestNG listener?",
      "A callback class (e.g. ITestListener) TestNG invokes on test events like start/pass/fail/skip."
     ],
     [
      "How to register a listener?",
      "@Listeners on the class or <listeners> in testng.xml; XML is preferred for suite-wide use."
     ]
    ],
    "intermediate": [
     [
      "How do you take screenshot on failure?",
      "In onTestFailure, get driver (ThreadLocal), cast to TakesScreenshot, save/attach with test name."
     ],
     [
      "ITestListener vs ISuiteListener?",
      "Test-level events vs suite-level onStart/onFinish for report init/flush."
     ]
    ],
    "advanced": [
     [
      "IAnnotationTransformer use?",
      "Modify annotations at runtime — standard way to attach RetryAnalyzer to every @Test without editing each test."
     ],
     [
      "Listener + parallel reporting issues?",
      "Shared ExtentReports needs synchronized creation and thread-local ExtentTest, else nodes mix between tests."
     ]
    ]
   },
   "practice": [
    "Implement ITestListener printing start/pass/fail/skip; register in XML.",
    "Add failure screenshot capture and verify file creation.",
    "Attach the screenshot path to your report/log output."
   ],
   "revision": [
    "ITestListener = onTestStart/Success/Failure/Skipped.",
    "Register once in testng.xml.",
    "Failure screenshot + report logging live in the listener."
   ],
   "oneline": "I use ITestListener registered in testng.xml to log results and capture failure screenshots centrally, keeping test methods clean."
  },
  "testng::Retry Mechanism": {
   "what": "Retry automatically re-runs a failed test a limited number of times. Implemented with IRetryAnalyzer: retry(ITestResult) returns true to run again.",
   "why": "UI tests can fail from transient issues: network blip, slow render, stale element. One controlled retry separates genuine failures from flakes — but retry must never hide real bugs.",
   "how": [
    "Create RetryAnalyzer implements IRetryAnalyzer with a counter and max retry (e.g. 2).",
    "Attach per test: @Test(retryAnalyzer = RetryAnalyzer.class).",
    "Better: IAnnotationTransformer listener attaches it to ALL tests automatically.",
    "TestNG marks retried attempts as skipped/retried in reports; final status is from the last attempt."
   ],
   "syntax": "@Test(retryAnalyzer = RetryAnalyzer.class) · class RetryAnalyzer implements IRetryAnalyzer { public boolean retry(ITestResult result) {...} }",
   "code": "import org.testng.IRetryAnalyzer;\nimport org.testng.ITestResult;\n\npublic class RetryAnalyzer implements IRetryAnalyzer {\n    private int count = 0;\n    private static final int MAX_RETRY = 2; // total attempts = 3\n\n    @Override\n    public boolean retry(ITestResult result) {\n        if (count < MAX_RETRY) {\n            count++;\n            System.out.println(\"Retrying \" + result.getName()\n                + \" attempt \" + (count + 1));\n            return true;  // run again\n        }\n        return false;     // final failure\n    }\n}\n\n// Apply to every test automatically via annotation transformer:\nimport org.testng.IAnnotationTransformer;\nimport org.testng.annotations.ITestAnnotation;\nimport java.lang.reflect.Constructor;\nimport java.lang.reflect.Method;\n\npublic class RetryTransformer implements IAnnotationTransformer {\n    @Override\n    public void transform(ITestAnnotation annotation, Class testClass,\n                          Constructor testConstructor, Method testMethod) {\n        annotation.setRetryAnalyzer(RetryAnalyzer.class);\n    }\n}\n// Register RetryTransformer as a listener in testng.xml",
   "framework": "Framework policy: max 1–2 retries, only for UI/flaky-prone suites, retry count from config. Track flaky tests (pass on retry) in the report and fix root causes — waits, locators, data. Never retry assertion failures blindly in API/unit tests where failure means bug.",
   "flow": [
    "Test fails -> TestNG asks retryAnalyzer.retry(result).",
    "true and count < max -> test re-runs (fresh @BeforeMethod/@AfterMethod each attempt).",
    "Pass on retry -> final status PASS, earlier attempt marked retried.",
    "Fail all attempts -> final FAIL with last exception."
   ],
   "mistakes": [
    "Retrying forever / high max — suite time explodes, real bugs masked.",
    "RetryAnalyzer instance state shared across tests: TestNG creates analyzer per test method normally, but verify counter behaviour with DataProvider rows.",
    "Retrying without fresh setup — leftover browser/data state repeats the failure.",
    "Hiding flakiness instead of fixing waits/locators; flaky-pass rate must be monitored."
   ],
   "qa": {
    "basic": [
     [
      "How to retry a failed test in TestNG?",
      "Implement IRetryAnalyzer, return true from retry() up to a max count, attach via @Test(retryAnalyzer=...) or annotation transformer."
     ],
     [
      "How many retries?",
      "Typically 1–2. More hides bugs and slows the suite."
     ]
    ],
    "intermediate": [
     [
      "Apply retry to all tests without editing each?",
      "IAnnotationTransformer listener sets retryAnalyzer on every @Test annotation at runtime."
     ],
     [
      "Status of retried attempts in report?",
      "Earlier failed attempts show as skipped/retried; final result decides pass/fail."
     ]
    ],
    "advanced": [
     [
      "Retry only for specific exceptions?",
      "Inspect result.getThrowable() in retry() — retry on Timeout/StaleElement, not on AssertionError."
     ],
     [
      "Retry + parallel + DataProvider pitfalls?",
      "Ensure analyzer counter is per-invocation and data rows are independent; otherwise retries leak across rows."
     ]
    ]
   },
   "practice": [
    "Write RetryAnalyzer with max 2 and a deliberately flaky test (fail first, pass second).",
    "Attach retry to all tests via IAnnotationTransformer + XML listener.",
    "Add exception filtering: retry only on WebDriverException."
   ],
   "revision": [
    "IRetryAnalyzer.retry() returns true to re-run.",
    "Transformer listener applies it suite-wide.",
    "Retry flakes, never hide bugs; track flaky-pass rate."
   ],
   "oneline": "I implement IRetryAnalyzer with a small max retry, applied to all tests via an annotation transformer, and I track tests that pass only on retry as flakes to fix."
  },
  "testng::Parameters & DataProvider": {
   "what": "DataProvider supplies multiple data sets to one test method: the test runs once per row. @Parameters passes single values from testng.xml. Together they enable data-driven testing.",
   "why": "Login, search, form validation etc. must be verified with many inputs (valid, invalid, boundary). Copy-pasting the test per data set is unmaintainable; data-driven design separates data from logic.",
   "how": [
    "@DataProvider(name=\"loginData\") returns Object[][] — each inner array is one invocation, values map to test parameters in order.",
    "Test declares @Test(dataProvider=\"loginData\").",
    "Data can come from Excel/CSV/JSON via utility readers, or be hard-coded for small sets.",
    "@Parameters({\"browser\",\"env\"}) reads <parameter> values from XML — good for environment config, not bulk data.",
    "parallel=true on DataProvider runs rows concurrently."
   ],
   "syntax": "@DataProvider(name=\"x\") public Object[][] data() { return new Object[][]{{...},{...}}; } · @Test(dataProvider=\"x\") · @Parameters({\"browser\"}) with XML <parameter name=\"browser\" value=\"chrome\"/>",
   "code": "import org.testng.annotations.DataProvider;\nimport org.testng.annotations.Parameters;\nimport org.testng.annotations.Test;\nimport static org.testng.Assert.assertTrue;\n\npublic class DataDrivenExample {\n\n    @DataProvider(name = \"loginData\")\n    public Object[][] loginData() {\n        return new Object[][] {\n            // username, password, expectedResult\n            {\"validUser\",   \"validPass\",   true},\n            {\"validUser\",   \"wrongPass\",   false},\n            {\"\",            \"validPass\",   false},\n            {\"lockedUser\",  \"validPass\",   false},\n        };\n    }\n\n    @Test(dataProvider = \"loginData\")\n    public void loginTest(String user, String pass, boolean shouldPass) {\n        boolean actual = login(user, pass); // page-object call in real framework\n        assertTrue(actual == shouldPass,\n            \"Login result mismatch for user: \" + user);\n    }\n\n    @Parameters({\"browser\", \"environment\"})\n    @Test\n    public void configTest(String browser, String env) {\n        System.out.println(\"Running on \" + browser + \" / \" + env);\n    }\n\n    private boolean login(String u, String p) {\n        return u.equals(\"validUser\") && p.equals(\"validPass\");\n    }\n}\n// testng.xml:\n// <parameter name=\"browser\" value=\"chrome\"/>\n// <parameter name=\"environment\" value=\"qa\"/>",
   "framework": "Framework pattern: Excel/CSV reader utility -> DataProvider returns Object[][] -> test method contains only flow + assertions. In the CER/AuditLog style framework, CSV rows drive valid/invalid configuration data the same way. Keep data files in src/test/resources, one sheet/file per module, with clear column headers.",
   "flow": [
    "TestNG calls the DataProvider method first.",
    "For each row: @BeforeMethod -> test with row values -> @AfterMethod.",
    "Each row is reported as a separate invocation (loginTest with parameters shown).",
    "One row failing does not stop other rows."
   ],
   "mistakes": [
    "Parameter count/type mismatch between Object[][] row and test method — TestNG exception before run.",
    "Huge hard-coded Object[][] in test class — move data to Excel/CSV/JSON.",
    "Shared mutable data across parallel rows causing interference.",
    "Using @Parameters for bulk data instead of DataProvider."
   ],
   "qa": {
    "basic": [
     [
      "What is DataProvider?",
      "A TestNG feature returning Object[][]; the test runs once per row with values as parameters."
     ],
     [
      "@Parameters vs DataProvider?",
      "Parameters = single XML values (config); DataProvider = multiple data sets for data-driven tests."
     ]
    ],
    "intermediate": [
     [
      "DataProvider return types?",
      "Object[][] or Iterator<Object[]>; values must match test parameter types/order."
     ],
     [
      "How do you read Excel data?",
      "Apache POI utility reads sheet into Object[][]; DataProvider returns it. CSV via OpenCSV/BufferedReader similarly."
     ]
    ],
    "advanced": [
     [
      "Parallel data rows?",
      "@DataProvider(parallel=true) plus suite thread settings; ensure ThreadLocal driver and independent data per row."
     ],
     [
      "Filter rows (run only smoke data)?",
      "Add a run-flag column in Excel; reader skips rows where flag != Y."
     ]
    ]
   },
   "practice": [
    "Create login DataProvider with 4 valid/invalid rows and assertions.",
    "Read the same data from a CSV file instead of hard-coding.",
    "Pass browser/env via @Parameters from XML."
   ],
   "revision": [
    "Object[][] rows = invocations. Logic in test, data outside.",
    "Parameters for config, DataProvider for data sets.",
    "Excel/CSV/JSON readers feed the provider in frameworks."
   ],
   "oneline": "I use DataProvider with Object[][] from Excel/CSV for data-driven tests and @Parameters for XML config values like browser and environment."
  },
  "testng::Grouping": {
   "what": "Grouping tags tests into categories — smoke, sanity, regression, module names — so you run exactly the subset you need from testng.xml.",
   "why": "You do not run the full 500-test regression on every commit. Smoke runs in minutes for build verification; regression runs nightly; grouping makes that selection declarative, no code changes.",
   "how": [
    "Tag: @Test(groups = {\"smoke\", \"login\"}) — a test can belong to many groups.",
    "Select in XML: <groups><run><include name=\"smoke\"/></run></groups>.",
    "Exclude: <exclude name=\"slow\"/>; combine include + exclude.",
    "Meta-groups: define group-of-groups in XML. Regular expressions allowed in include name.",
    "@BeforeGroups/@AfterGroups run setup/teardown for a group."
   ],
   "syntax": "@Test(groups={\"smoke\",\"regression\"}) · XML <groups><run><include name=\"smoke\"/><exclude name=\"slow\"/></run></groups>",
   "code": "import org.testng.annotations.Test;\n\npublic class GroupingExample {\n\n    @Test(groups = {\"smoke\", \"login\", \"regression\"})\n    public void validLogin() {\n        System.out.println(\"Valid login - runs in smoke and regression\");\n    }\n\n    @Test(groups = {\"regression\", \"login\"})\n    public void invalidLogin() {\n        System.out.println(\"Invalid login - regression only\");\n    }\n\n    @Test(groups = {\"regression\", \"search\", \"slow\"})\n    public void advancedSearch() {\n        System.out.println(\"Advanced search - excluded from quick runs\");\n    }\n}\n// testng-smoke.xml:\n// <suite name=\"Smoke\"><test name=\"Smoke Tests\">\n//   <groups><run><include name=\"smoke\"/></run></groups>\n//   <classes><class name=\"tests.GroupingExample\"/></classes>\n// </test></suite>\n//\n// testng-regression.xml: include regression, exclude slow",
   "framework": "CI design: separate suite XMLs per stage — smoke on every commit/PR, sanity on QA deploy, full regression nightly. Maven Surefire profiles or Jenkins parameters choose the suite file. Group naming convention is documented (smoke/sanity/regression + module) so new tests are tagged consistently.",
   "flow": [
    "Developer tags each @Test with groups.",
    "Suite XML includes/excludes groups for that run type.",
    "TestNG runs only matching tests; others are not executed (not failed/skipped in count).",
    "CI picks suite file per pipeline stage."
   ],
   "mistakes": [
    "Inconsistent group names (Smoke vs smoke vs SMOKE) — tests silently not run. Use constants/convention.",
    "Forgetting that configuration methods may be skipped for group runs — use alwaysRun=true on setup/teardown.",
    "Tagging everything smoke — smoke suite becomes slow and useless.",
    "dependsOnGroups pointing to excluded group — dependent tests get skipped."
   ],
   "qa": {
    "basic": [
     [
      "What is grouping in TestNG?",
      "Tagging tests with group names and including/excluding groups in XML to run subsets like smoke or regression."
     ],
     [
      "Can a test be in multiple groups?",
      "Yes, groups = {\"smoke\",\"login\",\"regression\"}."
     ]
    ],
    "intermediate": [
     [
      "Run only smoke tests — how?",
      "XML <groups><run><include name=\"smoke\"/></run></groups> in the suite file used by CI for that stage."
     ],
     [
      "Grouping vs priority?",
      "Grouping selects WHICH tests run; priority orders tests that run. Different purposes."
     ]
    ],
    "advanced": [
     [
      "Meta-groups?",
      "Define a group containing other groups in XML, e.g. 'all-critical' = smoke + payment, then include the meta-group."
     ],
     [
      "@BeforeGroups use case?",
      "Group-level setup, e.g. create payment test data once before payment group, clean in @AfterGroups."
     ]
    ]
   },
   "practice": [
    "Tag 6 tests across smoke/regression/slow; create smoke and regression XMLs; verify counts.",
    "Exclude slow tests from regression run.",
    "Add @BeforeGroups setup for one group."
   ],
   "revision": [
    "Tag in @Test, select in XML include/exclude.",
    "Smoke per commit, regression nightly via CI suite files.",
    "Consistent lowercase group names; alwaysRun on setup."
   ],
   "oneline": "I tag tests with groups like smoke and regression and select them through suite XMLs, so CI runs smoke on every commit and full regression nightly."
  },
  "java::Java platform: JDK, JRE & JVM": {
{
        "what": "Java is a high-level, class-based programming language. We write source code in a .java file, compile it into bytecode stored in a .class file, and run that bytecode on the Java Virtual Machine (JVM). JDK, JRE and JVM are related, but they are not the same thing.",
        "why": "As an SDET, you use Java to write Selenium tests, TestNG tests, API automation, reusable framework utilities and database checks. Understanding the JDK, JRE and JVM helps you set up Eclipse and Maven, understand compilation, and troubleshoot Java version problems on your laptop or in CI.",
        "how": [
            "1. Write Java source code in a file such as HelloSdet.java.",
            "2. The JDK provides the Java compiler javac. It checks the source code and creates bytecode in HelloSdet.class.",
            "3. Bytecode is designed to be portable; it is not Windows-, macOS- or Linux-specific machine code.",
            "4. The JVM on the target machine loads the class, verifies bytecode and executes it.",
            "5. The JVM may use a Just-In-Time (JIT) compiler to turn frequently executed bytecode into native machine instructions.",
            "6. The JVM also manages runtime memory, including objects and garbage collection.",
            "7. The JRE is the conceptual runtime package: JVM plus the libraries needed to run Java applications. Modern Java distributions commonly provide runtime components as part of the JDK, so a separate JRE download is not always offered."
        ],
        "syntax": "JDK = development tools + runtime components. JRE = JVM + runtime libraries (runtime concept). JVM = loads, verifies and executes bytecode. Compile: javac HelloSdet.java. Run: java HelloSdet. Check runtime: java -version. Check compiler: javac -version. JAVA_HOME should point to the JDK installation used by your tools.",
        "code": "// Save this file as HelloSdet.java\npublic class HelloSdet {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, SDET Academy!\");\n    }\n}\n\n// Compile from the folder containing the file:\n// javac HelloSdet.java\n// This creates HelloSdet.class (bytecode).\n\n// Run the compiled class:\n// java HelloSdet\n// Expected output:\n// Hello, SDET Academy!\n\n// Check installed Java tools:\n// java -version\n// javac -version",
        "framework": "In a Selenium + TestNG + Maven project, the JDK is used to compile your test classes and framework code. Maven reads the project's configured Java version and invokes the compiler. The JVM then runs TestNG, your Java code and the Selenium client library. In CI, the pipeline must use a compatible JDK; otherwise a project that builds locally may fail because of a Java version mismatch.",
        "flow": [
            "Developer writes LoginTest.java in Eclipse.",
            "JDK compiler (directly or through Maven) compiles .java files into .class bytecode.",
            "Maven resolves dependencies such as Selenium and TestNG and packages or prepares the test project.",
            "The JVM starts the TestNG test runner and loads the required classes.",
            "Test code calls Selenium APIs; the browser driver controls the browser.",
            "The JVM manages execution and memory while TestNG produces test results and reports."
        ],
        "mistakes": [
            "Confusing JDK, JRE and JVM. Remember: JDK is for development, JVM executes bytecode, and JRE describes the runtime environment.",
            "Installing only runtime components and then wondering why javac is unavailable.",
            "Setting JAVA_HOME to a JRE folder or to an unexpected/old JDK.",
            "Checking java -version but not javac -version. They can resolve to different installations if PATH is misconfigured.",
            "Assuming Java bytecode runs directly on the operating system. A compatible JVM is needed.",
            "Using a different Java version in Eclipse, Maven and CI without checking project compatibility."
        ],
        "qa": {
            "basic": [
                [
                    "What is Java?",
                    "Java is a high-level, class-based programming language. Its source code is compiled into bytecode that runs on a JVM."
                ],
                [
                    "What is JVM?",
                    "JVM stands for Java Virtual Machine. It loads, verifies and executes Java bytecode and manages runtime memory."
                ],
                [
                    "What is bytecode?",
                    "Bytecode is the intermediate instruction set produced by the Java compiler and stored in .class files."
                ],
                [
                    "What is javac?",
                    "javac is the Java compiler supplied by the JDK. It converts .java source files into .class bytecode files."
                ]
            ],
            "intermediate": [
                [
                    "Differentiate JDK, JRE and JVM.",
                    "JDK provides development tools and runtime components; JRE is the runtime environment concept containing the JVM and libraries; JVM executes bytecode."
                ],
                [
                    "Why is Java called platform independent?",
                    "The compiler produces bytecode rather than operating-system-specific machine code. A compatible JVM on each operating system can execute that bytecode."
                ],
                [
                    "What is the difference between java and javac commands?",
                    "javac compiles source code; java launches the JVM to run a compiled class or application."
                ],
                [
                    "Does the JVM compile Java source code?",
                    "No. javac compiles source code into bytecode. The JVM loads and executes bytecode; its JIT compiler may compile frequently used bytecode into native instructions at runtime."
                ]
            ],
            "advanced": [
                [
                    "Explain what happens when a Java program runs.",
                    "The JVM starts, loads required classes, verifies bytecode and executes methods. It may use JIT compilation for frequently executed code and manages runtime memory and garbage collection."
                ],
                [
                    "What is JIT compilation?",
                    "Just-In-Time compilation is a JVM optimisation that compiles frequently executed bytecode into native machine instructions while the application runs."
                ],
                [
                    "How would you troubleshoot a Java version mismatch in a Maven CI pipeline?",
                    "Check java -version and javac -version, inspect JAVA_HOME and PATH, check Maven compiler configuration or toolchains, verify the CI agent JDK and align the versions with the project's requirements."
                ],
                [
                    "Can the same .class file run on different operating systems?",
                    "Generally yes, when each operating system has a compatible JVM for the bytecode version and required dependencies."
                ]
            ]
        },
        "practice": [
            "Run java -version and javac -version in your terminal. Write down both versions.",
            "Create HelloSdet.java, compile it with javac and run it with java.",
            "Locate the generated .class file and identify it as bytecode, not Java source.",
            "Explain the flow: .java → javac → .class bytecode → JVM → output.",
            "In your Selenium Maven project, identify which JDK Eclipse and Maven are using."
        ],
        "revision": [
            "JDK: development kit; includes tools such as javac.",
            "JRE: runtime environment concept; JVM plus runtime libraries.",
            "JVM: loads, verifies and executes bytecode.",
            ".java is source code; .class contains bytecode.",
            "javac compiles; java runs.",
            "Java portability comes from bytecode and a compatible JVM.",
            "Check both java -version and javac -version when troubleshooting."
        ],
        "oneline": "The JDK provides development tools, javac compiles Java source into platform-independent bytecode, and the JVM loads and executes that bytecode on the target platform."
    },
  "java::Data types, variables and operators": {
    "what": "A data type tells Java what kind of value a variable can store. A variable is a named place that holds a value. An operator performs an action such as adding, comparing or combining conditions.",
    "why": "Java is strongly typed. Correct types make code clearer and prevent invalid operations. Variables store test data and actual results; operators calculate totals and validate expected behaviour.",
    "how": [
      "Declare with type name = value; for example int age = 25;",
      "Primitive types store simple values: byte, short, int, long, float, double, char and boolean.",
      "Reference types include String, arrays and class objects.",
      "Local variables are inside methods/blocks; instance variables belong to objects; static variables belong to the class.",
      "Arithmetic operators calculate; relational operators compare; logical operators combine conditions; assignment operators update values; ternary chooses between two expressions.",
      "Widening conversions such as int to long are automatic. Narrowing such as double to int needs a cast and can lose information."
    ],
    "syntax": "int age = 25; String name = \"Kumar\"; boolean active = true;  Arithmetic: + - * / %  Relational: == != > < >= <=  Logical: && || !  Assignment: = += -=  Unary: ++ --  Ternary: condition ? value1 : value2. Note: 5 / 2 is 2 (integer division).",
    "code": "public class DataTypesDemo {\n    public static void main(String[] args) {\n        int quantity = 3;\n        double price = 249.50;\n        String product = \"Notebook\";\n        boolean available = true;\n        double total = quantity * price;\n        boolean canBuy = available && quantity > 0;\n        String status = canBuy ? \"Available\" : \"Unavailable\";\n        System.out.println(product + \": \" + total);\n        System.out.println(status);\n    }\n}",
    "framework": "In Selenium, String expectedTitle stores the expected page title, String actualTitle = driver.getTitle() stores the real title, and Assert.assertEquals(actualTitle, expectedTitle) validates it. A boolean can hold the result of equals(); int can store a retry count. Use descriptive names and equals() for String content.",
    "flow": [
      "Choose a suitable data type.",
      "Declare and initialize a variable.",
      "Read input or actual UI values into variables.",
      "Use operators to calculate or compare.",
      "Assert the expected result and report a useful failure message."
    ],
    "mistakes": [
      "Using == instead of equals() for String content.",
      "Reading a local variable before initializing it.",
      "Assuming boolean has a fixed 1-bit storage size; Java does not specify a fixed size.",
      "Forgetting integer division truncates the fractional part.",
      "Narrowing a number without considering data loss."
    ],
    "qa": {
      "basic": [
        [
          "What is a data type?",
          "It defines what kind of value a variable can store."
        ],
        [
          "Name the eight primitive types.",
          "byte, short, int, long, float, double, char and boolean."
        ],
        [
          "What is a variable?",
          "A named storage location for a value."
        ],
        [
          "What is an operator?",
          "A symbol that performs an operation on values."
        ]
      ],
      "intermediate": [
        [
          "Primitive vs reference types?",
          "Primitive types hold simple values; reference variables refer to objects such as String, arrays and class instances."
        ],
        [
          "Local vs instance vs static variables?",
          "Local belongs to a block; instance belongs to an object; static belongs to the class."
        ],
        [
          "== vs equals() for String?",
          "== compares references; equals() compares String content."
        ],
        [
          "What is type casting?",
          "Converting one type to another; narrowing may lose information."
        ]
      ],
      "advanced": [
        [
          "What is 5 / 2?",
          "2, because integer division discards the fractional part."
        ],
        [
          "Do local variables get default values?",
          "No. Local variables must be initialized before they are read; fields do get default values."
        ],
        [
          "How do you compare page titles?",
          "Use Assert.assertEquals(driver.getTitle(), expectedTitle) or compare with String.equals()."
        ]
      ]
    },
    "practice": [
      "Create productName, price, quantity and available variables.",
      "Calculate total price and a discounted price.",
      "Write a boolean condition using &&.",
      "Compare two strings with equals().",
      "Explain why 5 / 2 differs from 5.0 / 2."
    ],
    "revision": [
      "8 primitive types; String is a reference type.",
      "Variable syntax: type name = value;",
      "Local, instance and static variables have different scopes.",
      "Operators perform arithmetic, comparison, logic and assignment.",
      "Use equals() for String content; integer division truncates."
    ],
    "oneline": "Data types define what kind of value can be stored, variables name those values, and operators perform actions on them."
  }
 },
 "coding": [
  {
   "title": "Duplicate characters in a string",
   "prompt": "Print duplicate characters in \"automation\" (expected: a, t, o). Use a HashMap or frequency array.",
   "hint": "Count frequency of each char, then print chars with count > 1.",
   "solution": "import java.util.*;\npublic class Duplicates {\n    public static void main(String[] args) {\n        String s = \"automation\";\n        Map<Character,Integer> freq = new LinkedHashMap<>();\n        for (char c : s.toCharArray())\n            freq.put(c, freq.getOrDefault(c, 0) + 1);\n        for (Map.Entry<Character,Integer> e : freq.entrySet())\n            if (e.getValue() > 1) System.out.println(e.getKey());\n    }\n}"
  },
  {
   "title": "Check anagram",
   "prompt": "Check whether \"listen\" and \"silent\" are anagrams.",
   "hint": "Sort both char arrays, or compare frequency maps.",
   "solution": "import java.util.Arrays;\npublic class Anagram {\n    static boolean isAnagram(String a, String b) {\n        if (a.length() != b.length()) return false;\n        char[] x = a.toCharArray(), y = b.toCharArray();\n        Arrays.sort(x); Arrays.sort(y);\n        return Arrays.equals(x, y);\n    }\n}"
  },
  {
   "title": "Second largest number",
   "prompt": "Find the second largest value in {10, 5, 20, 8, 20} without sorting.",
   "hint": "Track largest and second largest in one pass; handle duplicates.",
   "solution": "public class SecondLargest {\n    public static void main(String[] args) {\n        int[] a = {10, 5, 20, 8, 20};\n        int max = Integer.MIN_VALUE, second = Integer.MIN_VALUE;\n        for (int n : a) {\n            if (n > max) { second = max; max = n; }\n            else if (n > second && n != max) second = n;\n        }\n        System.out.println(second); // 10\n    }\n}"
  },
  {
   "title": "Reverse each word",
   "prompt": "Reverse each word in \"selenium testng java\" keeping word order.",
   "hint": "Split by space, reverse each token with StringBuilder.",
   "solution": "public class ReverseWords {\n    public static void main(String[] args) {\n        String s = \"selenium testng java\";\n        StringBuilder out = new StringBuilder();\n        for (String w : s.split(\" \"))\n            out.append(new StringBuilder(w).reverse()).append(\" \");\n        System.out.println(out.toString().trim());\n    }\n}"
  },
  {
   "title": "Missing number 1..n",
   "prompt": "Find the missing number in {1,2,4,5,6}.",
   "hint": "Expected sum n(n+1)/2 minus actual sum.",
   "solution": "public class MissingNumber {\n    public static void main(String[] args) {\n        int[] a = {1, 2, 4, 5, 6};\n        int n = a.length + 1;\n        int expected = n * (n + 1) / 2, actual = 0;\n        for (int x : a) actual += x;\n        System.out.println(expected - actual); // 3\n    }\n}"
  }
 ],
 "qa": [
  [
   "How do you handle dynamic elements?",
   "Anchor locators on stable text/attributes with contains() and XPath axes, wait explicitly for visibility/clickability, and re-locate on StaleElementReferenceException."
  ],
  [
   "Implicit vs explicit wait?",
   "Implicit is a global findElement poll; explicit waits for a specific condition via WebDriverWait + ExpectedConditions. Use explicit, never mix both, never Thread.sleep."
  ],
  [
   "What is Page Object Model?",
   "One class per page holding locators and actions; tests call business methods like loginPage.login(user, pass). Locators change in one place only."
  ],
  [
   "How do you run tests in parallel safely?",
   "parallel='methods' + thread-count in XML, ThreadLocal<WebDriver> in DriverFactory, independent tests and unique data."
  ],
  [
   "Hard vs soft assertions?",
   "Hard Assert stops the test at first failure. SoftAssert records failures and continues; must call assertAll() at the end."
  ],
  [
   "How do you take a screenshot on failure?",
   "ITestListener.onTestFailure: cast driver to TakesScreenshot, save/attach file named by test name."
  ],
  [
   "DataProvider vs Parameters?",
   "DataProvider feeds multiple data rows (Object[][]) for data-driven tests; @Parameters passes single XML config values like browser/env."
  ],
  [
   "ElementClickInterceptedException — fix?",
   "Find the intercepting element (loader/popup/sticky header), wait for invisibility or close it, scroll into view, wait elementToBeClickable; JS click only as last resort."
  ],
  [
   "How do you validate API + UI + DB together?",
   "Create/verify data via API, check UI reflects it, then assert DB row via JDBC/SQL — each layer verified against the others."
  ],
  [
   "Explain your framework in 1 minute.",
   "TestNG XML drives execution; BaseTest lifecycle launches ThreadLocal driver; page objects hold locators/actions; DataProvider feeds Excel/CSV data; listeners handle screenshots/reporting; retry analyzer covers flakes; Maven + CI run smoke/regression suites."
  ]
 ],
 "quiz": [
  {
   "q": "Which annotation runs before EVERY test method?",
   "o": [
    "@BeforeClass",
    "@BeforeMethod",
    "@BeforeSuite",
    "@BeforeTest"
   ],
   "a": 1,
   "e": "@BeforeMethod runs before each @Test — fresh browser/login per test."
  },
  {
   "q": "Best way to make WebDriver parallel-safe?",
   "o": [
    "static WebDriver",
    "Synchronized driver",
    "ThreadLocal<WebDriver>",
    "One driver for all tests"
   ],
   "a": 2,
   "e": "ThreadLocal gives each thread its own driver instance."
  },
  {
   "q": "Select class works on which element?",
   "o": [
    "Any HTML element",
    "A native HTML select element",
    "A div with role=button",
    "An input of type text"
   ],
   "a": 1,
   "e": "Selenium Select supports native HTML select elements. Custom dropdowns must be handled with ordinary WebElement interactions."
  }
 ],
 "daily": [
  "Learn one focused concept and write a short note.",
  "Practise one Java coding problem.",
  "Build or improve one Selenium automation scenario.",
  "Review TestNG, framework or API interview questions.",
  "Revise mistakes and explain one concept aloud."
 ],
 "amazon": {
  "overview": "Build a maintainable e-commerce UI automation project using Java, Selenium WebDriver, TestNG and Maven. Use an approved demo application or test environment.",
  "structure": "src/main/java: driver, config, pages and utilities. src/test/java: tests, listeners and data providers. src/test/resources: properties, test data and TestNG XML. Add Maven dependencies and a CI workflow.",
  "scenarios": [
   "Search for a product and validate the results heading.",
   "Validate that search results contain the requested keyword.",
   "Open a product and verify its title and price.",
   "Validate product details and available options.",
   "Add an item to the cart in an approved test environment.",
   "Verify cart item details and quantity.",
   "Validate empty search and no-result behaviour.",
   "Run selected scenarios with multiple DataProvider inputs.",
   "Capture screenshots and logs when a test fails.",
   "Run a smoke suite through TestNG XML and Maven."
  ],
  "deliverables": [
   "Page Object Model with reusable page classes.",
   "DriverFactory and browser configuration.",
   "Explicit waits and reusable UI utilities.",
   "TestNG tests, groups and DataProviders.",
   "Failure screenshots, logs and test reports.",
   "README with setup and execution instructions."
  ]
 },
 "mock": [
  {
   "topic": "Java",
   "q": "Explain the four pillars of OOP and give an automation framework example for each.",
   "points": [
    "Encapsulation: page classes hide locators and expose actions.",
    "Abstraction: interfaces define common browser or service operations.",
    "Inheritance: shared setup can be placed in a base test class when appropriate.",
    "Polymorphism: overridden methods or interface implementations provide different behaviour."
   ]
  },
  {
   "topic": "Selenium",
   "q": "How do you handle a StaleElementReferenceException?",
   "points": [
    "Explain that the DOM element reference is no longer attached to the current DOM.",
    "Re-locate the element after the DOM update.",
    "Use an explicit wait for the required state.",
    "Avoid caching dynamic WebElement references."
   ]
  },
  {
   "topic": "TestNG",
   "q": "How do you run TestNG tests in parallel safely?",
   "points": [
    "Configure parallel mode and thread-count in TestNG XML.",
    "Use ThreadLocal WebDriver so each thread has its own driver.",
    "Keep test data independent and avoid shared mutable state.",
    "Quit each thread's driver in teardown."
   ]
  }
 ]
};
