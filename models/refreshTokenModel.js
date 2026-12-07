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

async function rotateRefreshToken(oldToken, newToken, expiresAt) {
    const oldTokenHash = hashToken(oldToken);
    const newTokenHash = hashToken(newToken);

    const client = await pool.connect();

    try {
        await client.query("BEGIN");

        const result = await client.query(`
            SELECT id, user_id, expires_at, revoked_at
            FROM refresh_tokens
            WHERE token_hash = $1
            FOR UPDATE
            `, [oldTokenHash]);
        
        const storedToken = result.rows[0];

        if(!storedToken){
            await client.query("COMMIT");

            return {
                status:"invalid",
            }
        }

        if(storedToken.revoked_at !== null){
            await client.query(
                `
                UPDATE refresh_tokens
                SET revoked_at = CURRENT_TIMESTAMP
                WHERE user_id = $1
                    AND revoked_at IS NULL
                `,[storedToken.user_id]
            );

            await client.query("COMMIT");

            return {
                status: "reuse_detected",
                userId: storedToken.user_id,
            }
        }

        if(new Date(storedToken.expires_at) <= new Date()){
            await client.query(
                `
                UPDATE refresh_tokens
                SET revoked_at = CURRENT_TIMESTAMP
                WHERE id = $1
                `,
                [storedToken.id]
            );

            await client.query("COMMIT");

            return {
                status: "invalid",
            };
        }

        // Cabut token lama.
        await client.query(`
            UPDATE refresh_tokens
            SET revoked_at = CURRENT_TIMESTAMP
            WHERE id = $1
            `,
            [storedToken.id]
        )

        await client.query(`
            INSERT INTO refresh_tokens(
                user_id,
                token_hash,
                expires_at
            )
            VALUES ($1, $2, $3)    
        `, [
            storedToken.user_id,
            newTokenHash,
            expiresAt,
        ]);

        await client.query("COMMIT");

        return {
            status: "success",
            userId: storedToken.user_id,
        };

    } catch (error) {
        await client.query("ROLLBACK");

         throw error;
    } finally {
        client.release();
    }
}

module.exports = {
    createRefreshToken,
    findValidRefreshToken,
    revokeRefreshToken,
    rotateRefreshToken,
}