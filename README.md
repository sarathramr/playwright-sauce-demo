🚀 Playwright SauceDemo Automation Framework

This project is a UI automation testing framework built using Playwright with JavaScript (Node.js) following Page Object Model (POM) + enterprise-level automation standards.

🏗️ Tech Stack
Playwright
JavaScript (Node.js)
Page Object Model (POM)
Git & GitHub
HTML Report / Allure (optional)
📁 Project Structure
src/
├── core/
├── pages/
├── components/
├── tests/
├── utils/
├── services/
├── test-data/
🌐 Application Under Test

👉 https://www.saucedemo.com

🧪 Test Scenarios Covered
Login functionality
Product validation
Add to cart functionality
Checkout flow
Logout functionality
🚀 How to Run Tests
1. Install dependencies
npm install
2. Install Playwright browsers
npx playwright install
3. Run all tests
npx playwright test
4. Run tests in UI mode
npx playwright test --ui
5. Run tests by tag (@smoke)
npx playwright test --grep @smoke
📊 Reports
View HTML Report
npx playwright show-report
🔁 Execution Features
Parallel test execution enabled
Cross-browser testing (Chromium, Firefox, WebKit)
Retry mechanism for flaky tests
Tag-based execution support
📌 Key Features of Framework
Page Object Model (POM) design pattern
Reusable utility functions
Clean folder structure (enterprise style)
Environment-ready setup
Scalable architecture for CI/CD pipelines
👨‍💻 Author

Sarath Ram Ramaswamy

🎯 Purpose of This Project

This framework is designed for:

UI automation practice
Real-world POM implementation
Interview preparation
Scalable test automation architecture learning
