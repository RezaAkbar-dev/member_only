const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const {validationResult} = require("express-validator");
const refreshTokenModel = require("../../../models/refreshTokenModel");
const {
    generateRefreshToken,
    getRefreshTokenExpiry,
} = require("../../../utils/tokenUtils");

const userModel = require("../../../models/userModel");

async function login(req, res, next){
    try {
        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.status(400).json({
                errors: errors.array(),
            });
        }

        const {email, password} = req.body;

        const user = await userModel.findUserByEmailForAuth(email);

        if(!user){
            return res.status(401).json({
                error: "Invalid email or password.",
            });
        }

        const passwordMatch = await bcrypt.compare(
            password,
            user.password_hash
        )

        if(!passwordMatch){
            return res.status(401).json({
                error: "Invalid email or password.",
            });
        }

        const accessToken = jwt.sign(
            {
                sub: String(user.id)
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || "15m",
            }
        );

        const refreshToken = generateRefreshToken();
        const refreshTokenExpiry = getRefreshTokenExpiry();

        await refreshTokenModel.createRefreshToken(
            user.id,
            refreshToken,
            refreshTokenExpiry
        );

        return res.status(200).json({
            message: "Login successful.",
            tokenType:"Bearer",
            expiresIn: process.env.JWT_EXPIRES_IN || "15m",
            accessToken,
            refreshToken,
            user:{
                id: user.id,
                first_name: user.first_name,
                last_name: user.last_name,
                email: user.email,
                is_member: user.is_member,
                is_admin: user.is_admin,
            }
        })
    } catch (error) {
        next(error);
    }
}

function getCurrentUser(req, res){
    return res.status(200).json({
        data:{
            id: req.user.id,
            first_name: req.user.first_name,
            last_name: req.user.last_name,
            email: req.user.email,
            is_member: req.user.is_member,
            is_admin: req.user.is_admin,
        }
    })
}

function logout(req, res){
    return res.status(200).json({
        message: "Logout successful. Please remove your access token.",
    });
}

async function refresh(req, res, next){
    try {
        const {refreshToken} = req.body;

        if(typeof refreshToken !== "string" ||
            refreshToken.length === 0
        ){
            return res.status(400).json({
                error: "Refresh token is required."
            });
        }

        const storedToken = await refreshTokenModel.findValidRefreshToken(refreshToken);

        if(!storedToken){
            return res.status(401).json({
                error: "Invalid or expired refresh token.",
            });
        }

        const user = await userModel.findUserById(storedToken.user_id);

        if(!user){
            return res.status(401).json({
                error: "User associated with this token no longer exists.",
            });
        }

        const accessToken = jwt.sign(
            {
                sub: String(user.id),
            },
            process.env.JWT_SECRET,
            {
                expiresIn: process.env.JWT_EXPIRES_IN || "15m",
            }
        );

        return res.status(200).json({
            tokenType:"Bearer",
            expiresIn: process.env.JWT_EXPIRES_IN || "15m",
            accessToken,
        });
    } catch (error) {
        return next(error);
    }
}

module.exports = {
    login,
    getCurrentUser,
    logout,
    refresh,
}