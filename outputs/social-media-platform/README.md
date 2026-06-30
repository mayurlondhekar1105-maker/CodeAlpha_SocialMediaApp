# LinkNest Mini Social Media Platform

LinkNest is a mini full-stack social media app built with HTML, CSS, JavaScript, Node.js, and a local JSON database.

## Features

- User profiles with avatar initials, username, bio, post count, follower count, and following count
- Create new user profiles
- Create posts as the selected active user
- Comment on posts
- Like and unlike posts
- Follow and unfollow other users
- Local database stored in `data/db.json`

## Run the Project

```bash
npm start
```

No install is needed. Then open `http://localhost:3000`.

## Project Structure

```text
social-media-platform/
  data/db.json
  public/app.js
  public/index.html
  public/styles.css
  package.json
  server.js
```

## API Routes

- `GET /api/users`
- `GET /api/follows`
- `GET /api/users/:id`
- `POST /api/users`
- `GET /api/posts`
- `POST /api/posts`
- `POST /api/posts/:id/comments`
- `POST /api/posts/:id/like`
- `POST /api/users/:id/follow`
