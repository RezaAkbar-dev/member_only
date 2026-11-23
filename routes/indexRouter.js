const { Router } =  require("express");
const indexController = require("../controllers/indexController")
const { requireAuth } = require("../middlewares/authMiddleware");

const indexRouter = Router();

indexRouter.get("/", indexController.getHomePage);

indexRouter.get(
    "/members",
    requireAuth,
    indexController.getMembersPage
);

module.exports = indexRouter;

