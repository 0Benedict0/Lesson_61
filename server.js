import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import pug from "pug";
import ejs from "ejs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, "public")));

app.set("views", path.join(__dirname, "views"));


app.engine("pug", pug.__express);
app.engine("ejs", ejs.__express);


const users = [
  { id: 1, name: "Alice", email: "alice@mail.com" },
  { id: 2, name: "Bob", email: "bob@mail.com" },
];

const articles = [
  { id: 1, title: "Express Basics", content: "Express — это веб-фреймворк для Node.js" },
  { id: 2, title: "Pug vs EJS", content: "Pug и EJS — это шаблонизаторы для Express" },
];

app.get("/users", (req, res) => {
  res.render("pug/users", { users, title: "User List" });
});

app.get("/users/:userId", (req, res) => {
  const user = users.find(u => u.id == req.params.userId);
  if (!user) return res.status(404).send("User not found");
  res.render("pug/user", { user, title: "User Details" });
});


app.get("/articles", (req, res) => {
  res.render("ejs/articles.ejs", { articles, title: "Articles List" });
});

app.get("/articles/:articleId", (req, res) => {
  const article = articles.find(a => a.id == req.params.articleId);
  if (!article) return res.status(404).send("Article not found");
  res.render("ejs/article.ejs", { article, title: "Article Details" });
});


app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});