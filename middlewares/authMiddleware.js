function requireAuth(req, res, next){
    if (req.isAuthenticated()){
        return next();
    }

    return res.redirect("/log-in");
}

function requireMember(req,res,next){
    if(!req.isAuthenticated()){
        return res.redirect("/log-in");
    }

    if(!req.user.is_member){
        return res.redirect("/join-club");
    }

    next();
}

module.exports = {
    requireAuth,
    requireMember
};