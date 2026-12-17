import type { Block } from "@prisma/client";
import { prisma } from "@/lib/prisma";
import type { CreateBlockInput, UpdateBlockInput } from "@/schemas/block";

export type BlockFilter = {
  search?: string;
  afdeling?: string;
  includeInactive?: boolean;
};

export async function listBlocks(filter: BlockFilter): Promise<Block[]> {
  return prisma.block.findMany({
    where: {
      ...(filter.includeInactive ? {} : { isActive: true }),
      ...(filter.afdeling ? { afdeling: filter.afdeling } : {}),
      ...(filter.search
        ? {
            OR: [
              { code: { contains: filter.search, mode: "insensitive" } },
              { name: { contains: filter.search, mode: "insensitive" } },
              { afdeling: { contains: filter.search, mode: "insensitive" } },
            ],
          }
        : {}),
    },
    orderBy: [{ afdeling: "asc" }, { code: "asc" }],
  });
}

export async function findBlockByCode(code: string): Promise<Block | null> {
  return prisma.block.findUnique({ where: { code } });
}

export async function findBlockById(id: string): Promise<Block | null> {
  return prisma.block.findUnique({ where: { id } });
}

export async function createBlock(input: CreateBlockInput): Promise<Block> {
  return prisma.block.create({
    data: {
      code: input.code.toUpperCase(),
      name: input.name,
      afdeling: input.afdeling,
      areaHa: input.areaHa,
      plantingYear: input.plantingYear,
      palmCount: input.palmCount ?? null,
      soilType: input.soilType ?? null,
    },
  });
}

export async function updateBlock(
  id: string,
  input: UpdateBlockInput,
): Promise<Block> {
  return prisma.block.update({
    where: { id },
    data: {
      ...(input.code !== undefined ? { code: input.code.toUpperCase() } : {}),
      ...(input.name !== undefined ? { name: input.name } : {}),
      ...(input.afdeling !== undefined ? { afdeling: input.afdeling } : {}),
      ...(input.areaHa !== undefined ? { areaHa: input.areaHa } : {}),
      ...(input.plantingYear !== undefined
        ? { plantingYear: input.plantingYear }
        : {}),
      ...(input.palmCount !== undefined ? { palmCount: input.palmCount } : {}),
      ...(input.soilType !== undefined ? { soilType: input.soilType } : {}),
      ...(input.isActive !== undefined ? { isActive: input.isActive } : {}),
    },
  });
}

export async function deactivateBlock(id: string): Promise<Block> {
  return prisma.block.update({
    where: { id },
    data: { isActive: false },
  });
}
