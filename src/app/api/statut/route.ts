export function GET() {
  return Response.json({
    statut: "ok",
    heure: new Date().toISOString(),
  });
}