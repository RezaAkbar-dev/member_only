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

async function getMessageById(req, res, next){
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

async function createMessage(req, res, next){
    try {
        const errors = validationResult(req);

        if(!errors.isEmpty()){
            return res.status(400).json({
                 errors: errors.array(),
            })
        }

        const {title, text} = req.body;

        const userId = req.user.id;

        const newMessage = await messageModel.createMessage({
            title,
            text,
            userId
        });

        return res.status(201).json({
            message: "Message created successfully.",
            data:newMessage
        });
    } catch (error) {
        next(error);
    }
}

async function updateMessage(req, res, next){
    try {
        const errors = validationResult(req);

        if(!errors.isEmpty()){
            return res.status(400).json({
                errors:errors.array(),
            })
        }

        const {title, text} = req.body;

        const updatedMessage = await messageModel.updateMessageById(req.params.id, {title, text});

        if(!updatedMessage){
            return res.status(404).json({
                error: "Message not found.",
            })
        }

        return res.status(200).json({
            message: "Message updated successfully.",
            data: updatedMessage,
        });
    } catch (error) {
        next(error)
    }
}

async function patchMessage(req, res, next){
    try {
        const errors = validationResult(req);

        if(!errors.isEmpty()){
            return res.status(400).json({
                errors:errors.array(),
            })
        }

        const {title, text} = req.body;

        const updatedMessage = await messageModel.patchMessageById(
            req.params.id,
            {title, text}
        );

        if(!updatedMessage){
            return res.status(404).json({
                error: "Message not found.",
            });
        }

        return res.status(200).json({
            message:"Message partially updated successfully.",
            data:updatedMessage,
        })
    } catch (error) {
        next(error);
    }
}

async function deleteMessage(req, res, next){
    try {
        const errors = validationResult(req);

        if(!errors.isEmpty()){
            return res.status(400).json({
                errors:errors.array(),
            })
        }

        const deleted = await messageModel.deleteMessageById(req.params.id);

        if(!deleted){
            return res.status(404).json({
                error: "Message not found.",
            })
        }

        return res.status(200).json({
            message: "Message deleted successfully.",
        })
    } catch (error) {
        next(error);
    }
}

module.exports = {
    getMessages,
    getMessageById,
    createMessage,
    updateMessage,
    patchMessage,
    deleteMessage,
}