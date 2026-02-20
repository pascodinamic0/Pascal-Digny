/**
 * Client logo filenames in public/Client-Logos (order preserved for display).
 * Logos that are light/white and need invert on light theme for visibility.
 */
export const CLIENT_LOGO_FILES = [
  "Africa Vibe Coders .png",
  "Alignment -Press Logo.jpeg",
  "Amahindura.png",
  "Artistic log_edited.webp",
  "CNRD.png",
  "Choosen Arrow Foundation.jpg",
  "DeineWebLogo.png",
  "Fremo Mediacal and birth center .jpg",
  "Laricharde Sarl.png",
  "Pepea.jpeg",
  "Precision.png",
  "Rural Digital Logo.jpeg",
  "Scorpion-Control-Project-1536x1536.jpeg",
  "Shep Engineering.jpg",
  "Smart Football Academy.png",
  "Turi-Furniture.png",
  "Yeda.jpeg",
  "glamsquadkenya.jpeg",
  "logo_FRM.png",
  "the_owner_agency.jpeg",
] as const;

/** Filenames of logos that are white/light and need invert on light theme */
export const LIGHT_LOGO_FILES = new Set<string>(["DeineWebLogo.png"]);

export function isLightLogo(filename: string): boolean {
  return LIGHT_LOGO_FILES.has(filename);
}
