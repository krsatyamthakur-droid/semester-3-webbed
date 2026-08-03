import React from "react";
import { useNavigate } from "react-router-dom";

// Example 4: moving between pages with code instead of a <Link>
const Contact = () => {
  const navigate = useNavigate();

  function handleSubmit(e) {
    e.preventDefault();
    // pretend we saved the form, then send the user back home
    navigate("/");
  }

  return (
    <div>
      <h2>Contact</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" placeholder="your message" />
        <button type="submit">Send</button>
      </form>

      <button onClick={() => navigate(-1)}>Go back</button>
    </div>
  );
};

export default Contact;
