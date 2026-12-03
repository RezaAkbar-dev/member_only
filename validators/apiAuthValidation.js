const {body} = require("express-validator");

const loginValidation = [
    body("email")
        .trim()
        .isEmail()
        .withMessage("A valid email is required."),

    body("password")
        .isString()
        .notEmpty()
        .withMessage("Password is required."),
];

module.exports = {
    loginValidation,
}