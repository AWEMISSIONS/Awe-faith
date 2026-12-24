import "jsr:@supabase/functions-js/edge-runtime.d.ts";

const allowedOrigins = new Set([
  "https://awemissions.org",
  "https://www.awemissions.org",
  "https://awemissions.github.io",
  "https://one-year-in-the-word.heath-tolley.chatgpt.site",
  "https://kingdom-builders.heath-tolley.chatgpt.site",
  "https://hidden-in-my-heart.heath-tolley.chatgpt.site",
  "https://bible-verse-sprint.heath-tolley.chatgpt.site",
]);
const allowedApps = new Set([
  "revealed", "awe-faith", "365-one-year-in-word", "bible-journey",
  "church-challenge", "kingdom-builders", "hidden-in-my-heart", "bible-verse-sprint", "apphub", "asl-sign-coach", "awe-equipped", "daber-hebrew-coach",
  "fellowship", "first-30-days", "iron-and-grace", "my-faith-journey", "one-year-in-the-word",
  "rooted-and-radiant", "teen-iron-and-grace", "teen-rooted-and-radiant", "watchmen",
]);
const allowedEvents = new Set(["app_open", "resource_open", "game_start", "game_complete", "quiz_start", "question_answer", "quiz_complete", "quiz_replay"]);

function reply(status: number, body = "", origin = "") {
  return new Response(status === 204 ? null : body, { status, headers: {
    "Access-Control-Allow-Origin": origin,
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Access-Control-Allow-Headers": "authorization, apikey, content-type",
    "Access-Control-Max-Age": "86400",
    "Vary": "Origin",
  }});
}

Deno.serve(async (req: Request) => {
  const origin = req.headers.get("origin") || "";
  if (!allowedOrigins.has(origin)) return new Response("Forbidden", { status: 403 });
  if (req.method === "OPTIONS") return reply(204, "", origin);
  if (req.method !== "POST") return reply(405, "Method not allowed", origin);

  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return reply(400, "Invalid request", origin); }

  const appId = body.app_id;
  const deviceId = body.device_id;
  if (
    typeof appId !== "string" || !allowedApps.has(appId) ||
    typeof deviceId !== "string" ||
    !/^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(deviceId)
  ) return reply(400, "Invalid request", origin);

  const url = Deno.env.get("SUPABASE_URL");
  const secretKeysValue = Deno.env.get("SUPABASE_SECRET_KEYS");
  const serviceKey = secretKeysValue
    ? JSON.parse(secretKeysValue).default
    : Deno.env.get("SUPABASE_SERVICE_ROLE_KEY");
  if (!url || !serviceKey) return reply(503, "Analytics unavailable", origin);

  // Supabase's new sb_secret_* keys are not JWTs: send them only
  // through apikey. Legacy service_role JWTs still support Authorization.
  const headers: Record<string, string> = {
    "apikey": serviceKey,
    "Content-Type": "application/json",
    "Content-Profile": "public",
  };
  if (!secretKeysValue) headers["Authorization"] = `Bearer ${serviceKey}`;

  if (body.action === "erase") {
    const result = await fetch(`${url}/rest/v1/rpc/erase_awe_analytics_device`, {
      method: "POST", headers,
      body: JSON.stringify({ p_app_id: appId, p_device_id: deviceId }),
    });
    return result.ok ? reply(204, "", origin) : reply(503, "Analytics unavailable", origin);
  }

  const eventName = body.event_name;
  const resourceId = body.resource_id;
  if (
    typeof eventName !== "string" || !allowedEvents.has(eventName) ||
    (resourceId !== undefined &&
      (typeof resourceId !== "string" || !/^[a-z0-9-]{1,80}$/.test(resourceId))) ||
    (eventName === "resource_open" && typeof resourceId !== "string")
  ) return reply(400, "Invalid request", origin);

  const result = await fetch(`${url}/rest/v1/rpc/record_awe_analytics_event`, {
    method: "POST", headers,
    body: JSON.stringify({
      p_app_id: appId, p_device_id: deviceId,
      p_event_name: eventName, p_resource_id: resourceId || null,
    }),
  });
  return result.ok ? reply(204, "", origin) : reply(503, "Analytics unavailable", origin);
});
