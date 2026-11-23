const {Router} = require("express");

const membershipController = require("../controllers/membershipController");
const {requireAuth, requireMember} = require("../middlewares/authMiddleware");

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

membershipRouter.get(
    "/members-area",
    requireMember,
    membershipController.getMemberArena
)

module.exports = membershipRouter;