import { redirect } from "next/navigation";
import { getAll, getBySlug } from "@/lib/chalisas";

const LABELS = { Doha: "दोहा", Chaupai: "चौपाई" };
const hindiNum = (n) => String(n).replace(/\d/g, (d) => "०१२३४५६७८९"[d]);

function label(type) {
  const [name, num] = type.split(" ");
  const hi = LABELS[name] || name;
  return num ? `${hi} ${hindiNum(num)}` : hi;
}


export function generateStaticParams() {
  return getAll().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const c = getBySlug(slug);
  return { title: c ? `${c.title} | चालीसा संग्रह` : "Not found" };
}

export default async function ChalisaPage({ params }) {
  const { slug } = await params;
  const c = getBySlug(slug);
  if (!c) redirect("/");

  return (
    <>
      <h1 className="title">{c.title}</h1>
      {c.verses.map((v, i) => (
  <div className="verse" key={i}>
    <span>॥ {label(v.type)} ॥</span>
    {v.text.split(/\\n|\n/).map((line, j) => (
      <p className="verse-line" key={j}>{line}</p>
    ))}
  </div>
))}
    </>
  );
}