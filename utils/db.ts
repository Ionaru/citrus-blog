import { db } from "../db/db.ts";
import { reactionsTable, sessionsTable } from "../db/schema.ts";

export const insertReaction = (
  blog: string,
  reaction: string,
  user: string,
) => {
  db.insert(reactionsTable).values({ blog, reaction, user }).execute();
};

export const getReactions = (blog: string) => {
  return db.query.reactionsTable.findMany({
    where: {
      blog,
    },
  });
};

export const getSession = (id: string) => {
  return db.query.sessionsTable.findFirst({
    where: {
      id,
    },
  });
};

export const upsertSession = (id: string, data: string) => {
  console.log(id, data);
  const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 30);
  return db.insert(sessionsTable).values({
    id,
    data,
    expiresAt: expiresAt.getTime(),
  }).onConflictDoUpdate({
    target: [sessionsTable.id],
    set: {
      data,
    },
  });
};
