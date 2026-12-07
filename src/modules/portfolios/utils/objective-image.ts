import { OBJECTIVE_OPTIONS } from "@/modules/portfolios/creation/constants/creation";

const IMAGES_BASE_URL = "https://storage.googleapis.com/racional-images/portfolios";

const OBJECTIVE_IMAGE = {
  TRAVEL: `${IMAGES_BASE_URL}/plane.png`,
  HOME: `${IMAGES_BASE_URL}/sofa.png`,
  EMERGENCY: `${IMAGES_BASE_URL}/bill.png`,
  EDUCATION: `${IMAGES_BASE_URL}/college.png`,
  GENERAL: `${IMAGES_BASE_URL}/money-bag.png`,
  RETIREMENT: `${IMAGES_BASE_URL}/retire.png`,
  CHILDREN: `${IMAGES_BASE_URL}/teenagers.png`,
} as const;

const LEGACY_OBJECTIVE_IMAGES = new Map<string, string>([
  ["0", OBJECTIVE_IMAGE.TRAVEL],
  ["1", OBJECTIVE_IMAGE.HOME],
  ["2", OBJECTIVE_IMAGE.EMERGENCY],
  ["3", OBJECTIVE_IMAGE.EDUCATION],
  ["4", OBJECTIVE_IMAGE.GENERAL],
  ["5", OBJECTIVE_IMAGE.RETIREMENT],
  ["6", OBJECTIVE_IMAGE.CHILDREN],
  ["7", OBJECTIVE_IMAGE.EMERGENCY],
  ["Viajar", OBJECTIVE_IMAGE.TRAVEL],
  ["Vivienda", OBJECTIVE_IMAGE.HOME],
  ["Emergencias", OBJECTIVE_IMAGE.EMERGENCY],
  ["Estudios", OBJECTIVE_IMAGE.EDUCATION],
  ["Generales", OBJECTIVE_IMAGE.GENERAL],
  ["Conservador", OBJECTIVE_IMAGE.GENERAL],
  ["Moderado", OBJECTIVE_IMAGE.GENERAL],
  ["Agresivo", OBJECTIVE_IMAGE.GENERAL],
  ["Pensión", OBJECTIVE_IMAGE.RETIREMENT],
  ["Pension", OBJECTIVE_IMAGE.RETIREMENT],
  ["Hijos", OBJECTIVE_IMAGE.CHILDREN],
  ["Children", OBJECTIVE_IMAGE.CHILDREN],
  ["children", OBJECTIVE_IMAGE.CHILDREN],
  ["Depósito a Plazo", OBJECTIVE_IMAGE.EMERGENCY],
  ["DAP", OBJECTIVE_IMAGE.EMERGENCY],
]);

export function objectiveImageFor(objective: string | undefined): string {
  const option = OBJECTIVE_OPTIONS.find((item) => item.value === objective);
  if (option) return option.image;
  return LEGACY_OBJECTIVE_IMAGES.get(String(objective)) ?? OBJECTIVE_IMAGE.GENERAL;
}
