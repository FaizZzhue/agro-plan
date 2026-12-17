import { serializeRecord } from "@/lib/serialize";
import type { CreateBlockInput, UpdateBlockInput } from "@/schemas/block";
import * as blockRepo from "@/server/repositories/block.repository";

export type ServiceOutcome<T> =
  | { ok: true; data: T }
  | { ok: false; status: number; code: string; message: string };

export async function getBlocks(filter: blockRepo.BlockFilter) {
  const blocks = await blockRepo.listBlocks(filter);
  return serializeRecord(blocks);
}

export async function createNewBlock(
  input: CreateBlockInput,
): Promise<ServiceOutcome<ReturnType<typeof serializeRecord>>> {
  const normalizedCode = input.code.trim().toUpperCase();
  const existing = await blockRepo.findBlockByCode(normalizedCode);
  if (existing) {
    return {
      ok: false,
      status: 409,
      code: "CONFLICT",
      message: `Kode blok '${normalizedCode}' sudah terdaftar.`,
    };
  }

  const created = await blockRepo.createBlock({
    ...input,
    code: normalizedCode,
  });
  return { ok: true, data: serializeRecord(created) };
}

export async function editBlock(
  id: string,
  input: UpdateBlockInput,
): Promise<ServiceOutcome<ReturnType<typeof serializeRecord>>> {
  const current = await blockRepo.findBlockById(id);
  if (!current) {
    return {
      ok: false,
      status: 404,
      code: "NOT_FOUND",
      message: "Blok tidak ditemukan.",
    };
  }

  if (input.code && input.code.toUpperCase() !== current.code) {
    const duplicate = await blockRepo.findBlockByCode(input.code.toUpperCase());
    if (duplicate) {
      return {
        ok: false,
        status: 409,
        code: "CONFLICT",
        message: `Kode blok '${input.code.toUpperCase()}' sudah digunakan blok lain.`,
      };
    }
  }

  const updated = await blockRepo.updateBlock(id, input);
  return { ok: true, data: serializeRecord(updated) };
}

export async function archiveBlock(
  id: string,
): Promise<ServiceOutcome<ReturnType<typeof serializeRecord>>> {
  const current = await blockRepo.findBlockById(id);
  if (!current) {
    return {
      ok: false,
      status: 404,
      code: "NOT_FOUND",
      message: "Blok tidak ditemukan.",
    };
  }

  const archived = await blockRepo.deactivateBlock(id);
  return { ok: true, data: serializeRecord(archived) };
}
