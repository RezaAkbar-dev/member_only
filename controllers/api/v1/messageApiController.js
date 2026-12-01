const { validationResult } = require("express-validator");
const messageModel = require("../../../models/messageModel");
const e = require("express");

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

async function geMessageById(req, res, next){
    try {
        const errors = validationResult(req);

        if(!errors.isEmpty()){
            return res.status(400).json({
                errors:errors.array,
            })
        }

        const message = await messageModel.getMessageId(req.params.id);

        if(!message){
            return res.status(404).json({
                error:"Message not found.",
            })
        }

        return res.status(200).json({
            data:message,
        });
    } catch (error) {
        next(error);
    }
}

module.exports = {
    getMessages,
    geMessageById,
}