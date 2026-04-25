const { Builder, By, until } = require('selenium-webdriver');
const assert = require('assert');

describe('Login SauceDemo Test (Edge)', function () {
    this.timeout(30000); 

    let driver;


     before(async function () {
    this.timeout(60000);

    driver = await new Builder()
        .forBrowser('MicrosoftEdge')
        .build();

    await driver.manage().setTimeouts({
        implicit: 5000,
        pageLoad: 10000,
        script: 10000
    });
});

    
    beforeEach(async function () {
        await driver.get('https://www.saucedemo.com/');
    });

    
    after(async function () {
        await driver.quit();
    });

    // Test 1: login sukses
    it('Login berhasil', async function () {
        await driver.findElement(By.id('user-name')).sendKeys('standard_user');
        await driver.findElement(By.id('password')).sendKeys('secret_sauce');
        await driver.findElement(By.id('login-button')).click();

        await driver.wait(until.urlContains('inventory'), 5000);

        let url = await driver.getCurrentUrl();
        assert.ok(url.includes('inventory'));
    });

    // Test 2: password salah
    it('Login gagal - password salah', async function () {
        await driver.findElement(By.id('user-name')).sendKeys('standard_user');
        await driver.findElement(By.id('password')).sendKeys('salah');
        await driver.findElement(By.id('login-button')).click();

        let errorEl = await driver.wait(
            until.elementLocated(By.css('[data-test="error"]')),
            5000
        );

        let error = await errorEl.getText();
        assert.ok(error.includes('Username and password'));
    });

    // Test 3: tanpa input
    it('Login gagal - tanpa input', async function () {
        await driver.findElement(By.id('login-button')).click();

        let errorEl = await driver.wait(
            until.elementLocated(By.css('[data-test="error"]')),
            5000
        );

        let error = await errorEl.getText();
        assert.ok(error.includes('Username is required'));
    });
});