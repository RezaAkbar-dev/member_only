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

function requireAdmin(req, res, next){
    if(!req.isAuthenticated()){
        return res.redirect("/log-in");
    }

    if(!req.user.is_admin){
        return res.status(403).send("Forbidden: Admin access required.")
    }

    return next();
}

module.exports = {
    requireAuth,
    requireMember,
    requireAdmin,
};