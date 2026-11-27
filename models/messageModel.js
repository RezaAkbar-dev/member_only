const pool = require("../db/pool");

async function getAllMessages(){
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
                ON messages.user_id = users.id
            ORDER BY messages.created_at DESC
        `
    );

    return result.rows;
}

async function createMessage({title, text, userId}){
    const result = await pool.query(
        `
            INSERT INTO messages(
                title,
                text,
                user_id
            )
            VALUES ($1, $2, $3)
            RETURNING id, title, text, created_at, user_id
        `, [title, text, userId]
    );

    return result.rows[0];
}

async function deleteMessageById(messageId){
    const result = await pool.query(
        `
            DELETE FROM messages
            WHERE id = $1
            RETURNING id
        `,[messageId]
    );

    return result.rowCount > 0;
}

async function getMessageId(messageId){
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
                ON messages.user_id = users.id
            WHERE messages.id = $1
        `,[messageId]
    );

    return result.rows[0];
}

module.exports = {
    getAllMessages,
    createMessage,
    deleteMessageById,
    getMessageId,
}