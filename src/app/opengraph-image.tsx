/* eslint-disable @next/next/no-img-element */
import { siteConfig } from "@/lib/seo";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";

export const alt = `${siteConfig.title} (${siteConfig.alias})`;
export const size = {
  width: 1200,
  height: 630
};
export const contentType = "image/png";

export default async function OpenGraphImage() {
  const portraitBuffer = await readFile(
    path.join(process.cwd(), "public/images/profile-social.jpg")
  );
  const portraitSrc = `data:image/jpeg;base64,${portraitBuffer.toString("base64")}`;

  const stack = ["TypeScript", "NestJS", "Next.js", "Python", "PostgreSQL", "Redis"];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "56px 64px",
          backgroundColor: "#030014",
          backgroundImage:
            "radial-gradient(circle at 15% 20%, rgba(0, 240, 255, 0.22), transparent 45%), radial-gradient(circle at 85% 80%, rgba(153, 51, 255, 0.24), transparent 45%)",
          color: "#fafafa",
          fontFamily: "sans-serif"
        }}>
        {/* Left: Identity & Stack */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            width: "680px",
            height: "100%"
          }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px"
            }}>
            <div
              style={{
                display: "flex",
                alignItems: "center",
                padding: "8px 18px",
                borderRadius: "9999px",
                backgroundColor: "rgba(0, 240, 255, 0.12)",
                border: "1px solid rgba(0, 240, 255, 0.35)",
                color: "#00f0ff",
                fontSize: "20px",
                fontWeight: 600
              }}>
              {siteConfig.alias} • {siteConfig.location.city}, {siteConfig.location.country} • Remote
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: "16px"
            }}>
            <div
              style={{
                fontSize: "64px",
                fontWeight: 800,
                lineHeight: 1.05,
                letterSpacing: "-0.03em",
                color: "#ffffff"
              }}>
              {siteConfig.name}
            </div>
            <div
              style={{
                fontSize: "30px",
                fontWeight: 600,
                color: "#00f0ff"
              }}>
              {siteConfig.role}
            </div>
            <div
              style={{
                fontSize: "22px",
                lineHeight: 1.45,
                color: "#a1a1aa"
              }}>
              Engineering scalable backend systems, APIs, AI automation workflows, and high-performance full-stack web apps.
            </div>
          </div>

          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "10px"
            }}>
            {stack.map((tech) => (
              <div
                key={tech}
                style={{
                  display: "flex",
                  padding: "8px 16px",
                  borderRadius: "10px",
                  backgroundColor: "rgba(255, 255, 255, 0.06)",
                  border: "1px solid rgba(255, 255, 255, 0.14)",
                  color: "#e4e4e7",
                  fontSize: "18px",
                  fontWeight: 500
                }}>
                {tech}
              </div>
            ))}
          </div>
        </div>

        {/* Right: Framed Portrait & CTA */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "24px"
          }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "6px",
              borderRadius: "9999px",
              background: "linear-gradient(135deg, #00f0ff, #9933ff)",
              boxShadow: "0 0 60px rgba(0, 240, 255, 0.25)"
            }}>
            <img
              src={portraitSrc}
              alt={siteConfig.name}
              width={310}
              height={310}
              style={{
                borderRadius: "9999px",
                objectFit: "cover"
              }}
            />
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "12px 28px",
              borderRadius: "9999px",
              background: "linear-gradient(90deg, #00f0ff, #7c3aed)",
              color: "#030014",
              fontSize: "20px",
              fontWeight: 700,
              letterSpacing: "0.01em",
              boxShadow: "0 8px 30px rgba(0, 240, 255, 0.28)"
            }}>
            Explore Portfolio →
          </div>
        </div>
      </div>
    ),
    {
      ...size
    }
  );
}
