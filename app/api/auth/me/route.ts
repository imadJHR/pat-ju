import { NextResponse } from "next/server";
import { NextRequest } from "next/server";
import { getAuth, clerkClient } from "@clerk/nextjs/server";
import { toAuthUser } from "@/lib/clerk-user";

export async function GET(req: NextRequest) {
  const { userId } = await getAuth(req);
  if (!userId) {
    return NextResponse.json({ user: null });
  }
  const clerkUser = await (await clerkClient()).users.getUser(userId);
  return NextResponse.json({ user: toAuthUser(clerkUser) });
}
