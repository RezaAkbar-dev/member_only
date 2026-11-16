require('dotenv').config();

const pool = require("./db/pool");

async function testDatabaseConnection(){
    try {
        const result = await pool.query(
            `
                SELECT 
                 current_database() AS database_name,
                 NOW() AS current_time
            `
        );

        console.log("Database connection successful!");
        console.log(result.rows[0]);
    } catch (error) {
        console.error("Database connection failed:", error.message);
    } finally {
        await pool.end();
    }
}

testDatabaseConnection();