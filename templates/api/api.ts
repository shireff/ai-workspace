/**
 * Template: Next.js Route Handler
 * Replace [entity], schemas, and DB calls with actual values.
 * Delete this comment block before use.
 */

import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";

// ── Schemas ──────────────────────────────────────────────────────────────────

const createEntitySchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().max(500).optional(),
});

type CreateEntityInput = z.infer<typeof createEntitySchema>;

// ── Helpers ──────────────────────────────────────────────────────────────────

function errorResponse(message: string, status: number): NextResponse {
  return NextResponse.json({ error: message }, { status });
}

// ── GET /api/entities ─────────────────────────────────────────────────────────

export async function GET(_request: NextRequest): Promise<NextResponse> {
  try {
    // const entities = await db.entity.findMany({ orderBy: { createdAt: "desc" } });
    const entities: CreateEntityInput[] = [];
    return NextResponse.json({ data: entities });
  } catch {
    return errorResponse("Failed to fetch entities", 500);
  }
}

// ── POST /api/entities ────────────────────────────────────────────────────────

export async function POST(request: NextRequest): Promise<NextResponse> {
  try {
    const body: unknown = await request.json();
    const result = createEntitySchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: "Validation failed", details: result.error.flatten() },
        { status: 400 }
      );
    }

    // const entity = await db.entity.create({ data: result.data });
    const entity = { id: crypto.randomUUID(), ...result.data, createdAt: new Date().toISOString() };
    return NextResponse.json(entity, { status: 201 });
  } catch {
    return errorResponse("Failed to create entity", 500);
  }
}
