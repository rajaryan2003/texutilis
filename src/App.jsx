import "./App.css";
import Navbar from "./components/Navbar";
import TextForm from "./components/TextForm";
import Alert from "./components/Alert";
import React, { useState } from "react";

function App() {
  // State for Dark/Light mode
  const [mode, setMode] = useState("light");
  // State for displaying alerts
  const [alert, setAlert] = useState(null);

  // Helper method to show alert messages
  const showAlert = (message, type) => {
    setAlert({
      msg: message,
      type: type,
    });
    // Automatically clear alert after 1.5 seconds
    setTimeout(() => {
      setAlert(null);
    }, 1500);
  };

  // Toggle Dark Mode and update body background color
  const toggleMode = () => {
    if (mode === "light") {
      setMode("dark");
      document.body.style.backgroundColor = "#042743";
      showAlert("Dark mode has been enabled", "success");
    } else {
      setMode("light");
      document.body.style.backgroundColor = "white";
      showAlert("Light mode has been enabled", "success");
    }
  };

  return (
    <>
      {/* Navbar receives mode and toggle function to control theme */}
      <Navbar title="TextUtils" mode={mode} toggleMode={toggleMode} />

      {/* Alert component displays temporary messages */}
      <Alert alert={alert} />

      <div className="container my-3">
        {/* Main TextForm component with specific heading and alert capability */}
        <TextForm
          showAlert={showAlert}
          heading="Try TextUtils - Word Counter, Character Counter, Remove extra spaces"
          mode={mode}
        />
      </div>
    </>
  );
}

export default App;
