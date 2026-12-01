const messageModel = require("../../../models/messageModel");

async function getMessages(req, res, next){
    try {
        const messages = await messageModel.getAllMessages()

        return res.status(200).json({
            data:messages
        })
    } catch (error) {
        next(error);
    }
}

module.exports = {
    getMessages,
}