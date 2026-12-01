const {Router} = require("express");
const messageApiController = require("../../../controllers/api/v1/messageApiController");

const messageApiRouter = Router();

messageApiRouter.get(
    "/",
    messageApiController.getMessages
)

module.exports = messageApiRouter;