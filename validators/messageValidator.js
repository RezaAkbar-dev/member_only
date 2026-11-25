const {body} = require("express-validator");

const messageValidation =   [
    body("title")
        .trim()
        .notEmpty()
        .withMessage("Message title is required.")
        .bail()
        .isLength({max:150})
        .withMessage("Title must not exceed 150 characters."),

    body("text")
        .trim()
        .notEmpty()
        .withMessage("Message title is required.")
        .bail()
        .isLength({ max: 5000 })
        .withMessage("Message text must not exceed 5000 characters."),
];

module.exports = {
    messageValidation
};