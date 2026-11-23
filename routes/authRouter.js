const {Router} = require("express");

const authController = require("../controllers/authController");
const { signUpValidation } = require("../validators/authValidator");
const passport = require("../config/passport");

const authRouter = Router();

authRouter.get("/sign-up", authController.getSignUp);

authRouter.post(
    "/sign-up",
    signUpValidation,
    authController.postSignUp
);

authRouter.get("/log-in", authController.getLogin);

authRouter.post(
    "/log-in",
    passport.authenticate("local",{
        failureRedirect: "/log-in?error=1"
    }
    ),
    authController.postLogin
);

authRouter.post("/log-out", authController.postLogout);

module.exports = authRouter;