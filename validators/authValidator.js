const {body} = require("express-validator");

const signUpValidation = [
    body("firstName")
        .trim()
        .notEmpty()
        .withMessage("First Message Required")
        .bail()
        .isLength({max:50})
        .withMessage("First name must not exceed 50 characters."),

    body("lastName")
        .trim()
        .notEmpty()
        .withMessage("Last name is required.")
        .bail()
        .isLength({max:50})
        .withMessage("Last name must not exceed 50 characters."),

    body("email")
        .trim()
        .notEmpty()
        .withMessage("Last name must not exceed 50 characters.")
        .bail()
        .isEmail()
        .withMessage("Please enter a valid email address.")
        .bail()
        .isLength({max:255})
        .withMessage("Email must not exceed 255 characters.")
        .bail()
        .customSanitizer(value => value.toLowerCase()),

    body("password")
        .isLength({min:8})
        .withMessage("Password must be at least 8 characters long.")
        .bail()
        .custom(value => {
            if(Buffer.byteLength(value, "utf8") > 72) {
                throw new Error("Password must not exceed 72 bytes.");
            }

            return true;
        }),

    body("confirmPassword")
        .notEmpty()
        .withMessage("Please confirm your password.")
        .bail()
        .custom((value, {req}) => {
            if (value !== req.body.password){
                throw new Error("Passwords do not match.")
            }

            return true;
        }),
];

module.exports = {
    signUpValidation
};