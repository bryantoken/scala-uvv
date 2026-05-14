"use server";

import { getSession } from "../lib/session";

const apiUrl = process.env.SCALA_API_URL ?? "http://localhost:3001";

export type Predio = {
  id: string;
  nome: string;
  espacos: Espaco[];
};

export type Espaco = {
  id: string;
  nome: string;
  capacidade: number;
  tipo: "sala" | "laboratorio";
  predioId: string;
};

type ActionState = { error?: string; success?: boolean };

async function getAuthHeaders() {
  const session = await getSession();
  if (!session) throw new Error("Sessão expirada.");
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${session.token}`,
  };
}

export async function listarPredios(): Promise<Predio[]> {
  const headers = await getAuthHeaders();
  const res = await fetch(`${apiUrl}/espacos/predios`, { headers, cache: "no-store" });
  if (!res.ok) return [];
  return res.json();
}

export async function listarSalas(): Promise<Espaco[]> {
  const headers = await getAuthHeaders();
  const res = await fetch(`${apiUrl}/espacos/salas`, { headers, cache: "no-store" });
  if (!res.ok) return [];
  return res.json();
}

export async function criarPredio(_: ActionState, formData: FormData): Promise<ActionState> {
  const nome = String(formData.get("nome") ?? "").trim();
  if (!nome) return { error: "Informe o nome do prédio." };

  try {
    const headers = await getAuthHeaders();
    const res = await fetch(`${apiUrl}/espacos/predios`, {
      method: "POST",
      headers,
      body: JSON.stringify({ nome }),
    });
    if (!res.ok) return { error: "Erro ao criar prédio." };
    return { success: true };
  } catch {
    return { error: "Não foi possível conectar ao servidor." };
  }
}

export async function criarSala(_: ActionState, formData: FormData): Promise<ActionState> {
  const nome = String(formData.get("nome") ?? "").trim();
  const capacidade = Number(formData.get("capacidade"));
  const tipo = String(formData.get("tipo")) as "sala" | "laboratorio";
  const predioId = String(formData.get("predioId") ?? "").trim();

  if (!nome || !capacidade || !tipo || !predioId)
    return { error: "Preencha todos os campos." };

  try {
    const headers = await getAuthHeaders();
    const res = await fetch(`${apiUrl}/espacos/salas`, {
      method: "POST",
      headers,
      body: JSON.stringify({ nome, capacidade, tipo, predioId }),
    });
    if (!res.ok) return { error: "Erro ao criar sala." };
    return { success: true };
  } catch {
    return { error: "Não foi possível conectar ao servidor." };
  }
}

export async function editarPredio(id: string, nome: string): Promise<ActionState> {
  if (!nome.trim()) return { error: "Informe o nome do prédio." };
  try {
    const headers = await getAuthHeaders();
    const res = await fetch(`${apiUrl}/espacos/predios/${id}`, {
      method: "PATCH",
      headers,
      body: JSON.stringify({ nome: nome.trim() }),
    });
    if (!res.ok) return { error: "Erro ao atualizar prédio." };
    return { success: true };
  } catch {
    return { error: "Não foi possível conectar ao servidor." };
  }
}

export async function editarSala(id: string, dados: { nome?: string; capacidade?: number; tipo?: "sala" | "laboratorio"; predioId?: string }): Promise<ActionState> {
  try {
    const headers = await getAuthHeaders();
    const res = await fetch(`${apiUrl}/espacos/salas/${id}`, {
      method: "PATCH",
      headers,
      body: JSON.stringify(dados),
    });
    if (!res.ok) return { error: "Erro ao atualizar sala." };
    return { success: true };
  } catch {
    return { error: "Não foi possível conectar ao servidor." };
  }
}

export async function excluirPredio(id: string): Promise<ActionState> {
  try {
    const headers = await getAuthHeaders();
    const res = await fetch(`${apiUrl}/espacos/predios/${id}`, { method: "DELETE", headers });
    if (!res.ok) return { error: "Não é possível excluir prédio com salas cadastradas." };
    return { success: true };
  } catch {
    return { error: "Não foi possível conectar ao servidor." };
  }
}

export async function excluirSala(id: string): Promise<ActionState> {
  try {
    const headers = await getAuthHeaders();
    const res = await fetch(`${apiUrl}/espacos/salas/${id}`, { method: "DELETE", headers });
    if (!res.ok) return { error: "Erro ao excluir sala." };
    return { success: true };
  } catch {
    return { error: "Não foi possível conectar ao servidor." };
  }
}
