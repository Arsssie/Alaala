# Alaala

**A little place for memories that last.**

Alaala is a private memory-dump web application where users can create personal or shared memory pages, upload photos, and invite friends to contribute to their collections. It serves as a digital scrapbook where you and your circle can revisit and preserve meaningful moments together.


## Tech Stack

**Frontend**
- React.js
- Vite
- Tailwind CSS
- React Router DOM
- Axios
- Lucide React

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB
- Mongoose

**Third-Party Services**
- Google OAuth 2.0 – Authentication
- Cloudinary – Image storage


### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/)
- npm
- [Git](https://git-scm.com/)
- [MongoDB Atlas](https://www.mongodb.com/atlas)

### 1. Clone the repository

```bash
git clone YOUR_REPOSITORY_URL
```

### 2. Navigate to the project

```bash
cd alaala
```

### 3. Set up the frontend

```bash
cd client
npm install
npm run dev
```

### 4. Set up the backend

Open another terminal:

```bash
cd alaala/server
npm install
npm run dev
```

### 5. Environment Variables

Create a `.env` file inside the `server` directory.

```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

Replace the placeholder with your MongoDB Atlas connection string.


## Project Vision

Alaala aims to provide a nostalgic and personal space for people to collect, share, and revisit memories.

More than just a photo gallery, it is a digital scrapbook for moments worth remembering.

**Your memories, your circle, your story.** 

---

Developed with care and hate for that certain person who deleted our friendship page out of pettiness ♡