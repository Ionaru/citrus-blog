import { getCookies, setCookie } from "@std/http";
import { define } from "../utils.ts";
import { getSession, upsertSession } from "../utils/db.ts";

export const sessionMiddleware = define.middleware(async (ctx) => {
  const cookies = getCookies(ctx.req.headers) as Record<
    string,
    string | undefined
  >;
  let sessionId = cookies.session;

  if (sessionId) {
    const session = await getSession(sessionId);
    if (session) {
      ctx.state.session = {
        id: session.id,
        data: JSON.parse(session.data),
      };
    } else {
      // Session is invalid, start new session
      sessionId = crypto.randomUUID();
      ctx.state.session = {
        id: sessionId,
        data: {
          reactionsGiven: {},
        },
      };
    }
  } else {
    // Start new session
    sessionId = crypto.randomUUID();
    ctx.state.session = {
      id: sessionId,
      data: {
        reactionsGiven: {},
      },
    };
  }

  const response = await ctx.next();

  setCookie(response.headers, {
    name: "session",
    value: sessionId,
    path: "/",
    maxAge: 60 * 60 * 24 * 30, // 30 days
  });

  // Write session data back to database
  await upsertSession(sessionId, JSON.stringify(ctx.state.session.data));

  return response;
});
