import { useState } from "react";
import Login from "./components/Login";
import Chat from "./components/Chat";

export default function App() {
  const [token, setToken] = useState(null);

  return token ? <Chat token={token} /> : <Login onLogin={setToken} />;
}
