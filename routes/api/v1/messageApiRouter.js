const {Router} = require("express");
const messageApiController = require("../../../controllers/api/v1/messageApiController");
const { messageIdValidation } = require("../../../validators/messageDeleteValidator");
const { messageValidation } = require("../../../validators/messageValidator");
const {
    putMessageValidation,
    patchMessageValidation,
} = require("../../../validators/messageUpdateValidator");
const {
    requireApiAuth,
    requireApiAdmin,
} = require("../../../middlewares/apiAuthMiddleware");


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
    requireApiAuth,
    messageValidation,
    messageApiController.createMessage
);

messageApiRouter.put(
    "/:id",
    requireApiAdmin,
    messageIdValidation,
    putMessageValidation,
    messageApiController.updateMessage
)

messageApiRouter.patch(
    "/:id",
    requireApiAdmin,
    messageIdValidation,
    patchMessageValidation,
    messageApiController.patchMessage
)

messageApiRouter.delete(
    "/:id",
    requireApiAdmin,
    messageIdValidation,
    messageApiController.deleteMessage
)

module.exports = messageApiRouter;