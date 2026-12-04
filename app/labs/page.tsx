import Link from "next/link";

export default function Labs() {
  return (
    <div id="wd-labs">
      <h1>Labs</h1>
      <ul>
        <li>
          <Link href="/labs/lab1">Lab 1: HTML Examples</Link>
        </li>
        <li>
          <Link href="/labs/lab2">Lab 2: CSS Basics</Link>
        </li>
        <li>
          <Link href="/labs/lab3">Lab 3: JavaScript Fundamentals</Link>
        </li>
        <li>
          <Link href="/labs/lab4">Lab 4: Temporary</Link>
        </li>
        <li>
          <Link href="/labs/lab5">Lab 5</Link>
        </li>
        <li>
          <Link href="/labs/lab6">Lab 6: MongoDB and Mongoose</Link>
        </li>
        <li>
          <Link href="/" id="wd-kambaz-link">
            Kambaz
          </Link>
        </li>
      </ul>
      <h3>Server Links</h3>
      <ul>
        <li>
          <a
            id="wd-github-server"
            href="https://github.com/shriyamandala/webdev-server"
            target="_blank"
            rel="noopener noreferrer"
          >
            Node Server GitHub Repository
          </a>
        </li>
        <li>
          <a
            id="wd-render-server"
            href="https://webdev-server-ch6-9yyp.onrender.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            Deployed Server (Render)
          </a>
        </li>
      </ul>
    </div>
  );
}