import "dotenv/config";
import neo4j from "neo4j-driver";

const uri = process.env.DB_URL;
const username = process.env.USER_NAME;
const password = process.env.PASSWORD;

if (!uri || !username || !password) {
  throw new Error("Missing CognoDB environment variables");
}

const driver = neo4j.driver(
  uri,
  neo4j.auth.basic(username, password)
);

export default driver;