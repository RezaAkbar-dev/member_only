const {Router} = require("express");
const messageApiController = require("../../../controllers/api/v1/messageApiController");
const { messageIdValidation } = require("../../../validators/messageDeleteValidator");
const { requireAuth, requireAdmin } = require("../../../middlewares/authMiddleware");
const { messageValidation } = require("../../../validators/messageValidator");
const {
    putMessageValidation,
    patchMessageValidation,
} = require("../../../validators/messageUpdateValidator");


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

messageApiRouter.put(
    "/:id",
    requireAdmin,
    messageIdValidation,
    putMessageValidation,
    messageApiController.updateMessage
)

messageApiRouter.patch(
    "/:id",
    requireAdmin,
    messageIdValidation,
    patchMessageValidation,
    messageApiController.patchMessage
)

messageApiRouter.delete(
    "/:id",
    requireAdmin,
    messageIdValidation,
    messageApiController.deleteMessage
)

module.exports = messageApiRouter;