const crypto = require("node:crypto");

const REFRESH_TOKEN_EXPIRES_IN = 7 * 24 * 60 * 60 * 1000;

function generateRefreshToken(){
    return crypto.randomBytes(64).toString('hex');
}

function getRefreshTokenExpiry(){
    return new Date(Date.now()+REFRESH_TOKEN_EXPIRES_IN);
}

module.exports = {
    generateRefreshToken,
    getRefreshTokenExpiry,
}