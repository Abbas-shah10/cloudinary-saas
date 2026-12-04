import { db } from "@/prisma/db";
import { NextRequest, NextResponse } from "next/server";

export async function GET(request: NextRequest) {
  try {
    // fetching all videos
    const videos = await db.orm.public.Video.orderBy((v) =>
      v.createdAt.desc(),
    ).all();

    return NextResponse.json(videos);
  } catch (error: any) {
    return NextResponse.json(
      { message: error?.message || "Internal server error" },
      { status: 500 },
    );
  }
}
