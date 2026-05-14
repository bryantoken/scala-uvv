import type { SessionUser } from "../lib/session";
import { DashboardLayout } from "./dashboard-layout";

type DashboardHomeProps = {
  user: SessionUser;
};

export function DashboardHome({ user }: DashboardHomeProps) {
  return (
    <DashboardLayout title="Painel inicial">
      <div className="rounded-lg border border-neutral-200 bg-white p-6 shadow-[0_1px_10px_rgba(15,23,42,0.04)]">
        <h2 className="mt-3 max-w-2xl text-2xl font-semibold tracking-tight text-neutral-950">
          Bem-vindo, {user.nome ?? user.email}.
        </h2>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-neutral-500">
          Seu acesso é de {user.tipo}
        </p>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {[
          ["Reservas hoje", "12"],
          ["Salas disponiveis", "38"],
          ["Solicitacoes pendentes", "5"],
        ].map(([label, value]) => (
          <article
            key={label}
            className="rounded-lg border border-neutral-200 bg-white p-5 shadow-[0_1px_10px_rgba(15,23,42,0.04)]"
          >
            <p className="text-sm font-medium text-neutral-500">{label}</p>
            <p className="mt-4 text-3xl font-semibold text-neutral-950">{value}</p>
          </article>
        ))}
      </div>
    </DashboardLayout>
  );
}
