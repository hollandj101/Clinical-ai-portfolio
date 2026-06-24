// netlify/functions/claude.js
// ---------------------------------------------------------------------------
// Serverless proxy for the Anthropic API.
// Purpose: keep your API key on the SERVER so it never appears in browser code.
//
// The browser calls  /.netlify/functions/claude  (no key).
// This function adds the key from an environment variable and forwards the
// request to Anthropic, then streams the response straight back.
//
// SETUP (one time):
//   1. In Netlify:  Site configuration → Environment variables → Add a variable
//        Key:   ANTHROPIC_API_KEY
//        Value: your real sk-ant-... key
//   2. Deploy this file at the path  netlify/functions/claude.js
//   3. In KINE-AI, change your fetch URL from the Anthropic URL to
//        "/.netlify/functions/claude"   and remove the key from the headers.
// ---------------------------------------------------------------------------

const ANTHROPIC_URL = "https://api.anthropic.com/v1/messages";

const CORS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
};

export default async (req) => {
  // Browser preflight check
  if (req.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: CORS });
  }

  if (req.method !== "POST") {
    return json({ error: "Method not allowed. Use POST." }, 405);
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    return json(
      { error: "Server is missing ANTHROPIC_API_KEY. Add it in Netlify environment variables." },
      500
    );
  }

  // Forward the request body exactly as the browser sent it
  let payload;
  try {
    payload = await req.text();
  } catch {
    return json({ error: "Could not read request body." }, 400);
  }

  let upstream;
  try {
    upstream = await fetch(ANTHROPIC_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": apiKey,
        "anthropic-version": "2023-06-01",
      },
      body: payload,
    });
  } catch (err) {
    return json({ error: "Failed to reach Anthropic.", detail: String(err) }, 502);
  }

  // Pass the response straight through. Because we return upstream.body
  // (a stream), this also works for streaming (SSE) responses.
  return new Response(upstream.body, {
    status: upstream.status,
    headers: {
      ...CORS,
      "Content-Type": upstream.headers.get("Content-Type") || "application/json",
    },
  });
};

function json(obj, status) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { ...CORS, "Content-Type": "application/json" },
  });
}
