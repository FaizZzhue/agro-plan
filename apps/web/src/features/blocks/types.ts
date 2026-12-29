export type BlockRow = {
  id: string;
  code: string;
  name: string;
  afdeling: string;
  areaHa: number;
  plantingYear: number;
  palmCount: number | null;
  soilType: string | null;
  isActive: boolean;
};

export type BlockFormState = {
  code: string;
  name: string;
  afdeling: string;
  areaHa: string;
  plantingYear: string;
  palmCount: string;
  soilType: string;
};

export const EMPTY_BLOCK_FORM: BlockFormState = {
  code: "", name: "", afdeling: "Afdeling 1", areaHa: "", plantingYear: "2015", palmCount: "", soilType: "",
};

export function toBlockFormState(row: BlockRow): BlockFormState {
  return {
    code: row.code, name: row.name, afdeling: row.afdeling, areaHa: String(row.areaHa),
    plantingYear: String(row.plantingYear), palmCount: row.palmCount !== null ? String(row.palmCount) : "", soilType: row.soilType ?? "",
  };
}
