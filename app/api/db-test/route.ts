import { sql } from '@/lib/db';

export async function GET() {
  const result = await sql`SELECT version()`;
  return Response.json({ success: true, version: result[0].version });
}
