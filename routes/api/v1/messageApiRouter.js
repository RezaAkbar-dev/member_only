const {Router} = require("express");
const messageApiController = require("../../../controllers/api/v1/messageApiController");
const { messageIdValidation } = require("../../../validators/messageDeleteValidator");
const { messageValidation } = require("../../../validators/messageValidator");
const {
    putMessageValidation,
    patchMessageValidation,
} = require("../../../validators/messageUpdateValidator");
const {
    verifyJwt,
    requireJwtAdmin,
} = require("../../../middlewares/jwtAuthMiddleware");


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
    verifyJwt,
    messageValidation,
    messageApiController.createMessage
);

messageApiRouter.put(
    "/:id",
    verifyJwt,
    requireJwtAdmin,
    messageIdValidation,
    putMessageValidation,
    messageApiController.updateMessage
);

messageApiRouter.patch(
    "/:id",
    verifyJwt,
    requireJwtAdmin,
    messageIdValidation,
    patchMessageValidation,
    messageApiController.patchMessage
);

messageApiRouter.delete(
    "/:id",
    verifyJwt,
    requireJwtAdmin,
    messageIdValidation,
    messageApiController.deleteMessage
);

module.exports = messageApiRouter;