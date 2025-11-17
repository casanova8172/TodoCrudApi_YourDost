const express = require("express");
const fs = require("fs");
const app = express();
const PORT = 3000;

app.use(express.json());

// Read JSON file helper
function readTodos() {
  if (!fs.existsSync("todos.json")) {
    fs.writeFileSync("todos.json", JSON.stringify([]));
  }
  return JSON.parse(fs.readFileSync("todos.json"));
}

// Write JSON file helper
function writeTodos(data) {
  fs.writeFileSync("todos.json", JSON.stringify(data, null, 2));
}

/**
 * GET /todos - Get all todos
 */
app.get("/todos", (req, res) => {
  const todos = readTodos();
  res.status(200).json(todos);
});

/**
 * POST /todos - Create a todo
 */
app.post("/todos", (req, res) => {
  const { title, completed = false } = req.body;

  // Input validation
  if (!title || typeof title !== "string") {
    return res.status(400).json({ error: "Title is required and must be a string." });
  }

  const todos = readTodos();
  const newTodo = {
    id: Date.now().toString(),
    title,
    completed,
  };

  todos.push(newTodo);
  writeTodos(todos);

  res.status(201).json(newTodo);
});

/**
 * PUT /todos/:id - Update a todo
 */
app.put("/todos/:id", (req, res) => {
  const { id } = req.params;
  const { title, completed } = req.body;

  const todos = readTodos();
  const index = todos.findIndex((t) => t.id === id);

  if (index === -1) return res.status(404).json({ error: "Todo not found" });

  if (title !== undefined) todos[index].title = title;
  if (completed !== undefined) todos[index].completed = completed;

  writeTodos(todos);

  res.status(200).json(todos[index]);
});

/**
 * DELETE /todos/:id - Delete a todo
 */
app.delete("/todos/:id", (req, res) => {
  const { id } = req.params;

  const todos = readTodos();
  const filtered = todos.filter((t) => t.id !== id);

  if (filtered.length === todos.length)
    return res.status(404).json({ error: "Todo not found" });

  writeTodos(filtered);

  res.status(200).json({ message: "Todo deleted successfully" });
});

// Start server
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
