module.exports = [
    {
        name: "Valid Login",
        username: "tomsmith",
        password: "SuperSecretPassword!",
        expected: "success"
    },
    {
        name: "Invalid Login",
        username: "wronguser",
        password: "wrongpass",
        expected: "fail"
    }
];