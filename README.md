 # Welcome to Bambi-AI

![alt text](image.png)







Welcome to **Bambi-AI**, an open-source, full stack AI web application built using the MERN (MongoDB, Express, React, Node.js) stack and Redux Toolkit for state management. Bambi-AI is designed to provide a user-friendly interface for interacting with AI models, particularly those from Ollama. This project integrates cutting-edge AI technologies into a modern web application, offering users the ability to select an AI model, ask questions or prompts, manage their interactions, and save important responses.

## Features


- **AI Model Selection:** Users can choose from a variety of AI models hosted by Ollama.
- **Interactive UI:** A user-friendly interface for asking questions, receiving responses, and managing interactions.
- **State Management with Redux Toolkit:** Efficient state management to ensure smooth application performance and data flow.
- **Responsive Design:** Ensures accessibility across devices including desktops, tablets, and smartphones.
- **Extensible Architecture:** Designed to be modular, making it easy to add new features or integrations.
- **History and Favorites Management:** Users can view their interaction history, save favorite responses for quick access.
  



## Getting Started

### Prerequisites

Before you start, ensure you have the following installed:

- Node.js (v14+)
- MongoDB
- npm (or yarn)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/yourusername/bambi-ai.git
   cd bambi-ai
   ```

2. **Install dependencies for both frontend and backend:**
   ```bash
   npm install
   # or if you prefer yarn
   yarn install
   ```

3. **Set up environment variables:**
   Create a `.env` file in the root directory of each service (frontend and backend). Refer to the provided `.env.example` files for required variables.

4. **Run the application:**
   Start both the frontend and backend servers:
   ```bash
   npm start  # or yarn start
   ```

### Configuration

- **Environment Variables:** Ensure you have all necessary environment variables set up in your `.env` files, especially for database connections, JWT secret, and other sensitive information.
- **Database:** Make sure MongoDB is running and accessible with the correct connection string.

## Usage

Once the application is running with a server (npm run dev), navigate to `http://localhost:3000` (or whatever port your frontend server is configured to run on) in your browser. You should see the Bambi-AI interface where you can log in or register for an account and start interacting with AI models. Users can select an AI model from Ollama, ask questions, copy responses, and continue interaction seamlessly. The history page allows users to view past interactions, add favorites, and delete entries as needed. There is also a frontend search on the history and saved favorites page so the user can easily find an answer.


## Images

![bambi-ai-homepage](./img/bambi-ai-homepage.png "bambi-ai-homepage")

![alt text](image-2.png)

![alt text](image-3.png)


## License

This project is licensed under the General License - see the [LICENSE](./LICENSE) file for details.

## Contact

For any inquiries or further information, please contact:

- Project Lead: Kendra Hartnett
- GitHub

---

Thank you for checking out Bambi-AI! I hope this project helps simplify and enhance your AI interactions. Happy coding!