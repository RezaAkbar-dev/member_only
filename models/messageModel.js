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

async function updateMessageById(messageId, {title,text}){
    const result = await pool.query(
        `
            UPDATE messages
            SET
                title = $1,
                text = $2
            WHERE id = $3
            RETURNING id,title,text, created_at, user_id
        `, [title, text, messageId]
    );

    return result.rows[0];
}

async function patchMessageById(messageId, {title, text}){
    const result = await pool.query(
        `
            UPDATE messages
            SET
                title = COALESCE($1, title),
                text = COALESCE($2, text)
            WHERE id = $3
            RETURNING id, title, text, user_id
        `, [title ?? null, text ?? null, messageId]
    )

    return result.rows[0];
}

module.exports = {
    getAllMessages,
    createMessage,
    deleteMessageById,
    getMessageId,
    updateMessageById,
    patchMessageById,
}