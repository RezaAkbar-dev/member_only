const jwt = require("jsonwebtoken");
const userModel = require("../models/userModel");

async function verifyJwt(req, res, next){
    try {
        const authHeader = req.headers.authorization;

        if(!authHeader || !authHeader.startsWith("Bearer ")){
            return res.status(401).json({
                error: "Access token is required.",
            });
        }

        const token = authHeader.split(" ")[1];

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        const user = await userModel.findUserById(decoded.sub);

        if(!user){
             return res.status(401).json({
                error: "User associated with this token no longer exists.",
            });
        }

        req.user = user;

        return next();
    } catch (error) {
        if (
            error instanceof jwt.JsonWebTokenError ||
            error instanceof jwt.TokenExpiredError
        ) {
             return res.status(401).json({
                error: "Invalid or expired access token.",
            });
        }

        return next(error);
    }
}

function requireJwtAdmin(req, res, next){
    if(!req.user.is_admin){
        return res.status(403).json({
            error: "Admin access required.",
        })
    }

    return next();
}

module.exports = {
    verifyJwt,
    requireJwtAdmin,
};