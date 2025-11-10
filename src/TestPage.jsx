import React, { useEffect, useState } from "react";
import App from "./App";

function TestPage() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://fake-json-api.mock.beeceptor.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data))
      .catch((err) => console.error("API error:", err));
  }, []);

  return (
    <div>
      <App />
      {/* Example: Show users data */}
      <pre>{JSON.stringify(users, null, 2)}</pre>
    </div>
  );
}

export default TestPage;
