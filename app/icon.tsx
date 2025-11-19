import { ImageResponse } from "next/og";

export const runtime = "edge";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(
    (
      <div
        style={{
          background: "transparent",
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <svg
          width="32"
          height="32"
          viewBox="0 0 100 100"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
           <path d="M 10 10 L 30 10 L 50 75 L 30 75 Z" fill="#D0F224" />
           <path d="M 40 10 L 60 10 L 53 35 L 75 10 L 95 10 L 50 100 L 40 10 Z" fill="#ffffff" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
