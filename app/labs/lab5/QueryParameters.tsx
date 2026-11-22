"use client";

import { useState } from "react";

const HTTP_SERVER = process.env.NEXT_PUBLIC_HTTP_SERVER;

export default function QueryParameters() {
  const [a, setA] = useState("34");
  const [b, setB] = useState("23");
  return (
    <div id="wd-query-parameters">
      <h4>Query Parameters</h4>
      <div className="flex gap-2 mb-2">
        <input className="border rounded p-1" value={a} onChange={(e) => setA(e.target.value)} />
        <input className="border rounded p-1" value={b} onChange={(e) => setB(e.target.value)} />
      </div>
      <div className="flex gap-2">
        <a id="wd-query-parameter-add" className="bg-red-600 text-white px-3 py-1 rounded"
          href={`${HTTP_SERVER}/lab5/calculator?operation=add&a=${a}&b=${b}`}>
          Add {a} + {b}
        </a>
        <a id="wd-query-parameter-subtract" className="bg-green-600 text-white px-3 py-1 rounded"
          href={`${HTTP_SERVER}/lab5/calculator?operation=subtract&a=${a}&b=${b}`}>
          Subtract {a} - {b}
        </a>
        <a id="wd-query-parameter-multiply" className="bg-blue-600 text-white px-3 py-1 rounded"
          href={`${HTTP_SERVER}/lab5/calculator?operation=multiply&a=${a}&b=${b}`}>
          Multiply {a} &times; {b}
        </a>
        <a id="wd-query-parameter-divide" className="bg-orange-500 text-white px-3 py-1 rounded"
          href={`${HTTP_SERVER}/lab5/calculator?operation=divide&a=${a}&b=${b}`}>
          Divide {a} &divide; {b}
        </a>
      </div>
    </div>
  );
}
