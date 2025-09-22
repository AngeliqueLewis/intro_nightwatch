module.exports = {
    'My first test case'(browser) {
        browser
        .url('https://www.ny.gov/')
        .waitForElementVisible('main')
        .assert.containsText("main", 'New Yorkers')
    }
}