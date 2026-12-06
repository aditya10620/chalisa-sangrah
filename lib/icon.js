import { ImageResponse } from "next/og";

export function makeIcon(size) {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#e65100",
        }}
      >
        <svg width={size * 0.66} height={size * 0.66} viewBox="0 0 100 100">
          <g fill="none" stroke="#fff8ec" strokeWidth="9">
            <path d="M50 50V10H85" />
            <path d="M50 50H90V85" />
            <path d="M50 50V90H15" />
            <path d="M50 50H10V15" />
          </g>
          <g fill="#fff8ec">
            <circle cx="30" cy="30" r="4.5" />
            <circle cx="70" cy="30" r="4.5" />
            <circle cx="70" cy="70" r="4.5" />
            <circle cx="30" cy="70" r="4.5" />
          </g>
        </svg>
      </div>
    ),
    { width: size, height: size }
  );
}