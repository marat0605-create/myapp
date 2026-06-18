import { getDb } from '@/lib/db';

export async function GET() {
  const sql = getDb();
  const result = await sql`SELECT version()`;
  return Response.json({ success: true, version: result[0].version });
}
