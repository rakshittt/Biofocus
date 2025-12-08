const fs = require('fs');
const path = require('path');
const { Pool } = require('pg');

// Simple .env parser
function loadEnv() {
    try {
        const envPath = path.join(__dirname, '../.env.local');
        const envFile = fs.readFileSync(envPath, 'utf8');
        envFile.split('\n').forEach(line => {
            const [key, ...valueParts] = line.split('=');
            if (key && valueParts.length > 0) {
                const value = valueParts.join('=').replace(/^["']|["']$/g, '').trim();
                if (key.trim() && !key.startsWith('#')) {
                    process.env[key.trim()] = value;
                }
            }
        });
    } catch (e) {
        console.log("No .env.local found or error reading it.");
    }
}

loadEnv();

if (!process.env.DATABASE_URL) {
    console.error("Error: DATABASE_URL not found in .env.local");
    process.exit(1);
}

const pool = new Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: { rejectUnauthorized: false } // Neon requires SSL
});

async function migrate() {
    try {
        const schemaPath = path.join(__dirname, '../schema.sql');
        const schema = fs.readFileSync(schemaPath, 'utf8');

        console.log("Running migration...");
        await pool.query(schema);
        console.log("Migration successful! Tables created.");
    } catch (e) {
        console.error("Migration failed:", e);
    } finally {
        await pool.end();
    }
}

migrate();
