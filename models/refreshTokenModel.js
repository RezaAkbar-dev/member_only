const crypto = require("node:crypto");
const pool = require("../db/pool");

function hashToken(token){
    return crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");
}

async function createRefreshToken(userId, token, expiresAt){
    const tokenHash = hashToken(token);

    const result = await pool.query(`
            INSERT INTO refresh_tokens(
                user_id,
                token_hash,
                expires_at
            )
            VALUES ($1, $2, $3)
            RETURNING id, user_id, expires_at, created_at
        `,[userId, tokenHash, expiresAt]);

    return result.rows[0];
}

async function findValidRefreshToken(token){
    const tokenHash = hashToken(token);

    const result = await pool.query(
        `
            SELECT id, user_id, expires_at
            FROM refresh_tokens
            WHERE token_hash = $1
                AND revoked_at IS NULL
                AND expires_at > CURRENT_TIMESTAMP
        `,[tokenHash]
    );

    return result.rows[0];
}

async function revokeRefreshToken(token){
    const tokenHash = hashToken(token);

    const result = await pool.query(
        `
            UPDATE refresh_tokens
            SET revoked_at = CURRENT_TIMESTAMP
            WHERE token_hash = $1
                AND revoked_at IS NULL
            RETURNING id
        `, [tokenHash]
    );

    return result.rowCount > 0;
}

module.exports = {
    createRefreshToken,
    findValidRefreshToken,
    revokeRefreshToken,
}