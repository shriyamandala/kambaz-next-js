"use client";

import { useState } from "react";

export default function CalculatorNextWebApiClient() {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const [operation, setOperation] = useState("add");
  const [result, setResult] = useState("");
  const [error, setError] = useState("");

  const calculate = async () => {
    setError("");
    setResult("");
    try {
      const response = await fetch(
        `/api/lab5/calculator?a=${a}&b=${b}&operation=${operation}`
      );
      const data = await response.json();
      if (!response.ok) {
        setError(data.error);
        return;
      }
      const ops: Record<string, string> = { add: "+", subtract: "-", multiply: "×", divide: "÷" };
      setResult(`${data.a} ${ops[data.operation]} ${data.b} = ${data.result}`);
    } catch (e: any) {
      setError(e.message || "Something went wrong");
    }
  };

  return (
    <div id="wd-calculator-next-api">
      <h3>Calculator (Next.js Web API)</h3>
      <div className="mb-2">
        <label>A: </label>
        <input className="border rounded p-1" placeholder="A"
          value={a} onChange={(e) => setA(e.target.value)} />
      </div>
      <div className="mb-2">
        <label>B: </label>
        <input className="border rounded p-1" placeholder="B"
          value={b} onChange={(e) => setB(e.target.value)} />
      </div>
      <div className="mb-2">
        <label>Operation: </label>
        <select className="border rounded p-1" value={operation}
          onChange={(e) => setOperation(e.target.value)}>
          <option value="add">+</option>
          <option value="subtract">-</option>
          <option value="multiply">×</option>
          <option value="divide">÷</option>
        </select>
      </div>
      <button type="button" onClick={calculate}
        className="rounded bg-blue-600 px-3 py-1.5 text-sm text-white mb-2">
        Calculate
      </button>
      {result && <p className="font-bold">{result}</p>}
      {error && <p className="text-red-600">{error}</p>}
    </div>
  );
}
