const {param} = require("express-validator");

const messageIdValidation = [
    param("id")
        .isInt({min:1})
        .withMessage("Invalid message ID.")
];

module.exports = {
    messageIdValidation,
}