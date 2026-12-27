import { NextResponse } from "next/server";

export function POST() {
  return NextResponse.json({
    ok: false,
    message: "The enquiry channel is not approved or available yet. Your information was not stored.",
  }, { status: 503 });
}
