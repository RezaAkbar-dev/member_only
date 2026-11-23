const pool = require("../db/pool");
const { route } = require("../routes/indexRouter");

async function findUserByEmail(email){
    const result = await pool.query(
        `
        SELECT id, email
        FROM users
        where LOWER(email) = LOWER($1)
        `, 
        [email]
    );

    return result.rows[0];
}

async function createUser({
    firstName,
    lastName,
    email,
    passwordHash,
}) {
    const result = await pool.query(
        `
            INSERT INTO users( first_name, last_name, email,password_hash)
            VALUES($1, $2, $3, $4)
            RETURNING id,first_name, last_name, email,password_hash
        `, 
        [firstName, lastName, email, passwordHash]
    )

    return result.rows[0];
}

async function findUserByEmailForAuth(email){
    const result = await pool.query(
        `
        SELECT 
            id,
            first_name,
            last_name,
            email,
            password_hash,
            is_member,
            is_admin
        FROM users
        WHERE LOWER(email) = LOWER($1)
        `, [email]
    );

    return result.rows[0];
}

async function findUserById(id){
    const result = await pool.query(
        `
        SELECT 
             id,
            first_name,
            last_name,
            email,
            is_member,
            is_admin
        FROM users
        WHERE id = $1
        `, [id]
    );

    return result.rows[0];
}

async function updateUserMembership(userId){
    const result = await pool.query(
        `
            UPDATE users
            SET is_member = TRUE
            WHERE id = $1
            RETURNING 
                id,
                first_name,
                last_name,
                email,
                is_member
        `, [userId]
    );

    return result.rows[0];
}

module.exports = {
    findUserByEmail,
    createUser,
    findUserByEmailForAuth,
    findUserById,
    updateUserMembership
}