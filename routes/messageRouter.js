const {Router} = require("express");
const messageController = require("../controllers/messageController");

const {requireAuth, requireAdmin} = require("../middlewares/authMiddleware");
const {messageValidation}  = require("../validators/messageValidator");
const {messageIdValidation}  = require("../validators/messageDeleteValidator");
const {patchMessageValidation, putMessageValidation} = require("../validators/messageUpdateValidator");

const messageRouter = Router();

messageRouter.get(
    "/",
    messageController.getMessages
);

messageRouter.get(
    "/new",
    requireAuth,
    messageController.getNewMessage
);

messageRouter.post(
    "/new",
    requireAuth,
    messageValidation,
    messageController.postNewMessage
);

messageRouter.get(
    "/:id/edit",
    requireAdmin,
    messageIdValidation,
    messageController.getEditMessage
)

messageRouter.get(
    "/:id",
    messageIdValidation,
    messageController.getMessageById
);

// messageRouter.get(
//     "/admin-test",
//     requireAdmin,
//     (req, res) => {
//         res.send("Admin access granted.");
//     }
// )

messageRouter.delete(
    "/:id",
    requireAdmin,
    messageIdValidation,
    messageController.deleteMessage
);

messageRouter.put(
    "/:id",
    requireAdmin,
    messageIdValidation,
    putMessageValidation,
    messageController.putMessage
);

messageRouter.patch(
    "/:id",
    requireAdmin,
    messageIdValidation,
    patchMessageValidation,
    messageController.patchMessage
);

module.exports = messageRouter;