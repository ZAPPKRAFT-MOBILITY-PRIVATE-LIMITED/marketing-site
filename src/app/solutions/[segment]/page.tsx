import { redirect } from "next/navigation";

export default async function SolutionPage({ params }: { params: Promise<{ segment: string }> }) {
  const { segment } = await params;
  redirect(`/en/solutions/${segment}`);
}
