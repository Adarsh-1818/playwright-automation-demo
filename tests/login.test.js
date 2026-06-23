const { chromium } = require("playwright");
const LoginPage = require("../pages/LoginPage");
const testData = require("../utils/testData");

(async () => {

    const browser = await chromium.launch({ headless: false });
    const page = await browser.newPage();

    const loginPage = new LoginPage(page);

    for (let test of testData) {

        console.log("\nRunning:", test.name);

        await loginPage.open();

        await loginPage.login(test.username, test.password);

        const message = await loginPage.getMessage();

        console.log("MESSAGE:", message.trim());

        if (
            test.expected === "success" &&
            message.includes("secure area")
        ) {
            console.log("✅ PASS");
        }

        else if (
            test.expected === "fail" &&
            message.includes("invalid")
        ) {
            console.log("✅ PASS (expected fail)");
        }

        else {
            console.log("❌ FAIL");
        }

        await page.waitForTimeout(2000);
    }

    await browser.close();
})();