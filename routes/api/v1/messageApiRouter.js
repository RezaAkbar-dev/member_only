const {Router} = require("express");
const messageApiController = require("../../../controllers/api/v1/messageApiController");
const { messageIdValidation } = require("../../../validators/messageDeleteValidator");
const { requireAuth } = require("../../../middlewares/authMiddleware");
const { messageValidation } = require("../../../validators/messageValidator");

const messageApiRouter = Router();

messageApiRouter.get(
    "/",
    messageApiController.getMessages
);

messageApiRouter.get(
    "/:id",
    messageIdValidation,
    messageApiController.getMessageById
);

messageApiRouter.post(
    "/",
    requireAuth,
    messageValidation,
    messageApiController.createMessage
);

module.exports = messageApiRouter;