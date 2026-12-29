import { query } from "../../../../infra/database";

// O status precisa ser consultado a cada requisição, nunca no build.
export const dynamic = "force-dynamic";

export async function GET() {
  const { rows } = await query(`
    SELECT
      split_part(current_setting('server_version'), ' ', 1) AS version,
      current_setting('max_connections')::int AS max_connections,
      (
        SELECT count(*)::int
        FROM pg_stat_activity
        WHERE datname = current_database()
          AND backend_type = 'client backend'
      ) AS opened_connections
  `);

  return Response.json({
    updated_at: new Date().toISOString(),
    dependencies: {
      database: rows[0],
    },
  });
}
