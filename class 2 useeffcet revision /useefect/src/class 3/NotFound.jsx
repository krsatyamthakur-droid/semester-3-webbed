import React from "react";
import { Link } from "react-router-dom";

// Example 5: the "*" route catches any URL that matched nothing above
const NotFound = () => {
  return (
    <div>
      <h2>404 - Page not found</h2>
      <Link to="/">Go to home</Link>
    </div>
  );
};

export default NotFound;
