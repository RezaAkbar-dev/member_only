const {Router} = require("express");
const messageApiController = require("../../../controllers/api/v1/messageApiController");
const { messageIdValidation } = require("../../../validators/messageDeleteValidator");

const messageApiRouter = Router();

messageApiRouter.get(
    "/",
    messageApiController.getMessages
);

messageApiRouter.get(
    "/:id",
    messageIdValidation,
    messageApiController.geMessageById
);

module.exports = messageApiRouter;