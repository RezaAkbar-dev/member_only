const bcrypt = require("bcryptjs");
const {validationResult} = require("express-validator");

const userModel = require("../models/userModel");

function getSignUp(req, res){
    res.render("auth/sign-up",{
        errors:[],
        oldInput: {
            firstName: "",
            lastName: "",
            email: "",
        },
        registered: req.query.registered === "1",
    });
}

async function postSignUp(req, res){
    const errors = validationResult(req);

    if(!errors.isEmpty()){
        return res.status(400).render("auth/sign-up",{
            errors: errors.array(),
            oldInput: {
                firstName: req.body.firstName || "",
                lastName: req.body.lastName || "",
                email: req.body.email || "",
            },
            registered: false
        })
    }

    const {
        firstName,
        lastName,
        email,
        password,
    } = req.body;

    try {
        const existingUser = await userModel.findUserByEmail(email);

        if (existingUser){
            return res.status(409).render("auth/sign-up", {
                 errors: [
                    { msg: "This email is already registered." },
                ],
                 oldInput: {
                    firstName,
                    lastName,
                    email,
                },
                registered: false,
            });
        }

        const passwordHash = await bcrypt.hash(password,12);

        await userModel.createUser({
            firstName,
            lastName,
            email,
            passwordHash,}
        );

        return res.redirect("/sign-up?registered=1");
    } catch (error) {
        if(error.code === "23505" &&
            error.constraint === "users_email_unique"
        ) {
            return res.status(409).render("auth/sign-up", {
                errors: [
                    { msg: "This email is already registered." },
                ],
                oldInput: {
                    firstName,
                    lastName,
                    email,
                },
                registered: false,
            });
        }

        console.error("Registration error:", error);

        return res.status(500).render("auth/sign-up", {
            errors: [
                { msg: "Something went wrong. Please try again." },
            ],
            oldInput: {
                firstName,
                lastName,
                email,
            },
            registered: false,
        });
    }
}

function getLogin(req,res){
    res.render("auth/log-in",{
        error: req.query.error === "1",
    });
}

function postLogin(req, res){
    res.redirect("/");
}

function postLogout(req,res,next){
    req.logout((error) =>{
        if(error){
            next(error);
        }

        req.session.destroy((error)=>{
            if(error){
                next(error);
            }
            res.clearCookie("connect.sid");
            return res.redirect("/")
        })
    })
}

module.exports = {
    getSignUp,
    postSignUp,
    getLogin,
    postLogin,
    postLogout,
}