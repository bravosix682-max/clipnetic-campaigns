import { Whop } from "@whop/sdk";

// Next.js evaluates server modules during builds. The real credentials are
// still required when an authenticated Whop route is called in production.
export const whopsdk = new Whop({
	appID: process.env.NEXT_PUBLIC_WHOP_APP_ID || "build-placeholder-app-id",
	apiKey: process.env.WHOP_API_KEY || "build-placeholder-api-key",
	webhookKey: btoa(process.env.WHOP_WEBHOOK_SECRET || ""),
});
