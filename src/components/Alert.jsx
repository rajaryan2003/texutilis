import React from "react";

// Alert component for displaying feedback messages to the user
function Alert(props) {
  // Helper to capitalize the first letter of the alert type (e.g., success -> Success)
  const capitalize = (word) => {
    const lower = word.toLowerCase();
    return lower.charAt(0).toUpperCase() + lower.slice(1);
  };
  return (
    // Short-circuit logic: If props.alert is null, nothing renders.
    // Using && ensures the JSX is only evaluated if props.alert exists.
    props.alert && (
      <div
        className={`alert alert-${props.alert.type} alert-dismissible fade show`}
        role="alert"
      >
        <strong>{capitalize(props.alert.type)}</strong>: {props.alert.msg}
      </div>
    )
  );
}

export default Alert;
