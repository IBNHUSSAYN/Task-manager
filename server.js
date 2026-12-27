const { app, pool } = require("./app");

const PORT = process.env.PORT || 3000;

// Start application after database connection succeeds
async function startServer() {
    try {
        await pool.query("SELECT 1");

        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Server running on port ${PORT}`);
        });
    } catch (error) {
        console.error("Database connection failed:", error.message);
        process.exit(1);
    }
}

startServer();