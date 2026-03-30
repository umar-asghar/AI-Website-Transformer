import Link from "next/link";
import { PreviewSite } from "@/components/preview-site";
import { getProject } from "@/lib/storage";

export default async function PreviewPage({
  params,
  searchParams
}: {
  params: Promise<{ page: string }>;
  searchParams: Promise<{ session?: string; project?: string }>;
}) {
  const { page } = await params;
  const { session, project } = await searchParams;
  const projectId = project || session;

  if (!projectId) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white">
        <div className="max-w-lg rounded-[2rem] border border-white/10 bg-white/5 p-8 text-center">
          <h1 className="text-3xl font-semibold">Preview session not found</h1>
          <p className="mt-4 text-sm leading-7 text-slate-300">
            Generate a redesign first so this preview route can load a saved project.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950"
          >
            Back to transformer
          </Link>
        </div>
      </main>
    );
  }

  const result = getProject(projectId);

  if (!result) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white">
        <div className="max-w-lg rounded-[2rem] border border-white/10 bg-white/5 p-8 text-center">
          <h1 className="text-3xl font-semibold">Saved project not found</h1>
          <p className="mt-4 text-sm leading-7 text-slate-300">
            This preview link does not match a stored project on the server.
          </p>
          <Link
            href="/"
            className="mt-6 inline-flex rounded-full bg-white px-5 py-3 text-sm font-semibold text-slate-950"
          >
            Back to transformer
          </Link>
        </div>
      </main>
    );
  }

  const currentPage = result.generatedPages[page] || result.generatedPages[Object.keys(result.generatedPages)[0]];

  return (
    <PreviewSite
      page={currentPage}
      navigation={result.structure.navigation.filter((item) => result.generatedPages[item.slug])}
      sessionId={result.sessionId}
      compact
    />
  );
}
