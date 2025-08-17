import { useState } from "react";
import { LoginForm } from "./components/LoginForm";
import { Payments } from "./components/Payments";

function App() {
  const [token, setToken] = useState("");

  return (
    <div className="app">
      {!token ? (
        <LoginForm onLogin={setToken} />
      ) : (
        <>
          <button onClick={() => setToken("")}>Logout</button>
          <Payments token={token} />
        </>
      )}
    </div>
  );
}

export default App;
