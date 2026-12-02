function requireApiAuth(req, res, next){
    if(req.isAuthenticated()){
        return next();
    }

    return res.status(401).json({
        error: "Authentication required. Please log in.",
    })
}

function requireApiAdmin(req, res, next){
    if(!req.isAuthenticated()){
        return res.status(401).json({
            error: "Authentication required. Please log in.",
        })
    }

    if(!req.user.is_admin){
        return res.status(403).json({
            error: "Admin access required.",
        })
    }

    return next();
}

module.exports = {
    requireApiAuth,
    requireApiAdmin,
}