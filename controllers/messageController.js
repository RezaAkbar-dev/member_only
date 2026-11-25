const messageModel = require("../models/messageModel");

async function getMessages(req, res, next){
    try {
        const messages = await messageModel.getAllMessages();

        res.render("messages/index",{
            messages,
        })
    } catch (error) {
        next(error);
    }
}

module.exports = {
    getMessages,
}