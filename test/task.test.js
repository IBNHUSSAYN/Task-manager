const { test } = require("node:test");
const assert = require("node:assert/strict");
const { app } = require("../app");

test("POST /api/tasks should reject an empty title", async () => {
    const server = app.listen(0);

    try {
        const address = server.address();

        const response = await fetch(
            `http://localhost:${address.port}/api/tasks`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    title: "",
                    description: "Test description"
                })
            }
        );

        const data = await response.json();

        assert.equal(response.status, 400);
        assert.equal(data.error, "Task title is required");

    } finally {
        await new Promise((resolve, reject) => {
            server.close(error => {
                if (error) reject(error);
                else resolve();
            });
        });
    }
});

test("GET /health should return HTTP 200 when database is connected", async () => {
    const server = app.listen(0);

    try {
        const address = server.address();

        const response = await fetch(
            `http://localhost:${address.port}/health`
        );

        const data = await response.json();

        assert.equal(response.status, 200);
        assert.equal(data.status, "ok");
        assert.equal(data.database, "connected");

    } finally {
        await new Promise(resolve => server.close(resolve));
    }
});