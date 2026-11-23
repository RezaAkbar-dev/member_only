const pool = require("../db/pool");

async function getAllMessage(){
    const result = await pool.query(
        `
            SELECT
                messages.id,
                messages.title,
                messages.text,
                messages.created_at,
                messages.user_id,
                users.first_name,
                users.last_name
            FROM messages
            INNER JOIN users
                ON message.user_id = users.id
            ORDER BY message.created_at DESC
        `
    );

    return result.rows;
}

async function createMessage({title, text, userId}){
    const result = await pool.query(
        `
            INSERT messages(
                title,
                text,
                user_id
            )
            VALUE ($1, $2, $3)
            RETURNING id, title, text, created_at, user_id
        `, [title, text, userId]
    );

    return result.rows[0];
}

module.exports = {
    getAllMessage,
    createMessage,
}