import { init, id } from "@instantdb/react";
import schema, { AppSchema } from "@/instant.schema";

const APP_ID =
  process.env.NEXT_PUBLIC_INSTANT_APP_ID ||
  "9c207467-cf34-4ed9-a1a5-077ec58ba276";

const API_URI =
  process.env.NEXT_PUBLIC_INSTANT_API_URI || "https://api.instantdb.uriv.me";

const WEBSOCKET_URI =
  process.env.NEXT_PUBLIC_INSTANT_WS_URI ||
  "wss://api.instantdb.uriv.me/runtime/session";

export const db = init({
  appId: APP_ID,
  apiURI: API_URI,
  websocketURI: WEBSOCKET_URI,
  schema,
});

export { id };
export type { AppSchema };
