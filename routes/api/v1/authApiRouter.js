const Router = require("express");
const authApiController = require("../../../controllers/api/v1/authApiController");
const {loginValidation} = require("../../../validators/apiAuthValidation");
const { verifyJwt } = require("../../../middlewares/jwtAuthMiddleware");

const authApiRouter = Router();

authApiRouter.get(
    "/me",
    verifyJwt,
    authApiController.getCurrentUser
);

authApiRouter.post(
    "/login",
    loginValidation,
    authApiController.login
);

authApiRouter.post(
    "/logout",
    verifyJwt,
    authApiController.logout
);

authApiRouter.post(
    "/refresh",
    authApiController.refresh
);

module.exports = authApiRouter;