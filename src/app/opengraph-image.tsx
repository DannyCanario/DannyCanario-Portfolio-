import { ImageResponse } from "next/og";

import { site } from "@/content/site";

export const alt =
  "Daniel Fabelo — Full Stack Developer especializado en Data & IA";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          position: "relative",
          overflow: "hidden",
          backgroundColor: "#060709",
          color: "#ece8df",
          padding: "56px 68px",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            backgroundImage:
              "linear-gradient(rgba(236,232,223,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(236,232,223,0.05) 1px, transparent 1px)",
            backgroundSize: "80px 80px",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -150,
            top: -170,
            width: 560,
            height: 560,
            display: "flex",
            borderRadius: "50%",
            border: "1px solid rgba(201,255,77,0.28)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: -40,
            top: -60,
            width: 340,
            height: 340,
            display: "flex",
            borderRadius: "50%",
            border: "1px solid rgba(201,255,77,0.14)",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: 104,
            top: 190,
            width: 22,
            height: 22,
            display: "flex",
            borderRadius: "50%",
            backgroundColor: "#c9ff4d",
          }}
        />

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            fontSize: 17,
            letterSpacing: 3,
            color: "#8c919c",
          }}
        >
          <span>PORTFOLIO / 2026</span>
          <span>LAS PALMAS, ES</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 19,
              letterSpacing: 4,
              color: "#c9ff4d",
            }}
          >
            <span
              style={{
                display: "flex",
                width: 9,
                height: 9,
                marginRight: 14,
                borderRadius: "50%",
                backgroundColor: "#c9ff4d",
              }}
            />
            DISPONIBLE PARA NUEVOS PROYECTOS
          </div>
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              marginTop: 24,
              fontSize: 122,
              lineHeight: 0.92,
              letterSpacing: -5,
            }}
          >
            <span>Daniel</span>
            <span style={{ fontStyle: "italic", color: "#c9ff4d" }}>
              Fabelo.
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-end",
            paddingTop: 24,
            borderTop: "1px solid rgba(236,232,223,0.18)",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 29 }}>
              Full Stack Developer · Data &amp; IA
            </span>
            <span
              style={{ fontSize: 19, marginTop: 8, color: "#8c919c" }}
            >
              Del tráfico de mercancías al tráfico de datos.
            </span>
          </div>
          <span style={{ fontSize: 18, letterSpacing: 2, color: "#8c919c" }}>
            {site.url.replace(/^https?:\/\//, "")}
          </span>
        </div>
      </div>
    ),
    size,
  );
}
