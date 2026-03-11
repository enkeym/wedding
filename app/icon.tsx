import { ImageResponse } from "next/og";

export const size = { width: 32, height: 32 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: 32,
          height: 32,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#2E3631",
          borderRadius: 6,
        }}
      >
        <svg width="26" height="22" viewBox="0 0 26 22" fill="none">
          <ellipse cx="10" cy="8" rx="7" ry="6.5" stroke="#CBAA96" strokeWidth="2.2" fill="none" />
          <ellipse cx="16" cy="13" rx="7" ry="6.5" stroke="#B89A86" strokeWidth="2.2" fill="none" />
        </svg>
      </div>
    ),
    { ...size }
  );
}
