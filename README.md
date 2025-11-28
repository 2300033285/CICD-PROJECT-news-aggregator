# Nova Feed - News Aggregator

A full-stack news aggregator application with a React frontend and Spring Boot backend.

## Project Structure

```
monorepo/
├── frontend/          # React + Vite frontend application
├── backend/           # Spring Boot backend API
├── package.json       # Root npm configuration
└── README.md          # This file
```

## Prerequisites

- **Frontend**: Node.js 16+ and npm 8+
- **Backend**: Java 11+ and Maven 3.6+

## Getting Started

### Development Mode

Run both frontend and backend concurrently:

```bash
npm install
npm run dev
```

Or run them separately:

```bash
# Terminal 1 - Frontend
npm run dev:frontend

# Terminal 2 - Backend
npm run dev:backend
```

### Building for Production

```bash
npm run build
```

This will build both the frontend and backend.

### Running Tests

```bash
npm test
```

## Frontend

- Located in `/frontend`
- Built with React, Vite, and Tailwind CSS
- Runs on `http://localhost:5173` (default Vite port)

**Frontend Setup:**
```bash
cd frontend
npm install
npm run dev
```

## Backend

- Located in `/backend`
- Built with Spring Boot and Maven
- Runs on `http://localhost:8080` (default Spring Boot port)

**Backend Setup:**
```bash
cd backend
mvn spring-boot:run
```

## API Integration

The frontend is configured to communicate with the backend API. Update the API base URL in `frontend/src/api/client.js` if needed.

## Contributing

1. Create a feature branch from `main`
2. Make your changes
3. Test thoroughly
4. Submit a pull request

## License

MIT
