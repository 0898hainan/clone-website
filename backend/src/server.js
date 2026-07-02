const http = require("http");
const { URL } = require("url");
const { routes } = require("./routes");

const PORT = Number(process.env.PORT || 3000);

function send(res, statusCode, body) {
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
    "Access-Control-Allow-Methods": "GET,POST,PUT,PATCH,DELETE,OPTIONS"
  });
  res.end(JSON.stringify(body));
}

function readJson(req) {
  return new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
    });
    req.on("end", () => {
      if (!raw) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch (error) {
        reject(error);
      }
    });
  });
}

function matchRoute(method, pathname) {
  return routes.find((route) => {
    if (route.method !== method) return false;
    if (typeof route.path === "string") return route.path === pathname;
    return route.path.test(pathname);
  });
}

const server = http.createServer(async (req, res) => {
  if (req.method === "OPTIONS") {
    send(res, 204, {});
    return;
  }

  const url = new URL(req.url, `http://${req.headers.host}`);
  const route = matchRoute(req.method, url.pathname);

  if (!route) {
    send(res, 404, { code: 404, message: "接口不存在", data: null });
    return;
  }

  try {
    const body = await readJson(req);
    const data = await route.handler({
      body,
      query: Object.fromEntries(url.searchParams.entries()),
      pathname: url.pathname,
      headers: req.headers
    });
    send(res, 200, { code: 0, message: "ok", data });
  } catch (error) {
    send(res, 500, { code: 500, message: error.message || "服务器错误", data: null });
  }
});

server.listen(PORT, () => {
  console.log(`API server running at http://127.0.0.1:${PORT}`);
});
