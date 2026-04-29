import React, { useState } from "react";

// This is a Hook is a special function that lets you
// “hook into” React features. For example, useState is a Hook
// that lets you add React state to function components.

const Button = () => {
  const [clicks, setClicks] = useState(0);

  // The const declaration declares block-scoped local variables.
  // The value of a constant can't be changed through reassignment
  // using the assignment operator, but if a constant is an object,
  // its properties can be added, updated, or removed.

  const handleClick = () => {
    setClicks(clicks + 1);
  };

  // the handleClick function will be executed when the button is clicked.
  // This approach is simple and commonly used in traditional HTML documents.

  return (
    <div>
      <button onClick={handleClick}>Click Me</button>
      <p>Number of Clicks: {clicks}</p>
    </div>
  );

  // The return statement ends function execution and specifies
  // a value to be returned to the function caller.
};

export default Button;

// The export statement is used when creating JavaScript modules
// to export objects, functions, and variables from the module
// so they can be used by other programs with the help of the import statements.
