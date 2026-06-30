const express = require("express");
const fs = require("fs/promises");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;
const DB_PATH = path.join(__dirname, "data", "db.json");

app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

async function readDb() {
  const file = await fs.readFile(DB_PATH, "utf8");
  return JSON.parse(file);
}

async function writeDb(db) {
  await fs.writeFile(DB_PATH, JSON.stringify(db, null, 2));
}

function nextId(items) {
  return items.length ? Math.max(...items.map((item) => item.id)) + 1 : 1;
}

function publicUser(user, db) {
  const followers = db.follows.filter((follow) => follow.followingId === user.id).length;
  const following = db.follows.filter((follow) => follow.followerId === user.id).length;
  const posts = db.posts.filter((post) => post.userId === user.id).length;
  return { ...user, followers, following, posts };
}

function postView(post, db) {
  const user = db.users.find((item) => item.id === post.userId);
  const comments = db.comments
    .filter((comment) => comment.postId === post.id)
    .map((comment) => ({
      ...comment,
      user: db.users.find((item) => item.id === comment.userId)
    }));

  return { ...post, user, comments, likeCount: post.likes.length };
}

app.get("/api/users", async (_req, res) => {
  const db = await readDb();
  res.json(db.users.map((user) => publicUser(user, db)));
});

app.get("/api/follows", async (_req, res) => {
  const db = await readDb();
  res.json(db.follows);
});

app.get("/api/users/:id", async (req, res) => {
  const db = await readDb();
  const user = db.users.find((item) => item.id === Number(req.params.id));
  if (!user) return res.status(404).json({ message: "User not found" });

  res.json({
    ...publicUser(user, db),
    userPosts: db.posts.filter((post) => post.userId === user.id).map((post) => postView(post, db))
  });
});

app.post("/api/users", async (req, res) => {
  const db = await readDb();
  const name = String(req.body.name || "").trim();
  const username = String(req.body.username || "").trim().toLowerCase();
  const bio = String(req.body.bio || "").trim();

  if (!name || !username) return res.status(400).json({ message: "Name and username are required" });
  if (db.users.some((user) => user.username === username)) {
    return res.status(409).json({ message: "Username already exists" });
  }

  const user = {
    id: nextId(db.users),
    name,
    username,
    bio,
    avatar: name.split(" ").map((part) => part[0]).join("").slice(0, 2).toUpperCase()
  };

  db.users.push(user);
  await writeDb(db);
  res.status(201).json(publicUser(user, db));
});

app.get("/api/posts", async (_req, res) => {
  const db = await readDb();
  const posts = db.posts
    .slice()
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .map((post) => postView(post, db));
  res.json(posts);
});

app.post("/api/posts", async (req, res) => {
  const db = await readDb();
  const userId = Number(req.body.userId);
  const content = String(req.body.content || "").trim();

  if (!db.users.some((user) => user.id === userId)) return res.status(400).json({ message: "Valid user is required" });
  if (!content) return res.status(400).json({ message: "Post content is required" });

  const post = { id: nextId(db.posts), userId, content, createdAt: new Date().toISOString(), likes: [] };
  db.posts.push(post);
  await writeDb(db);
  res.status(201).json(postView(post, db));
});

app.post("/api/posts/:id/comments", async (req, res) => {
  const db = await readDb();
  const postId = Number(req.params.id);
  const userId = Number(req.body.userId);
  const text = String(req.body.text || "").trim();

  if (!db.posts.some((post) => post.id === postId)) return res.status(404).json({ message: "Post not found" });
  if (!db.users.some((user) => user.id === userId) || !text) {
    return res.status(400).json({ message: "Valid user and comment text are required" });
  }

  const comment = { id: nextId(db.comments), postId, userId, text, createdAt: new Date().toISOString() };
  db.comments.push(comment);
  await writeDb(db);
  res.status(201).json({ ...comment, user: db.users.find((user) => user.id === userId) });
});

app.post("/api/posts/:id/like", async (req, res) => {
  const db = await readDb();
  const post = db.posts.find((item) => item.id === Number(req.params.id));
  const userId = Number(req.body.userId);

  if (!post || !db.users.some((user) => user.id === userId)) {
    return res.status(400).json({ message: "Valid post and user are required" });
  }

  post.likes = post.likes.includes(userId) ? post.likes.filter((id) => id !== userId) : [...post.likes, userId];
  await writeDb(db);
  res.json(postView(post, db));
});

app.post("/api/users/:id/follow", async (req, res) => {
  const db = await readDb();
  const followerId = Number(req.body.followerId);
  const followingId = Number(req.params.id);

  if (followerId === followingId) return res.status(400).json({ message: "Users cannot follow themselves" });
  if (!db.users.some((user) => user.id === followerId) || !db.users.some((user) => user.id === followingId)) {
    return res.status(400).json({ message: "Valid follower and profile are required" });
  }

  const existing = db.follows.find((follow) => follow.followerId === followerId && follow.followingId === followingId);
  db.follows = existing
    ? db.follows.filter((follow) => !(follow.followerId === followerId && follow.followingId === followingId))
    : [...db.follows, { followerId, followingId }];

  await writeDb(db);
  const user = db.users.find((item) => item.id === followingId);
  res.json(publicUser(user, db));
});

app.listen(PORT, () => {
  console.log(`Mini social media app running at http://localhost:${PORT}`);
});
