import { defineHandler } from "nitro";
import { getQuery } from "nitro/h3";

/**
 * A worked example of the conventions in AI_RULES.md, and proof the server
 * layer is wired: GET /api/hello?name=world returns JSON rather than the SPA
 * fallback's index.html.
 */
export default defineHandler((event) => {
  const { name } = getQuery(event);
  return {
    message: `Hello, ${typeof name === "string" && name ? name : "world"}!`,
  };
});
