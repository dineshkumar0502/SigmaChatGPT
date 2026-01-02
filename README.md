## Overview
**SigmaChatGPT** is a full-stack AI chat application that allows users to interact with an AI-powered chatbot. The app features thread-based conversations, chat history management, and seamless integration with OpenAI's GPT models. It includes a React-based frontend and a Node.js backend for handling API requests, database operations, and AI responses.

## Features
- **Real-time Chat**: Engage in conversations with an AI assistant powered by OpenAI's GPT-4o-mini model.
- **Thread Management**: Create, view, and delete chat threads to organize conversations.
- **Chat History**: Persist and retrieve previous messages within threads.
- **Responsive UI**: Modern, responsive design built with React.
- **Database Integration**: Stores chat threads and messages in MongoDB.
- **OpenAI API Integration**: Generates AI responses via OpenAI API.

## Tech Stack
### Backend
- Node.js, Express.js
- MongoDB, Mongoose
- OpenAI API
- CORS, Dotenv

### Frontend
- React, Vite
- React Markdown
- React Spinners
- UUID
- Rehype Highlight

## Installation
### Prerequisites
- Node.js (v14+)
- MongoDB (local or cloud instance)
- OpenAI API Key

### Backend Setup
```bash
cd Backend
npm install

Create a .env file in the Backend folder:
MONGODB_URI=your_mongodb_connection_string
OPENAI_API_KEY=your_openai_api_key

Start the backend server:

npm start
Backend runs on: http://localhost:8080

Frontend Setup
cd Frontend
npm install
npm run dev
Frontend runs on: http://localhost:5173

Usage

Run both backend and frontend servers.
Open the frontend URL in your browser.
Start a new chat or select an existing thread.
Type messages and view AI responses.
Manage threads and chat history easily.

Project Structure

SigmaChatGPT/
├── Backend/
│   ├── models/Thread.js
│   ├── routes/chat.js
│   ├── utils/openai.js
│   ├── package.json
│   └── server.js
├── Frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── App.jsx
│   │   │   ├── Sidebar.jsx
│   │   │   ├── ChatWindow.jsx
│   │   │   └── MyContext.jsx
│   │   ├── assets/
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
└── README.md

API Endpoints

GET /api/thread – Get all chat threads.

GET /api/thread/:threadId – Get messages for a specific thread.

POST /api/chat – Send message and receive AI response.

DELETE /api/thread/:threadId – Delete a specific thread.