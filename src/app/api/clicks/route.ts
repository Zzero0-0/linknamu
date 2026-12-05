import { NextResponse } from "next/server";
import { profile } from "@/data/profile";
import { getClickCounts, incrementClick } from "@/lib/clicks";
import { isMongoConfigured } from "@/lib/mongodb";

const validIds = new Set(profile.links.map((link) => link.id));

/** 링크별 클릭 수 조회: GET /api/clicks */
export async function GET() {
  if (!isMongoConfigured()) {
    return NextResponse.json({ error: "MONGODB_URI not configured" }, { status: 503 });
  }
  const counts = await getClickCounts();
  return NextResponse.json({ counts });
}

/** 클릭 1회 기록: POST /api/clicks  body: { "linkId": "github" } */
export async function POST(request: Request) {
  if (!isMongoConfigured()) {
    return NextResponse.json({ error: "MONGODB_URI not configured" }, { status: 503 });
  }

  let linkId: unknown;
  try {
    ({ linkId } = await request.json());
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  // 등록된 링크만 집계해서 임의 값으로 DB가 오염되지 않도록 합니다.
  if (typeof linkId !== "string" || !validIds.has(linkId)) {
    return NextResponse.json({ error: "Unknown linkId" }, { status: 400 });
  }

  try {
    const count = await incrementClick(linkId);
    return NextResponse.json({ linkId, count });
  } catch (err) {
    console.error("[clicks] 기록 실패:", err);
    return NextResponse.json({ error: "Failed to record click" }, { status: 500 });
  }
}
