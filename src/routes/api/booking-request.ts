import { createFileRoute } from "@tanstack/react-router";

import { bookingRequestSchema } from "@/lib/booking-schema";

function jsonResponse(body: { error: string } | { ok: true }, status: number): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}

export const Route = createFileRoute("/api/booking-request")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        let body: unknown;
        try {
          body = await request.json();
        } catch {
          return jsonResponse({ error: "Please check the form and try again." }, 400);
        }

        const parsedRequest = bookingRequestSchema.safeParse(body);
        if (!parsedRequest.success) {
          const firstIssue = parsedRequest.error.issues[0];
          return jsonResponse(
            { error: firstIssue?.message ?? "Please check the form and try again." },
            400,
          );
        }

        const configuredWebhook = process.env["WHATSAPP_WEBHOOK_URL"];
        let webhookUrl: URL;
        try {
          webhookUrl = new URL(configuredWebhook ?? "");
          if (webhookUrl.protocol !== "https:") throw new Error("HTTPS required");
        } catch {
          return jsonResponse(
            { error: "The booking service isn’t connected yet. Please try again later." },
            503,
          );
        }

        try {
          const response = await fetch(webhookUrl, {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify(parsedRequest.data),
            redirect: "error",
          });

          if (!response.ok) {
            return jsonResponse(
              { error: "We couldn’t send your request. Please try again later." },
              502,
            );
          }

          return jsonResponse({ ok: true }, 200);
        } catch {
          return jsonResponse(
            { error: "We couldn’t send your request. Please try again later." },
            502,
          );
        }
      },
    },
  },
});