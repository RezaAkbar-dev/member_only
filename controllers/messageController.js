const {validationResult} = require("express-validator");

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

function getNewMessage(req, res){
    res.render("messages/new", {
        errors: [],
        oldInput: {
            title: "",
            text: "",
        }
    });
}

async function getMessageById(req,res,next){
    try {
        const errors = validationResult(req);

        if(!errors.isEmpty()){
            return res.status(400).send("Invalid message ID.");
        }

        const message = await messageModel.getMessageId(req.params.id);

        if(!message){
            return res.status(404).send("Message not found.");
        }

        return res.render("messages/show", {
            message,
        })
    } catch (error) {
        next(error);
    }
}

async function postNewMessage(req,res,next){
    try {
        const errors = validationResult(req);

        if(!errors.isEmpty()){
            return res.status(400).render("messages/new",{
                errors: errors.array(),
                oldInput:{
                    title: req.body.title || "",
                    text: req.body.text || "",
                }
            })
        }

        const {title,text} = req.body;

        await messageModel.createMessage({
            title,
            text,
            userId:req.user.id
        });

        return res.redirect("/messages");

    } catch (error) {
        next(error);
    }
}

async function deleteMessage(req, res, next) {
    try {
        const errors = validationResult(req);

        if(!errors.isEmpty()){
            return res.status(400).send("Invalid message ID.");
        }

        const deleted = await messageModel.deleteMessageById(req.params.id);

        if(!deleted){
            return res.status(404).send("Message not found.");
        }

        return res.redirect("/messages");
    } catch (error) {
        next(error);
    }
}

async function putMessage(req, res, next){
    try {
        const errors = validationResult(req);

        if(!errors.isEmpty()){
            return res.status(400).send("Invalid message data.");
        }

        const {title, text} = req.body;

        const updatedMessage = await messageModel.updateMessageById(req.params.id, {title,text});

        if(!updatedMessage){
            return res.status(404).send("Message not found.");
        }

        return res.redirect(`/messages/${updatedMessage.id}`)
    } catch (error) {
        next(error);
    }
}

async function patchMessage(req, res, next) {
    try {
        const errors = validationResult(req);

        if(!errors.isEmpty()){
            return res.status(400).send("Invalid message data.");
        }

        const {title, text} = req.body;

        const updatedMessage = await messageModel.patchMessageById(
            req.params.id,
            {title, text}
        );

        if(!updatedMessage){
           return res.status(404).send("Message not found.");
        }

        return res.redirect(`/messages/${updatedMessage.id}`)
    } catch (error) {
        next(error);
    }
}

async function getEditMessage(req, res, next){
    try {
        const errors = validationResult(req);

        if(!errors.isEmpty()){
            return res.status(400).send("Invalid message ID.");
        }

        const message = await messageModel.getMessageId(req.params.id);

        if(!message){
            return res.status(404).send("Message not found.");
        }

        return res.render("messages/edit", {
            message,
            errors: []
        })
    } catch (error) {
        next(error);
    }
}

module.exports = {
    getMessages,
    getNewMessage,
    postNewMessage,
    deleteMessage,
    getMessageById,
    putMessage,
    patchMessage,
    getEditMessage,
}