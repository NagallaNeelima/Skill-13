import { useEffect, useState } from "react";

function App() {
  const [msg, setMsg] = useState("");

  useEffect(() => {
    fetch("http://localhost:8081/api/hello")
      .then(res => res.text())
      .then(data => setMsg(data));
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h1>Student App</h1>
      <h2>{msg}</h2>
    </div>
  );
}

export default App;