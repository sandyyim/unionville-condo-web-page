import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 80,
          background: "#302C29",
          color: "#F7F3EE",
        }}
      >
        <div
          style={{
            fontSize: 28,
            letterSpacing: 6,
            textTransform: "uppercase",
            color: "#E3DBD0",
            marginBottom: 24,
          }}
        >
          Markham
        </div>
        <div style={{ fontSize: 72, fontWeight: 600, lineHeight: 1.05 }}>
          Unionville
        </div>
        <div style={{ fontSize: 32, marginTop: 24, color: "#D6C4AF" }}>
          Unionville Condominium living in coveted neighborhoods
        </div>
      </div>
    ),
    { ...size },
  );
}
