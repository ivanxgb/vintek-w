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
           <path d="M 20 10 C 5 35, 25 80, 50 95 C 42 70, 35 50, 45 25 Z" fill="#D0F224" />
           <path d="M 80 10 C 95 35, 75 80, 50 95 C 58 70, 65 50, 55 25 Z" fill="#ffffff" />
        </svg>
      </div>
    ),
    {
      ...size,
    }
  );
}
