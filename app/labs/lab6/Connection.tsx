"use client";
import { useState } from "react";
import * as client from "./client";
export default function Connection() {
  const [status, setStatus] = useState("Click to read the connection status.");
  const readStatus = async () => {
    try {
      const connection = await client.fetchConnection();
      setStatus(JSON.stringify(connection, null, 2));
    } catch (error) {
      setStatus(`Could not reach the server: ${(error as Error).message}`);
    }
  };
  return (
    <div id="wd-lab6-connection">
      <h3>MongoDB connection</h3>
      <p>
        The Express server connects with the <code>DATABASE_CONNECTION_STRING</code>{" "}
        environment variable. This demo asks the server for its database connection status.
      </p>
      <button onClick={() => void readStatus()} type="button" id="wd-lab6-read-connection"
        className="rounded bg-blue-600 px-4 py-2 text-white">
        Read connection status
      </button>
      <pre id="wd-lab6-connection-status" className="mt-2">{status}</pre>
      <hr />
    </div>
  );
}
