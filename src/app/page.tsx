import Link from "next/link";

export default function Home() {
  return (
    <main className="mx-auto max-w-2xl p-8">
      <h1 className="text-4xl font-semibold">OrgIA</h1>
      <p className="mt-3 text-gray-600">
        Ta secrétaire IA : cours, travail et mails réunis dans un seul agenda.
      </p>
      <Link href="/agenda" className="mt-6 inline-block text-blue-600 underline">
        Voir l'agenda
      </Link>
    </main>
  );
}