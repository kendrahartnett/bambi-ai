![Learning exercise](https://img.shields.io/badge/Learning-exercise-yellow)
# Bambi-AI
### Your AI-powered copilot for the web.

![React](https://img.shields.io/badge/React-19-61DAFB)
![Node.js](https://img.shields.io/badge/Node.js-Express-green)
![MongoDB](https://img.shields.io/badge/Database-MongoDB-green)
![Redux Toolkit](https://img.shields.io/badge/Redux_Toolkit-764ABC?logo=redux)
![Ollama](https://img.shields.io/badge/AI-Ollama-black)


![Bambi-AI Home](/img/bambi-ai-homepage.png)

--- 

## Overview

Bambi-AI is a full-stack AI chat application built using **MongoDB, Express.js, React, Node.js**, and **Redux Toolkit**. The application provides a clean, responsive interface for communicating with locally hosted AI models through **Ollama**.

Users can select an AI model, submit prompts, review previous conversations, save favorite responses, and manage their chat history—all within an intuitive interface designed for speed and usability.

Whether you're experimenting with local LLMs or looking for a customizable AI frontend, Bambi-AI provides a solid foundation for building AI-powered applications.

---

## Features

- 🤖 Connect to locally hosted **Ollama** language models
- 💬 Modern conversational chat interface
- 🧠 Switch between available AI models
- ❤️ Save favorite AI responses
- 🕘 View previous conversation history
- 🔍 Search saved conversations and favorites
- 📋 Copy AI responses to your clipboard
- ⚡ Redux Toolkit state management
- 🧩 Modular MERN architecture for future expansion

---

## Tech Stack

### Frontend

- React
- Redux Toolkit
- React Router
- Axios
- CSS

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose

### AI Integration

- Ollama

### Development Tools

- Git
- GitHub
- npm

---


## Screenshots

### Home

![Home Screen](img/bambi-ai-homepage.png)

### Chat Interface

![Chat Interface](img/bambi-ai-chat.png)


### Conversation History

![Chat Interface](img/bambi-ai-responses.png)


### Favorites

![Chat Interface](img/bambi-ai-saved-favs.png)


---

## Project Structure

```text
bambi-ai/

├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── redux/
│   │   ├── App.jsx
│   │   ├── Homepage.jsx
│   │   └── main.jsx
│   ├── .env.example
│   └── package.json
│
├── server/
│   ├── answers/
│   ├── chatCompletion.js
│   ├── index.js
│   ├── .env.example
│   └── package.json
│
├── images/
├── LICENSE
└── README.md
```

---

## Getting Started

### Prerequisites

Before running the project, install:

- Node.js
- MongoDB
- Ollama

---

## Installation

Clone the repository.

```bash
git clone https://github.com/YOUR_USERNAME/bambi-ai.git

cd bambi-ai
```

### Install the frontend & backend

```bash
cd client
npm install

cd ../server
npm install
```

---

## Environment Variables

Create `.env` files inside both the **client** and **server** directories using the provided example files.

### Client

```bash
cp .env.example .env
```

```env
VITE_PORT=3000
VITE_OLLAMA_API_URL=http://localhost:11434/api/generate
VITE_NODE_API=http://localhost:8000
```

### Server

```bash
cp .env.example .env
```

```env
EXPRESS_PORT=8000
MONGODB_URL=mongodb://localhost:27017/bambi-ai
OLLAMA_API=http://localhost:11434/api/generate
```

---

## Running the Application

Start the backend.

```bash
cd server

npm run dev
```

In another terminal, start the frontend.

```bash
cd client

npm run dev
```

The application will be available at

```
http://localhost:3000
```

---

## Usage

Once both servers are running, open your browser and navigate to:

http://localhost:3000

From the application you can:

- Select an available Ollama model
- Submit prompts or questions
- Receive AI-generated responses
- Continue conversations
- Save favorite responses
- Browse previous chats
- Search conversation history

---
## Architecture

```text
User
   │
   ▼
React Frontend
   │
Axios Requests
   │
Express API
   │
Ollama
   │
AI Response
   │
MongoDB
```
---

## Future Improvements

- Responsive design for desktop and mobile
- Theme customization
- Multi-model conversations
- User authentication
- Streaming AI responses
- Conversation organization
- Export chat history
- Markdown rendering
- Image generation support
- Docker support
- Unit and integration testing

---

## Contributing

Contributions are welcome.

If you would like to improve Bambi-AI:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Open a Pull Request

---

## License

See the LICENSE file for additional information.

---

## Author

**Kendra Anne Hartnett**

GitHub: [**@kendrahartnett**](https://github.kendrahartnett)

---

Built with ❤️ using React, Express, MongoDB, Node.js, Redux Toolkit, and Ollama.
