import sql from "better-sqlite3";

const db = sql("meals.db");

export default function getMealDetails(slug) {
  return db.prepare("SELECT * FROM meals WHERE slug = ?").get(slug);
}