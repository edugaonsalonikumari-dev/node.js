const express = require("express");
const db = require("./db");
const app = express();

app.use(express.json());

// Add Todo
app.post("/todo", (req, res) => {
    const { title } = req.body;

    db.query("INSERT INTO todos (title) VALUES (?)", [title], (err, result) => {
        if (err) {
            return res.status(500).json({ message: "Something went wrong" });
        }
        res.json({ message: "Todo added", id: result.insertId });
    });
});

// Get all Todos
app.get("/todo", (req, res) => {
    db.query("SELECT * FROM todos", (err, rows) => {
        if (err) {
            return res.status(500).json({ message: "Something went wrong" });
        }
        res.json(rows);
    });
});

// Delete Todo by ID
app.delete("/todo/:id", (req, res) => {
    const id = req.params.id;

    db.query("DELETE FROM todos WHERE id = ?", [id], (err) => {
        if (err) {
            return res.status(500).json({ message: "Something went wrong" });
        }
        res.json({ message: "Todo deleted" });
    });
});

// Start Server
app.listen(3000, () => {
    console.log("Server running on port 3000");
});