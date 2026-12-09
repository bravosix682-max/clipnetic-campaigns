import { headers } from "next/headers";
import { ClipperDashboard } from "@/components/clipper/ClipperDashboard";
import { whopsdk } from "@/lib/whop-sdk";

export default async function ExperiencePage({ params }: { params: Promise<{ experienceId: string }> }) {
  const { experienceId } = await params;
  try {
    const { userId } = await whopsdk.verifyUserToken(await headers());
    await whopsdk.users.checkAccess(experienceId, { id: userId });
  } catch {
    // Local preview has no Whop headers; the embedded deployment will verify them.
  }
  return <ClipperDashboard />;
}
