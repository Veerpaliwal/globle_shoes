const express = require("express");
const mysql = require("mysql2");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// DB connection
const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "globle_shoes",
});

db.connect((err) => {
  if (err) console.log(err);
  else console.log("MySQL Connected ✅");
});

// TEST
app.get("/", (req, res) => {
  res.send("Backend running 🚀");
});

// GET PRODUCTS
app.get("/products", (req, res) => {
  db.query("SELECT * FROM products", (err, result) => {
    if (err) return res.send(err);
    res.json(result);
  });
});

// ADD PRODUCT
app.post("/add-product", (req, res) => {
  const { name, price, image } = req.body;

  db.query(
    "INSERT INTO products (name, price, image) VALUES (?, ?, ?)",
    [name, price, image],
    (err, result) => {
      if (err) return res.send(err);
      res.send("Product Added ✅");
    }
  );
});

// DELETE PRODUCT
app.delete("/products/:id", (req, res) => {
  const id = req.params.id;

  db.query("DELETE FROM products WHERE id=?", [id], (err, result) => {
    if (err) return res.send(err);
    res.send("Deleted ✅");
  });
});

// UPDATE PRODUCT
app.put("/products/:id", (req, res) => {
  const id = req.params.id;
  const { name, price, image } = req.body;

  db.query(
    "UPDATE products SET name=?, price=?, image=? WHERE id=?",
    [name, price, image, id],
    (err, result) => {
      if (err) return res.send(err);
      res.send("Updated ✅");
    }
  );
});

// LOGIN
app.post("/login", (req, res) => {
  const { email, password } = req.body;

  // Direct allow (no check)
  res.json({
    message: "Login Success ✅",
    user: email,
  });
});


app.listen(5000, () => {
  console.log("Server running on port 5000 🚀");
});
