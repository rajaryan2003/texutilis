# TextUtils React Application

TextUtils is a React-based utility application that allows you to manipulate and analyze text efficiently. It provides features like converting text to uppercase/lowercase, removing extra spaces, and copying text to the clipboard. It also includes a word counter and reading time estimator, along with a dark mode for better user experience.

## Features

- **Text Transformation**: Easily convert text to **Uppercase** or **Lowercase**.
- **Text Cleaning**: Button to **Remove Extra Spaces** from your text (removes leading/trailing and duplicate inner spaces).
- **Clipboard Support**: Copy the processed text to your clipboard with a single click.
- **Text Analysis**:
  - Real-time **Word Count**.
  - Real-time **Character Count**.
  - **Reading Time** estimator (based on average reading speed).
- **Dark Mode**: Fully supported dark/light theme toggle for comfortable viewing.
- **Alert System**: dismissible feedback alerts for user actions (e.g., "Text Copied!", "Converted to Uppercase!").

## Tech Stack

- **React.js**: Front-end component library.
- **Bootstrap 5**: For responsive styling and UI components.
- **Vite**: Fast build tool and development server.

## Getting Started

To run this project locally, follow these steps:

1.  **Clone the repository** (if applicable) or download the source code.
2.  **Navigate to the project directory**:
    ```bash
    cd TextUtilis
    ```
3.  **Install dependencies**:
    ```bash
    npm install
    ```
4.  **Start the development server**:
    ```bash
    npm run dev
    ```
5.  Open your browser and navigate to the local URL (usually `http://localhost:5173/`).

## Project Structure

- `src/App.jsx`: Main application component, manages state (dark mode, alerts).
- `src/components/`:
  - `Navbar.jsx`: Responsive navigation bar with theme toggle.
  - `TextForm.jsx`: Main text area and logic for text transformation.
  - `Alert.jsx`: Component for displaying feedback messages.
- `src/main.jsx`: Entry point of the React application.

## Learning Highlights

This project demonstrates several core React concepts:

- **Props**: Passing data between components (e.g., `mode`, `showAlert`).
- **State (`useState`)**: Managing application state for text, theme, and alerts.
- **Events**: Handling user interactions (clicks, text input variables).
- **Conditional Rendering**: Displaying alerts and changing styles based on state.
- **Regex**: Using regular expressions for text logic (e.g., splitting words, finding spaces).

---

Created with ❤️ using React.
