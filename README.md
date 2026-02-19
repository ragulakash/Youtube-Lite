# YouTube Clone Project 🚀

A professional, feature-rich video platform that integrates YouTube's trending feed with personal video uploads using Cloudinary.

## 🛠️ Tech Stack

| Technology | What it is | Why we used it | How we used it |
| :--- | :--- | :--- | :--- |
| **React + Vite** | Frontend / Build Tool | Fast development, modular components, and optimized production builds. | Unified the UI into a single-page application with a smooth, reactive user experience. |
| **Node.js + Express** | Backend Framework | Scalable, JavaScript-based server environment with a rich middleware ecosystem. | Built a modular API with dedicated routes and controllers for video management and YouTube integration. |
| **MongoDB + Mongoose** | Database / ODM | Flexible NoSQL schema for storing video metadata. | Stores video URLs, titles, and timestamps for user-uploaded content. |
| **Cloudinary** | Cloud Media Storage | Industry standard for video hosting, transformations, and global delivery. | Handles high-performance video storage and ensures persistent access to user uploads. |
| **YouTube Data API v3** | Google API | Direct access to YouTube's massive library of content. | Fetches trending videos and powers the global search functionality. |
| **Axios** | HTTP Client | Simple, promise-based requests for frontend and backend. | Facilitates communication between the React frontend and Express backend, and YouTube API. |

---

## 📂 Feature & Code Locations

Find the logic for key features in these specific files:

### 1. YouTube Integration (Trending & Search)
- **Backend Logic**: [`server/controllers/youtubeController.js`](file:///d:/Intern/Youtube/server/controllers/youtubeController.js)
- **Backend Routes**: [`server/routes/youtubeRoutes.js`](file:///d:/Intern/Youtube/server/routes/youtubeRoutes.js)
- **Frontend Fetching**: [`client/src/App.jsx`](file:///d:/Intern/Youtube/client/src/App.jsx) (see `fetchVideos` and `handleSearch`)

### 2. Video Uploads (Cloudinary)
- **Cloud Config**: [`server/config/cloudinary.js`](file:///d:/Intern/Youtube/server/config/cloudinary.js)
- **Upload Logic**: [`server/controllers/videoController.js`](file:///d:/Intern/Youtube/server/controllers/videoController.js)
- **Frontend Form**: [`client/src/components/UploadForm.jsx`](file:///d:/Intern/Youtube/client/src/components/UploadForm.jsx)

### 3. UI/UX Design
- **Global Styles**: [`client/src/styles/index.css`](file:///d:/Intern/Youtube/client/src/styles/index.css)
- **Logo Component**: [`client/src/components/Logo.jsx`](file:///d:/Intern/Youtube/client/src/components/Logo.jsx)
- **Modal Logic**: [`client/src/App.jsx`](file:///d:/Intern/Youtube/client/src/App.jsx) (managed via `showUploadModal` state)

---

## 🚀 Getting Started

### 1. Environment Variables
Create a `.env` file in the `server/` directory:
```env
PORT=5000
MONGO_URI=your_mongodb_uri
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
GOOGLE_API_KEY=your_youtube_api_key
```

### 2. Installation
```bash
# Backend
cd server
npm install
npm start

# Frontend
cd client
npm install
npm run dev
```

### 3. Access the App
Open [http://localhost:5173/](http://localhost:5173/) in your browser.

---

## 📐 Project Architecture
The project follows a modular **Controller-Route** pattern on the backend and a **Component-based** architecture on the frontend, ensuring the codebase is clean, maintainable, and easy to scale.
