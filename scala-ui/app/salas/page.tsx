import { redirect } from "next/navigation";
import { getSession } from "../lib/session";
import { listarPredios, listarSalas } from "./actions";
import { SalasPredios } from "../components/salas-predios";
import { DashboardLayout } from "../components/dashboard-layout";

export default async function SalasPage() {
  const session = await getSession();

  if (!session) {
    redirect("/login");
  }

  const [predios, salas] = await Promise.all([listarPredios(), listarSalas()]);

  return (
    <DashboardLayout title="Salas e Prédios">
      <SalasPredios predios={predios} salas={salas} tipo={session.user.tipo} />
    </DashboardLayout>
  );
}
