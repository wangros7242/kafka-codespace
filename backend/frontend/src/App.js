import React, { useState } from "react";
import axios from "axios";

function App() {
  const [topic, setTopic] = useState("test");
  const [message, setMessage] = useState("");
  const [response, setResponse] = useState(null);

  const sendMessage = async () => {
    try {
      const res = await axios.post(
        `${process.env.REACT_APP_API_URL}/send/${topic}?message=${message}`
      );
      setResponse(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Kafka Message Sender</h1>
      <input
        value={topic}
        onChange={(e) => setTopic(e.target.value)}
        placeholder="Kafka topic"
      />
      <br /><br />
      <input
        value={message}
        onChange={(e) => setMessage(e.target.value)}
        placeholder="Message"
      />
      <br /><br />
      <button onClick={sendMessage}>Send Message</button>
      {response && <pre>{JSON.stringify(response, null, 2)}</pre>}
    </div>
  );
}

export default App;
