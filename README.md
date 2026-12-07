<div align="center">

# 📸 Mini Post Gallery

**A full-stack image feed where you upload a photo, add a caption, and watch it appear in a clean, consistent gallery.**

[![Live Demo](https://img.shields.io/badge/Live%20Demo-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://mini-post-gallery.vercel.app/feed)
[![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-47A248?style=for-the-badge&logo=mongodb&logoColor=white)](https://www.mongodb.com/atlas)

[**View Live Demo**](https://mini-post-gallery.vercel.app/feed) · [**Report a Bug**](https://github.com/PranjalP-24/Mini-Post-Gallery/issues) · [**Request a Feature**](https://github.com/PranjalP-24/Mini-Post-Gallery/issues)

</div>

---

## ✨ Overview

Mini Post Gallery is my first full-stack project. Users can create a post by uploading an image with a caption. The image is uploaded to **ImageKit**, the post is saved in **MongoDB**, and the feed displays every post in a uniform card layout.

> ⏳ **Heads up:** the backend runs on a free Render instance that sleeps when idle. The first request after a break can take 30–60 seconds to wake up.

## 🖼️ Preview
![Home Page Preview](./screenshots/homePage.png)
![Feed Preview](./screenshots/feed.png)

## 🚀 Features

- 📤 **Create posts** with an image and a caption
- ☁️ **Cloud image storage** using ImageKit (images are not stored on the server)
- 🗄️ **Persistent data** in MongoDB Atlas
- 🧱 **Consistent feed UI**: every image fits the same 4:3 box using `aspect-ratio` and `object-fit: cover`
- 🔒 **Secure configuration**: secrets live in environment variables, never in the repo
- 🌐 **Deployed** with the frontend on Vercel and the backend on Render

## 🛠️ Tech Stack

| Layer | Technologies |
| --- | --- |
| **Frontend** | React, Vite, Axios, CSS |
| **Backend** | Node.js, Express, Multer, CORS, dotenv |
| **Database** | MongoDB Atlas |
| **Image Storage** | ImageKit |
| **Deployment** | Vercel (frontend), Render (backend) |

## 📁 Project Structure

```
Mini-Post-Gallery/
├── Backend/
│   ├── src/
│   │   ├── db/               # MongoDB connection
│   │   ├── models/           # Mongoose models
│   │   ├── services/         # ImageKit upload service
│   │   └── app.js            # Express app and routes
│   ├── server.js             # Server entry point
│   ├── .env.example
│   └── package.json
├── Frontend/
│   ├── src/
│   │   ├── pages/            # Home, CreatePost, Feed
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── vercel.json           # SPA rewrite for refreshes on /feed
│   └── package.json
└── README.md
```

## ⚙️ Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) v18 or higher
- A [MongoDB Atlas](https://www.mongodb.com/atlas) cluster and connection string
- An [ImageKit](https://imagekit.io/) account and private key

### 1. Clone the repository

```bash
git clone https://github.com/PranjalP-24/Mini-Post-Gallery.git
cd Mini-Post-Gallery
```

### 2. Set up the backend

```bash
cd Backend
npm install
```

Create a `.env` file in the `Backend` folder (use `.env.example` as a template):

```env
MONGO_URI=your_mongodb_connection_string
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
```

Start the server:

```bash
npx nodemon server.js
```

The API runs at `http://localhost:3000`.

### 3. Set up the frontend

Open a second terminal:

```bash
cd Frontend
npm install
```

Create a `.env` file in the `Frontend` folder:

```env
VITE_API_URL=http://localhost:3000
```

Start the dev server:

```bash
npm run dev
```

The app runs at `http://localhost:5173`.

## 🔐 Environment Variables

| Variable | Where | Description |
| --- | --- | --- |
| `MONGO_URI` | Backend | MongoDB Atlas connection string |
| `IMAGEKIT_PRIVATE_KEY` | Backend | ImageKit private API key |
| `FRONTEND_URL` | Backend (production) | Deployed frontend URL, used for CORS |
| `PORT` | Backend (optional) | Server port, defaults to `3000` |
| `VITE_API_URL` | Frontend | Base URL of the backend API |

## 🔌 API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/posts` | Fetch all posts |
| `POST` | `/create-post` | Create a post (multipart form with `image` and `caption`) |

## ☁️ Deployment

- **Backend:** deployed on [Render](https://render.com/) with root directory `Backend`, build command `npm install`, and start command `npm start`.
- **Frontend:** deployed on [Vercel](https://vercel.com/) with root directory `Frontend` and the `VITE_API_URL` variable pointing to the Render URL.

Both platforms redeploy automatically on every push to `main`.

## 📚 What I Learned

- Building a REST API with Express and connecting it to MongoDB Atlas
- Handling file uploads with Multer and storing images in ImageKit
- Connecting a React frontend to a backend with Axios
- Using environment variables to keep secrets out of version control
- Fixing CORS issues between two deployed services
- Deploying a full-stack app from a single GitHub monorepo

## 🔮 Future Improvements

- [ ] User authentication
- [ ] Likes and comments
- [ ] Delete and edit posts
- [ ] Pagination or infinite scroll
- [ ] Client-side image compression before upload

## 👤 Author

**Pranjal Pandey**

- GitHub: [@PranjalP-24](https://github.com/PranjalP-24)

---

<div align="center">

⭐ If you like this project, consider giving it a star!

</div>
