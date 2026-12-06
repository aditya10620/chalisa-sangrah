import NaamJaap from "@/components/NaamJaap";
import naams from "@/data/naams.json";

export const metadata = { title: "नाम जाप | चालीसा संग्रह" };

export default function JaapPage() {
  return (
    <>
      <h1 className="title">📿 नाम जाप</h1>
      <NaamJaap items={naams} />
    </>
  );
}