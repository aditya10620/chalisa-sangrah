import ChalisaList from "@/components/ChalisaList";
import { getAll } from "@/lib/chalisas";

export default function Home() {
  return <ChalisaList items={getAll()} />;
}