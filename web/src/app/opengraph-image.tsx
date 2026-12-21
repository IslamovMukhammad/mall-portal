import { ImageResponse } from "next/og";

export const alt = "Infinity Mall: do'konlar, qavatlar xaritasi va aksiyalar";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// The link preview shown in Telegram, Instagram and search results.
export default function OpengraphImage() {
  const floors = [
    { level: 3, color: "#b2304a", text: "Bolalar, sport, uy, kafe" },
    { level: 2, color: "#975f0e", text: "Ayollar va erkaklar kiyimi" },
    { level: 1, color: "#2350a8", text: "Poyabzal, go'zallik, elektronika" },
  ];
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", padding: 72, background: "#ffffff", color: "#15233b" }}>
        <div style={{ fontSize: 88, fontWeight: 800, letterSpacing: -2 }}>Infinity Mall</div>
        <div style={{ fontSize: 36, color: "#5b6577", marginTop: 12 }}>Kerakli do'konni uydan turib toping</div>
        <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: "auto" }}>
          {floors.map((f) => (
            <div key={f.level} style={{ display: "flex", alignItems: "center", gap: 24 }}>
              <div style={{ width: 72, height: 56, borderRadius: 12, background: f.color, color: "#fff", fontSize: 36, fontWeight: 800, display: "flex", alignItems: "center", justifyContent: "center" }}>
                {f.level}
              </div>
              <div style={{ fontSize: 30 }}>{f.text}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
