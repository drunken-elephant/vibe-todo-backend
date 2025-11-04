# Todo Backend

A Node.js backend API for a Todo application.

## Setup

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory:
```
PORT=5000
MONGODB_URI=mongodb://localhost:27017/todo
```

3. Run the development server:
```bash
npm run dev
```

4. Run the production server:
```bash
npm start
```

## Project Structure

```
todo-backend/
├── src/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   └── middleware/
├── index.js
├── package.json
└── README.md
```

## Technologies

- Node.js
- Express.js
- MongoDB (Mongoose)
- dotenv


