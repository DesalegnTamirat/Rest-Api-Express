// === ===  Question 1 === ===
// >---> >---> connecting to database <---< <---<
import mysql from "mysql2/promise";

export async function connectDB() {
  try {
    const connection = await mysql.createConnection({
      host: "localhost",
      user: "myDBuser",
      password: "1",
      database: "myDB",
    });

    console.log("Database successfully connected");
    return connection;
  } catch (err) {
    console.log(err.message);
  }
}
