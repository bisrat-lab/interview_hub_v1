import { redirect } from "next/navigation";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

/**
 * Redirect to the new step-by-step overview page
 * The old all-in-one view is now available at /[id]/classic
 */
export default async function JobPrepResultsPage({ params }: PageProps) {
  const { id } = await params;
  redirect(`/ai/job-prep/${id}/overview`);
}
