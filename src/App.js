import React, { useState } from "react";
import Profile from "./Profile";

function App() {
  const [user] = useState({
    name: "Mayra",
    age: 22,
  });

  return (
    <div>
      <h1>Debugging Checkpoint</h1>

      <Profile name={user.name} age={user.age} />
    </div>
  );
}

export default App;
