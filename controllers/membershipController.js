const userModel = require("../models/userModel");

function getJoinClub(req, res){
    res.render("membership/join-club",{
        error: req.query.error === "1",
        success: req.query.success === "1",
        alreadyMember: req.user.is_member,
    })
}

async function postJoinClub(req, res, next){
    try {
        const {passcode} = req.body;

        if(typeof passcode !== "string" || passcode !== process.env.MEMBER_PASSCODE){
            return res.status(400).render("membership/join-club", {
                error: true,
                success: false,
                alreadyMember: req.user.is_member,
            })
        }

        if(req.user.is_member){
            return res.redirect("/join-club?error=1");
        }

        await userModel.updateUserMembership(req.user.id);

        return res.redirect("/join-club?success=1")
    } catch (error) {
        return next(error)
    }
}

function getMemberArena(req, res){
    res.render("membership/members-area");
}

module.exports = {
    getJoinClub,
    postJoinClub,
    getMemberArena,
}