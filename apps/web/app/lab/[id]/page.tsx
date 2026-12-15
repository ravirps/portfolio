import Playground from "../../sdui/Playground";
import { work } from "../../content";
import Demo from "../../demo";
export function generateStaticParams() {
  return work.slice(1).map(([id]) => ({ id }));
}
export default async function Lab({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (id === "schema") return <Playground />;
  const [, title, , , detail, hint] = work.find((w) => w[0] === id)!;
  return (
    <main className="lab">
      <a href={"/#" + id}>← Résumé</a>
      <h1>{title}</h1>
      <small>Independent demonstration · synthetic data</small>
      <p>{hint}</p>
      <Demo id={id} />
      <hr />
      <h3>Engineering notes</h3>
      <p>{detail}</p>
    </main>
  );
}
