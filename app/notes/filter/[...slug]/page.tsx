import NotesClient from "../../Notes.client";

export default async function FilterPage({
  params,
}: {
  params: Promise<{ slug: string[] }>;
}) {
  const { slug } = await params;

  const filter = slug[0] ?? "all";
  const tag = filter === "all" ? undefined : filter;

  return <NotesClient tag={tag} />;
}
