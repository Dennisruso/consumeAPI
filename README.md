# API Checkpoint

A React application built with Vite that consumes a REST API to fetch and display a list of users. This project serves as a checkpoint for demonstrating API integration in a modern React setup.

## Description

This application fetches user data from a public API and displays it in a user-friendly interface. It showcases the use of Axios for making HTTP requests, React hooks for state management, and Vite for fast development and building.

## Features

- Fetch user data from an external API
- Display users in a clean, responsive UI
- Error handling for API requests
- Loading states during data fetching
- Modern React development with hooks

## Technologies Used

- **React 19**: Latest version of React for building the user interface
- **Vite**: Fast build tool and development server
- **Axios**: HTTP client for making API requests
- **ESLint**: Code linting for maintaining code quality
- **SWC**: Fast JavaScript/TypeScript compiler used by Vite

## Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/your-username/consumeAPI.git
   cd consumeAPI
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

1. Start the development server:
   ```bash
   npm run dev
   ```

2. Open your browser and navigate to `http://localhost:5173` (or the port shown in the terminal).

3. The application will load and display the list of users fetched from the API.

## Available Scripts

- `npm run dev`: Starts the development server
- `npm run build`: Builds the app for production
- `npm run lint`: Runs ESLint to check for code issues
- `npm run preview`: Previews the production build locally

## API Endpoint

The application consumes data from a placeholder API (e.g., JSONPlaceholder). You can modify the API endpoint in the source code if needed.

## Project Structure

```
consumeAPI/
├── public/
├── src/
│   ├── assets/
│   ├── App.jsx
│   ├── main.jsx
│   ├── index.css
│   └── App.css
├── package.json
├── vite.config.js
├── eslint.config.js
└── README.md
```

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Acknowledgments

- [JSONPlaceholder](https://jsonplaceholder.typicode.com/) for providing the sample API
- [Vite](https://vitejs.dev/) for the amazing build tool
- [React](https://reactjs.org/) for the UI library