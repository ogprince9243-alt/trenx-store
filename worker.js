export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const headers = {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff"
    };

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: {
        ...headers,
        "access-control-allow-origin": url.origin,
        "access-control-allow-methods": "GET,POST,OPTIONS",
        "access-control-allow-headers": "content-type,authorization"
      }});
    }

    if (url.pathname === "/api/health" && request.method === "GET") {
      return Response.json({
        ok: true,
        app: "ACCOUNTPRO",
        database: Boolean(env.DB),
        message: "API starter is running"
      }, { headers });
    }

    return Response.json({
      ok: false,
      error: "Route not implemented yet",
      path: url.pathname
    }, { status: 404, headers });
  }
};
