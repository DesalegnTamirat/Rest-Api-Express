// => query for creating <=products>= table
const productsQuery = `
    CREATE TABLE IF NOT EXISTS products(
      product_id INT AUTO_INCREMENT PRIMARY KEY,
      product_url VARCHAR(255) NOT NULL,
      product_name VARCHAR(255) NOT NULL
    )`;

// => query for creating <=users>= table
const usersQuery = `
    CREATE TABLE IF NOT EXISTS users(
      user_id INT AUTO_INCREMENT PRIMARY KEY,
      user_name VARCHAR(255) NOT NULL,
      user_password VARCHAR(255) NOT NULL
    )`;

// => query for creating <=products_description>= table
const productDescriptionQuery = `
    CREATE TABLE IF NOT EXISTS product_description(
      description_id INT AUTO_INCREMENT PRIMARY KEY,
      product_id INT,
      product_brief_description VARCHAR(255) NOT NULL,
      product_full_description TEXT NOT NULL,
      product_img VARCHAR(255) NOT NULL,
      product_link VARCHAR(255) NOT NULL,
      FOREIGN KEY (product_id) REFERENCES products(product_id)
    )`;

// => query for creating <=product_price>= table
const productPriceQuery = `
    CREATE TABLE IF NOT EXISTS product_price(
      price_id INT AUTO_INCREMENT PRIMARY KEY,
      product_id INT,
      starting_price DECIMAL NOT NULL,
      price_range VARCHAR(255) NOT NULL,
      FOREIGN KEY (product_id) REFERENCES products(product_id)
    )`;

// => query for creating <=orders>= table
const ordersQuery = `
    CREATE TABLE IF NOT EXISTS orders(
      order_id INT AUTO_INCREMENT PRIMARY KEY,
      product_id INT,
      user_id INT,
      FOREIGN KEY (product_id) REFERENCES products(product_id),
      FOREIGN KEY (user_id) REFERENCES users(user_id)
    )`;

// => inserting query for <=products>= table
const insertProductsQuery = `
    INSERT INTO 
    products(product_name, product_url)
    VALUES (?, ?)`;

// => inserting query for <=users>= table
const insertUsersQuery = `
    INSERT INTO 
    users(user_name, user_password)
    VALUES (?, ?)`;

// => inserting query for <=product_description>= table
const insertProductDescriptionQuery = `
    INSERT INTO
    product_description( product_id, 
                        product_brief_description, 
                        product_full_description, 
                        product_img, product_link)
    VALUES (?, ?, ?, ?, ?)`;

// => inserting query for <=product_price>= table
const insertProductPriceQuery = `
    INSERT INTO
    product_price(product_id, 
                  starting_price, price_range)
    VALUES (?, ?, ?)`;

// => inserting query for <=orders>= table
const insertOrdersQuery = `
    INSERT INTO
    orders(product_id, user_id)
    VALUES (?, ?)`;

// <>-<> Showing all data Query <>-<>
// <>-<> Showing all data Query <>-<>
const showTablesQuery = `
  SELECT 
    products.product_id,
    products.product_name,
    products.product_url,

    product_description.description_id,
    product_description.product_brief_description,
    product_description.product_full_description,
    product_description.product_img,
    product_description.product_link,

    product_price.price_id,
    product_price.starting_price,
    product_price.price_range,

    users.user_id,
    users.user_name,
    users.user_password,

    orders.order_id
  
  FROM products
    LEFT JOIN product_description 
      ON products.product_id = product_description.product_id
    LEFT JOIN product_price 
      ON products.product_id = product_price.product_id
    LEFT JOIN orders 
      ON products.product_id = orders.product_id
    LEFT JOIN users 
      ON orders.user_id = users.user_id
`;
const showRowQuery = `
  SELECT 
    products.product_id,
    products.product_name,
    products.product_url,

    product_description.description_id,
    product_description.product_brief_description,
    product_description.product_full_description,
    product_description.product_img,
    product_description.product_link,

    product_price.price_id,
    product_price.starting_price,
    product_price.price_range,

    users.user_id,
    users.user_name,
    users.user_password,

    orders.order_id
  
  FROM products
    LEFT JOIN product_description 
      ON products.product_id = product_description.product_id
    LEFT JOIN product_price 
      ON products.product_id = product_price.product_id
    LEFT JOIN orders 
      ON products.product_id = orders.product_id
    LEFT JOIN users 
      ON orders.user_id = users.user_id
    WHERE products.product_id = ?
`;

const deleteProductsQuery = `
    TRUNCATE TABLE products;
    TRUNCATE TABLE product_description;
    TRUNCATE TABLE product_price;
    TRUNCATE TABLE orders;
    TRUNCATE TABLE users;
`;

// => default exporting
export default {
  productsQuery,
  usersQuery,
  productDescriptionQuery,
  productPriceQuery,
  ordersQuery,
  insertProductsQuery,
  insertProductDescriptionQuery,
  insertUsersQuery,
  insertProductPriceQuery,
  insertOrdersQuery,
  showTablesQuery,
  showRowQuery,
  deleteProductsQuery
};
