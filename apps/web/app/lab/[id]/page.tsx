import Playground from "../../sdui/Playground";
import { work, examples } from "../../content";
import Demo from "../../demo";
export function generateStaticParams() {
  return [
    ...work.filter(([id]) => !["ui", "screens", "map"].includes(id)),
    ...examples,
  ].map(([id]) => ({ id }));
}
export default async function Lab({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  if (id === "schema") return <Playground />;
  const [, title, , , detail, hint] = [...examples, ...work].find(
    (w) => w[0] === id,
  )!;
  return (
    <main className="lab">
      <a
        href={"/#" + (["testing", "pipeline"].includes(id) ? "migration" : id)}
      >
        ← Résumé
      </a>
      <h1>{title}</h1>
      <small>Independent demonstration · synthetic data</small>
      <p>{hint}</p>
      <Demo id={id} />
      {id === "migration" && (
        <p>
          <a href="/lab/testing/">Test report</a> ·{" "}
          <a href="/lab/pipeline/">CI/CD pipeline</a>
        </p>
      )}
      <hr />
      <h3>Engineering notes</h3>
      <p>{detail}</p>
    </main>
  );
}
