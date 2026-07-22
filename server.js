const express = require("express");

const app = express();
const PORT = 5000;

app.use(express.json());
app.use(express.static("public"));

let users = [
  {
    id: 1,
    name: "Anushka",
    email: "anushka@gmail.com",
  },
  {
    id: 2,
    name: "Rahul",
    email: "rahul@gmail.com",
  },
];

// Home
app.get("/users", (req, res) => {
  res.json(users);
});

// Add User
app.post("/users", (req, res) => {

  const { name, email } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      message: "Name and Email required"
    });
  }

  const user = {
    id: Date.now(),
    name,
    email
  };

  users.push(user);

  res.status(201).json(user);

});

// Update
app.put("/users/:id", (req, res) => {

  const user = users.find(u => u.id == req.params.id);

  if (!user)
    return res.status(404).json({
      message: "User not found"
    });

  user.name = req.body.name || user.name;
  user.email = req.body.email || user.email;

  res.json(user);

});

// Delete
app.delete("/users/:id", (req, res) => {

  users = users.filter(u => u.id != req.params.id);

  res.json({
    message: "Deleted Successfully"
  });

});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});