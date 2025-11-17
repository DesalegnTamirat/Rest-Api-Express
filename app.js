import express from "express";
import queries from "./utilities/query.js";
import { connectDB } from "./utilities/db.js";
import cors from "cors";

// >==> creating tables <==<
const app = express();
const port = 1234;
const db = await connectDB();

// <==> Allow cross origin policy <==>
app.use(cors());

// Serve static files (including index.html for documentation) from the 'public' folder
app.use(express.static("./public"));
app.use(express.urlencoded({ extended: true }));

app.get("/install", async (req, res) => {
  try {
    await db.query(queries.productsQuery);
    await db.query(queries.productDescriptionQuery);
    await db.query(queries.productPriceQuery);
    await db.query(queries.usersQuery);
    await db.query(queries.ordersQuery);
    res.send("All Tables are created successfully.");
  } catch (err) {
    console.log(err.message);
    res.status(500).send("Something went wrong on the server.");
  }
});

app.use("/form", express.static("./public"));
app.use(express.urlencoded());

// >==> >==> inserting into tables <==< <==<
app.post("/add-product", async (req, res) => {
  const f = req.body;
  try {
    // <>-<> products <>-=-<>
    const [products] = await db.query(queries.insertProductsQuery, [
      f.product_name,
      f.product_url,
    ]);
    const product_id = products.insertId;

    // <>-<> users <>-=-<>
    const [users] = await db.query(queries.insertUsersQuery, [
      f.user_name,
      f.user_password,
    ]);
    const user_id = users.insertId;

    // <>-<> productDescription <>-=-<>
    await db.query(queries.insertProductDescriptionQuery, [
      product_id,
      f.product_brief_description,
      f.product_description,
      f.product_img,
      f.product_link,
    ]);

    // <>-<> productPrice <>-=-<>
    await db.query(queries.insertProductPriceQuery, [
      product_id,
      parseFloat(f.starting_price),
      f.price_range,
    ]);

    // <>-<> orders <>-=-<>
    await db.query(queries.insertOrdersQuery, [product_id, user_id]);

    const [table] = await db.query(queries.showRowQuery, [product_id]);
    res.send(table);
  } catch (err) {
    console.log(err.message);
    res.status(500).send("Something went wrong on the server.");
  }
});

app.get("/iphone", async (req, res) => {
  try {
    const [table] = await db.query(queries.showTablesQuery);
    res.send(table);
  } catch (err) {
    console.log(err.message);
    res.status(500).send("Something went wrong on the server.");
  }
});

app.get("/iphone/:product_id", async (req, res) => {
  const { product_id } = req.params;
  try {
    const [table] = await db.query(queries.showRowQuery, [product_id]);
    res.send(table[0]);
  } catch (err) {
    console.log(err.message);
    res.status(500).send("Something went wrong on the server.");
  }
});

app.get("/admin/clearTables", async (req, res) => {
  const truncateCommands = [
    "TRUNCATE TABLE products",
    "TRUNCATE TABLE product_description",
    "TRUNCATE TABLE orders",
    "TRUNCATE TABLE users",
    "TRUNCATE TABLE product_price",
  ];
  try {
    await db.query("SET FOREIGN_KEY_CHECKS = 0");
    for (const command of truncateCommands) {
      await db.query(command);
    }
    res.json({ success: true, message: "all tables cleared" });
  } catch (err) {
    console.log(err.message);
    res.status(500).send("Something went wrong on the server.");
  }
});

app.listen(port, () => console.log(`server running on port http://localhost:${port}`));
