class LoginPage {

    constructor(page) {
        this.page = page;

        // selectors
        this.username = "#username";
        this.password = "#password";
        this.loginBtn = "button[type='submit']";
        this.message = "#flash";
    }

    async open() {
        await this.page.goto("https://the-internet.herokuapp.com/login");
    }

    async login(username, password) {
        await this.page.fill(this.username, username);
        await this.page.fill(this.password, password);
        await this.page.click(this.loginBtn);
    }

    async getMessage() {
        return await this.page.textContent(this.message);
    }
}

module.exports = LoginPage;