# 📱 Product Backend API

This project provides a simple backend API for managing product, user, order, and pricing data using **Node.js/Express** and **MySQL**. It includes routes for database initialization, data entry via a form, and data retrieval.

## 🚀 Getting Started

### Prerequisites

* Node.js (LTS recommended)
* MySQL or MariaDB Database Server
* Credentials for connecting to the database

### Installation

1.  **Clone the Repository:**
    ```bash
    git clone [YOUR_REPO_URL]
    cd product-backend-api
    ```

2.  **Install Dependencies:**
    ```bash
    npm install express cors mysql2
    # Ensure you have the necessary utility files (e.g., db.js, query.js)
    ```

3.  **Configure Database:**
    Ensure your database connection details are correctly configured in `./utilities/db.js` (or wherever your `connectDB` function resides).

4.  **Run the Server:**
    ```bash
    node server.js 
    # The server will run on http://localhost:1234
    ```

---

## 🗺 API Endpoints

The API documentation is accessible on the home page when the server is running.

| Method | Path | Description | Access |
| :--- | :--- | :--- | :--- |
| **GET** | `/` | Serves the **API Documentation** (`index.html`). | Public |
| **GET** | `/install` | Creates all necessary MySQL tables (`products`, `users`, `orders`, etc.). | Utility |
| **GET** | `/form` | Serves the HTML form for **adding a new product**. | Public |
| **POST** | `/add-product` | Inserts a new product into the database and creates corresponding user and order records. | Data Entry |
| **GET** | `/iphone` | Retrieves **all product data** from the database tables. | Public |
| **GET** | `/iphone/:product_id` | Retrieves a **single product** based on its ID. | Public |
| **GET** | `/admin/clearTables` | **DANGEROUS**: Truncates (empties) all core tables (`products`, `users`, `orders`, etc.). | Admin |

### Example GET Requests (Clickable)

You can view the raw JSON response by clicking these links in your browser after the server is running:

* **Initialize Database:** `http://localhost:1234/install`
* **View All Products:** `http://localhost:1234/iphone`
* **View Product ID 1:** `http://localhost:1234/iphone/1`
* **Clear Tables (Admin):** `http://localhost:1234/admin/clearTables`

---

## 📥 Data Entry Details

The `/add-product` endpoint expects data via an HTML form submission (`application/x-www-form-urlencoded`).

| Parameter | Description | Table(s) |
| :--- | :--- | :--- |
| `product_name` | Name of the product. | `products` |
| `product_url` | A unique URL/slug for the product. | `products` |
| `user_name` | Name for the new user record. | `users` |
| `user_password` | Password for the new user record. | `users` |
| `starting_price` | Numeric starting price (e.g., `999.99`). | `product_price` |
| `price_range` | Text description of the price range. | `product_price` |
| `product_brief_description` | Short summary. | `product_description` |
| `product_description` | Full product details. | `product_description` |
| `product_img` | URL of the product image. | `product_description` |
| `product_link` | External purchase link. | `product_description` |