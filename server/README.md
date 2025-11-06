Blog Platform (server)
----------------------
API endpoints:
- POST /api/auth/register
- POST /api/auth/login
- GET /api/posts
- POST /api/posts (auth)
- GET /api/posts/:id
- PUT /api/posts/:id (auth, author only)
- DELETE /api/posts/:id (auth, author only)
- GET /api/comments/:postId
- POST /api/comments/:postId (auth)
- DELETE /api/comments/:id (auth, author only)

Use .env to set MONGO_URI and JWT_SECRET.
