import { useEffect, useState } from "react";
import api from "../api/client";

function BackendTest() {
  const [message, setMessage] = useState("");

  useEffect(() => {
    api
      .get("/hello")
      .then((res) => setMessage(res.data))
      .catch((err) => {
        console.error(err);
        setMessage("Error connecting to backend");
      });
  }, []);

  return (
    <div style={{ padding: "20px", fontSize: "18px" }}>
      Backend says: <b>{message}</b>
    </div>
  );
}

export default BackendTest;
