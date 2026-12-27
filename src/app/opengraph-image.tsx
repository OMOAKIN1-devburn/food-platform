import { ImageResponse } from "next/og";

export const alt = "KitchenLink: online ordering for restaurants";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", background: "#2b1f1a", color: "#fbf6ee" }}>
      <div style={{ display: "flex", fontSize: 96 }}>KitchenLink</div>
      <div style={{ display: "flex", fontSize: 40, marginTop: 24 }}>
        Online ordering for your restaurant
      </div>
    </div>,
    size,
  );
}