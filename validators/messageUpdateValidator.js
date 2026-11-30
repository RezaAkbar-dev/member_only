const {body} = require("express-validator");
const {messageValidation} = require("./messageValidator");

// PUT: seluruh field wajib dikirim
const putMessageValidation = messageValidation;

// PATCH: field boleh tidak dikirim,
// tetapi jika dikirim harus valid.
const patchMessageValidation = [
    body("title")
        .optional({ values: "undefined" })
        .trim()
        .notEmpty()
        .withMessage("Title cannot be empty.")
        .bail()
        .isLength({ max: 150 })
        .withMessage("Title must not exceed 150 characters."),

    body("text")
        .optional({ values: "undefined" })
        .trim()
        .notEmpty()
        .withMessage("Message text cannot be empty.")
        .bail()
        .isLength({ max: 5000 })
        .withMessage("Message text must not exceed 5000 characters."),

    body().custom((_, {req}) => {
        const hasTitle = Object.prototype.hasOwnProperty.call(
            req.body,
            "title"
        );

        const hasText = Object.prototype.hasOwnProperty.call(
            req.body,
            "text"
        );

        if (!hasTitle && !hasText) {
            throw new Error("At least one field must be provided.");
        }

        return true;
    })
]

module.exports = {
    putMessageValidation,
    patchMessageValidation,
};