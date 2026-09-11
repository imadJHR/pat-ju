import { ImageResponse } from "next/og";

export const alt = "Recrutement à Casablanca — Pâtisserie Les Jumeaux";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", width: "100%", height: "100%", padding: 65, background: "#fffaf2", color: "#34231a", border: "16px solid #b9812f" }}>
      <div style={{ display: "flex", fontSize: 24, letterSpacing: 4 }}>LES JUMEAUX · CASABLANCA</div>
      <div style={{ display: "flex", flexDirection: "column", fontSize: 76, fontWeight: 800, lineHeight: 1.1 }}><span>VOTRE TALENT.</span><span style={{ color: "#b9812f" }}>NOTRE PROCHAIN CHAPITRE.</span></div>
      <div style={{ display: "flex", fontSize: 26 }}>Recrutement · Déposez votre candidature et votre CV</div>
    </div>, size,
  );
}
