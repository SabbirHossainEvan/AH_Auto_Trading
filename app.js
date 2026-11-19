// cPanel / CloudLinux Passenger startup file.
// Passenger supplies PORT; fail clearly if the application is started outside it.
if (!process.env.PORT) {
  throw new Error("Passenger must provide the PORT environment variable.");
}

process.env.NODE_ENV = "production";

const { createServer } = require("node:http");
const next = require("next");

const port = Number.parseInt(process.env.PORT, 10);
if (!Number.isInteger(port) || port <= 0) {
  throw new Error("Passenger provided an invalid PORT environment variable.");
}

const app = next({ dev: false, dir: __dirname, port });
const handle = app.getRequestHandler();

app
  .prepare()
  .then(() => {
    createServer((request, response) => handle(request, response)).listen(
      port,
      "0.0.0.0",
    );
  })
  .catch((error) => {
    console.error("Failed to start the Next.js application:", error);
    process.exit(1);
  });
