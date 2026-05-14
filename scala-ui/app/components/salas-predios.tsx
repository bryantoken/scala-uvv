"use client";

import { useActionState, useEffect, useState } from "react";
import type { Predio, Espaco } from "../salas/actions";
import {
  criarPredio,
  criarSala,
  editarPredio,
  editarSala,
  excluirPredio,
  excluirSala,
} from "../salas/actions";

type Props = {
  predios: Predio[];
  salas: Espaco[];
  tipo: string;
};

const initialState = { error: undefined, success: false };

const inputCls =
  "h-9 w-full rounded-md border border-neutral-200 px-3 text-sm outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500";
const selectCls = inputCls;

export function SalasPredios({ predios: initialPredios, salas: initialSalas, tipo }: Props) {
  const isOrganizador = tipo === "organizador";
  const [predios, setPredios] = useState(initialPredios);
  const [salas, setSalas] = useState(initialSalas);
  const [tab, setTab] = useState<"predios" | "salas">("predios");
  const [expandedPredio, setExpandedPredio] = useState<string | null>(null);
  const [editingPredioId, setEditingPredioId] = useState<string | null>(null);
  const [editingPredioNome, setEditingPredioNome] = useState("");
  const [editingSalaId, setEditingSalaId] = useState<string | null>(null);
  const [editingSala, setEditingSala] = useState<Partial<Espaco>>({});
  const [editError, setEditError] = useState<string | null>(null);

  const [predioState, predioAction, predioLoading] = useActionState(criarPredio, initialState);
  const [salaState, salaAction, salaLoading] = useActionState(criarSala, initialState);

  useEffect(() => {
    if (predioState.success) window.location.reload();
  }, [predioState.success]);

  useEffect(() => {
    if (salaState.success) window.location.reload();
  }, [salaState.success]);

  async function handleExcluirPredio(id: string) {
    if (!confirm("Excluir este prédio?")) return;
    const result = await excluirPredio(id);
    if (result.error) alert(result.error);
    else setPredios((prev) => prev.filter((p) => p.id !== id));
  }

  async function handleExcluirSala(id: string) {
    if (!confirm("Excluir esta sala?")) return;
    const result = await excluirSala(id);
    if (result.error) alert(result.error);
    else setSalas((prev) => prev.filter((s) => s.id !== id));
  }

  async function handleSalvarPredio(id: string) {
    setEditError(null);
    const result = await editarPredio(id, editingPredioNome);
    if (result.error) { setEditError(result.error); return; }
    setPredios((prev) => prev.map((p) => p.id === id ? { ...p, nome: editingPredioNome } : p));
    setEditingPredioId(null);
  }

  async function handleSalvarSala(id: string) {
    setEditError(null);
    const result = await editarSala(id, editingSala);
    if (result.error) { setEditError(result.error); return; }
    setSalas((prev) => prev.map((s) => s.id === id ? { ...s, ...editingSala } : s));
    setEditingSalaId(null);
  }

  const salasDoPredio = (predioId: string) => salas.filter((s) => s.predioId === predioId);

  return (
    <div className="space-y-6">
      <div className="flex gap-2 border-b border-neutral-200">
        {(["predios", "salas"] as const).map((t) => (
          <button
            key={t}
            onClick={() => setTab(t)}
            className={`px-4 py-2 text-sm font-medium transition ${
              tab === t
                ? "border-b-2 border-indigo-600 text-indigo-700"
                : "text-neutral-500 hover:text-neutral-950"
            }`}
          >
            {t === "predios" ? "Prédios" : "Salas"}
          </button>
        ))}
      </div>

      {tab === "predios" && (
        <div className={`grid gap-6 ${isOrganizador ? "lg:grid-cols-2" : ""}`}>
          {isOrganizador && (
            <div className="rounded-lg border border-neutral-200 bg-white p-5 shadow-[0_1px_10px_rgba(15,23,42,0.04)]">
              <h2 className="mb-4 text-sm font-semibold text-neutral-950">Novo prédio</h2>
              <form action={predioAction} className="space-y-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-neutral-600">Nome</label>
                  <input name="nome" required className={inputCls} placeholder="Ex: Bloco A" />
                </div>
                {predioState.error && <p className="text-xs text-red-600">{predioState.error}</p>}
                <button
                  type="submit"
                  disabled={predioLoading}
                  className="h-10 w-full rounded-md bg-indigo-600 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:opacity-50"
                >
                  {predioLoading ? "Salvando..." : "Cadastrar prédio"}
                </button>
              </form>
            </div>
          )}

          <div className="rounded-lg border border-neutral-200 bg-white p-5 shadow-[0_1px_10px_rgba(15,23,42,0.04)]">
            <h2 className="mb-4 text-sm font-semibold text-neutral-950">
              Prédios cadastrados ({predios.length})
            </h2>
            {predios.length === 0 ? (
              <p className="text-sm text-neutral-400">Nenhum prédio cadastrado.</p>
            ) : (
              <ul className="space-y-2">
                {predios.map((predio) => {
                  const isExpanded = expandedPredio === predio.id;
                  const isEditing = editingPredioId === predio.id;
                  const salasDeste = salasDoPredio(predio.id);

                  return (
                    <li key={predio.id} className="rounded-md border border-neutral-100">
                      <div className="flex items-center justify-between px-3 py-2 text-sm">
                        {isEditing ? (
                          <input
                            className={`${inputCls} mr-2`}
                            value={editingPredioNome}
                            onChange={(e) => setEditingPredioNome(e.target.value)}
                            autoFocus
                          />
                        ) : (
                          <button
                            onClick={() => setExpandedPredio(isExpanded ? null : predio.id)}
                            className="flex flex-1 items-center gap-2 text-left font-medium text-neutral-800"
                          >
                            <span className="text-neutral-400">{isExpanded ? "▾" : "▸"}</span>
                            {predio.nome}
                            <span className="text-xs font-normal text-neutral-400">
                              {salasDeste.length} sala(s)
                            </span>
                          </button>
                        )}

                        {isOrganizador && (
                          <span className="flex shrink-0 items-center gap-2">
                            {isEditing ? (
                              <>
                                <button
                                  onClick={() => handleSalvarPredio(predio.id)}
                                  className="text-xs text-indigo-600 hover:text-indigo-800"
                                >
                                  Salvar
                                </button>
                                <button
                                  onClick={() => { setEditingPredioId(null); setEditError(null); }}
                                  className="text-xs text-neutral-400 hover:text-neutral-600"
                                >
                                  Cancelar
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  onClick={() => { setEditingPredioId(predio.id); setEditingPredioNome(predio.nome); }}
                                  className="text-xs text-neutral-500 hover:text-neutral-800"
                                >
                                  Editar
                                </button>
                                <button
                                  onClick={() => handleExcluirPredio(predio.id)}
                                  className="text-xs text-red-500 hover:text-red-700"
                                >
                                  Excluir
                                </button>
                              </>
                            )}
                          </span>
                        )}
                      </div>

                      {isEditing && editError && (
                        <p className="px-3 pb-2 text-xs text-red-600">{editError}</p>
                      )}

                      {isExpanded && (
                        <div className="border-t border-neutral-100 bg-neutral-50 px-3 py-2">
                          {salasDeste.length === 0 ? (
                            <p className="text-xs text-neutral-400">Nenhuma sala neste prédio.</p>
                          ) : (
                            <ul className="space-y-1">
                              {salasDeste.map((sala) => (
                                <li key={sala.id} className="text-xs text-neutral-700">
                                  <span className="font-medium">{sala.nome}</span>
                                  <span className="ml-1 text-neutral-400">
                                    · {sala.tipo} · {sala.capacidade} lugares
                                  </span>
                                </li>
                              ))}
                            </ul>
                          )}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      )}

      {tab === "salas" && (
        <div className={`grid gap-6 ${isOrganizador ? "lg:grid-cols-2" : ""}`}>
          {isOrganizador && (
            <div className="rounded-lg border border-neutral-200 bg-white p-5 shadow-[0_1px_10px_rgba(15,23,42,0.04)]">
              <h2 className="mb-4 text-sm font-semibold text-neutral-950">Nova sala</h2>
              <form action={salaAction} className="space-y-3">
                <div>
                  <label className="mb-1 block text-xs font-medium text-neutral-600">Nome</label>
                  <input name="nome" required className={inputCls} placeholder="Ex: Sala 101" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-neutral-600">Capacidade</label>
                  <input name="capacidade" type="number" min={1} required className={inputCls} placeholder="Ex: 40" />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-neutral-600">Tipo</label>
                  <select name="tipo" required className={selectCls}>
                    <option value="">Selecione...</option>
                    <option value="sala">Sala</option>
                    <option value="laboratorio">Laboratório</option>
                  </select>
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-neutral-600">Prédio</label>
                  <select name="predioId" required className={selectCls}>
                    <option value="">Selecione...</option>
                    {predios.map((p) => (
                      <option key={p.id} value={p.id}>{p.nome}</option>
                    ))}
                  </select>
                </div>
                {salaState.error && <p className="text-xs text-red-600">{salaState.error}</p>}
                <button
                  type="submit"
                  disabled={salaLoading}
                  className="h-10 w-full rounded-md bg-indigo-600 text-sm font-medium text-white transition hover:bg-indigo-700 disabled:opacity-50"
                >
                  {salaLoading ? "Salvando..." : "Cadastrar sala"}
                </button>
              </form>
            </div>
          )}

          <div className="rounded-lg border border-neutral-200 bg-white p-5 shadow-[0_1px_10px_rgba(15,23,42,0.04)]">
            <h2 className="mb-4 text-sm font-semibold text-neutral-950">
              Salas cadastradas ({salas.length})
            </h2>
            {salas.length === 0 ? (
              <p className="text-sm text-neutral-400">Nenhuma sala cadastrada.</p>
            ) : (
              <ul className="space-y-2">
                {salas.map((sala) => {
                  const isEditing = editingSalaId === sala.id;
                  return (
                    <li key={sala.id} className="rounded-md border border-neutral-100">
                      {isOrganizador && isEditing ? (
                        <div className="space-y-2 p-3">
                          <input
                            className={inputCls}
                            defaultValue={sala.nome}
                            placeholder="Nome"
                            onChange={(e) => setEditingSala((prev) => ({ ...prev, nome: e.target.value }))}
                          />
                          <input
                            className={inputCls}
                            type="number"
                            min={1}
                            defaultValue={sala.capacidade}
                            placeholder="Capacidade"
                            onChange={(e) => setEditingSala((prev) => ({ ...prev, capacidade: Number(e.target.value) }))}
                          />
                          <select
                            className={selectCls}
                            defaultValue={sala.tipo}
                            onChange={(e) => setEditingSala((prev) => ({ ...prev, tipo: e.target.value as "sala" | "laboratorio" }))}
                          >
                            <option value="sala">Sala</option>
                            <option value="laboratorio">Laboratório</option>
                          </select>
                          <select
                            className={selectCls}
                            defaultValue={sala.predioId}
                            onChange={(e) => setEditingSala((prev) => ({ ...prev, predioId: e.target.value }))}
                          >
                            {predios.map((p) => (
                              <option key={p.id} value={p.id}>{p.nome}</option>
                            ))}
                          </select>
                          {editError && <p className="text-xs text-red-600">{editError}</p>}
                          <div className="flex gap-2">
                            <button
                              onClick={() => handleSalvarSala(sala.id)}
                              className="h-8 flex-1 rounded-md bg-indigo-600 text-xs font-medium text-white hover:bg-indigo-700"
                            >
                              Salvar
                            </button>
                            <button
                              onClick={() => { setEditingSalaId(null); setEditError(null); }}
                              className="h-8 flex-1 rounded-md border border-neutral-200 text-xs text-neutral-600 hover:bg-neutral-50"
                            >
                              Cancelar
                            </button>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center justify-between px-3 py-2 text-sm">
                          <div>
                            <span className="font-medium text-neutral-800">{sala.nome}</span>
                            <span className="ml-2 text-xs text-neutral-400">
                              {sala.tipo} · {sala.capacidade} lugares
                            </span>
                          </div>
                          {isOrganizador && (
                            <span className="flex items-center gap-2">
                              <button
                                onClick={() => { setEditingSalaId(sala.id); setEditingSala({}); setEditError(null); }}
                                className="text-xs text-neutral-500 hover:text-neutral-800"
                              >
                                Editar
                              </button>
                              <button
                                onClick={() => handleExcluirSala(sala.id)}
                                className="text-xs text-red-500 hover:text-red-700"
                              >
                                Excluir
                              </button>
                            </span>
                          )}
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
