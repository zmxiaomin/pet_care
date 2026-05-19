import { createServer } from "node:http";
import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";
import { extname, join, normalize, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { siteData } from "./data/site-data.js";
import { renderHome } from "./views/home.js";

const __dirname = fileURLToPath(new URL(".", import.meta.url));
const projectRoot = normalize(join(__dirname, ".."));
const publicRoot = join(projectRoot, "public");
const assetsRoot = join(projectRoot, "assets");
const host = process.env.HOST || "127.0.0.1";
const port = Number(process.env.PORT || 3000);
const bookings = [];

const mimeTypes = {
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

function send(response, statusCode, body, contentType = "text/plain; charset=utf-8") {
  response.writeHead(statusCode, { "Content-Type": contentType });
  response.end(body);
}

function sendJson(response, statusCode, payload) {
  send(response, statusCode, JSON.stringify(payload), "application/json; charset=utf-8");
}

function getStaticRoot(pathname) {
  if (pathname.startsWith("/assets/")) {
    return { root: assetsRoot, pathname: pathname.replace("/assets/", "/") };
  }

  return { root: publicRoot, pathname };
}

async function serveStatic(request, response, pathname) {
  const { root, pathname: staticPath } = getStaticRoot(pathname);
  const normalizedPath = normalize(join(root, decodeURIComponent(staticPath)));

  if (relative(root, normalizedPath).startsWith("..")) {
    send(response, 403, "Forbidden");
    return true;
  }

  try {
    const file = await readFile(normalizedPath);
    send(response, 200, file, mimeTypes[extname(normalizedPath)] || "application/octet-stream");
    return true;
  } catch {
    return false;
  }
}

async function readJsonBody(request) {
  let rawBody = "";

  for await (const chunk of request) {
    rawBody += chunk;

    if (rawBody.length > 100_000) {
      throw new Error("Request body is too large.");
    }
  }

  return rawBody ? JSON.parse(rawBody) : {};
}

function validateBooking(payload) {
  const requiredFields = ["petName", "petType", "phone", "service"];
  const missingFields = requiredFields.filter((field) => !String(payload[field] || "").trim());

  if (missingFields.length > 0) {
    return { valid: false, message: "请完整填写预约信息。" };
  }

  return { valid: true };
}

async function handleBooking(request, response) {
  try {
    const payload = await readJsonBody(request);
    const validation = validateBooking(payload);

    if (!validation.valid) {
      sendJson(response, 400, validation);
      return;
    }

    const booking = {
      id: randomUUID(),
      petName: String(payload.petName).trim(),
      petType: String(payload.petType).trim(),
      phone: String(payload.phone).trim(),
      service: String(payload.service).trim(),
      note: String(payload.note || "").trim(),
      createdAt: new Date().toISOString(),
    };

    bookings.push(booking);
    sendJson(response, 201, {
      success: true,
      message: "预约信息已记录，我们会尽快联系你确认时间。",
      booking,
    });
  } catch {
    sendJson(response, 400, {
      success: false,
      message: "预约提交失败，请稍后重试。",
    });
  }
}

async function handleRequest(request, response) {
  const url = new URL(request.url, `http://${request.headers.host}`);

  if (request.method === "GET" && url.pathname === "/") {
    send(response, 200, renderHome(siteData), "text/html; charset=utf-8");
    return;
  }

  if (request.method === "GET" && url.pathname === "/api/bookings") {
    sendJson(response, 200, { bookings });
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/bookings") {
    await handleBooking(request, response);
    return;
  }

  if (request.method === "GET" && (url.pathname.startsWith("/assets/") || url.pathname.startsWith("/"))) {
    const served = await serveStatic(request, response, url.pathname);

    if (served) {
      return;
    }
  }

  send(response, 404, "Not found");
}

const server = createServer(handleRequest);

server.on("error", (error) => {
  console.error(`Failed to start server on http://${host}:${port}: ${error.message}`);
  process.exitCode = 1;
});

server.listen(port, host, () => {
  console.log(`Pet care app is running at http://${host}:${port}`);
});
