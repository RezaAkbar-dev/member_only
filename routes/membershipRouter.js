const {Router} = require("express");

const membershipController = require("../controllers/membershipController");
const {requireAuth} = require("../middlewares/authMiddleware");

const membershipRouter = Router();

membershipRouter.get(
    "/join-club",
    requireAuth,
    membershipController.getJoinClub
);

membershipRouter.post(
    "/join-club",
    requireAuth,
    membershipController.postJoinClub
)

module.exports = membershipRouter;