import type { Evenement } from "@/types";

const evenements: Evenement[] = [
  { id: 1, titre: "CM PSAD", debut: "2026-12-07T08:00", fin: "2026-12-07T10:00", categorie: "cours", lieu: "Beaulieu" },
  { id: 2, titre: "ANKOR", debut: "2026-12-07T14:00", fin: "2026-12-07T20:00", categorie: "travail" },
  { id: 3, titre: "Muscu", debut: "2026-12-08T18:00", fin: "2026-12-08T19:30", categorie: "sport" },
];

export default function AgendaPage() {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="text-3xl font-semibold">Agenda</h1>
      <ul className="mt-6 space-y-3">
        {evenements.map((e) => (
          <li key={e.id} className="border-l-2 border-gray-400 pl-3">
            <span className="text-gray-500">{e.debut.slice(11)}</span> {e.titre}
            {e.lieu && <span className="text-gray-500"> · {e.lieu}</span>}
          </li>
        ))}
      </ul>
    </main>
  );
}