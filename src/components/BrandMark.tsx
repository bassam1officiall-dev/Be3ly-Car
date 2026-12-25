import React from "react";

interface BrandMarkProps {
  variant?: "dark" | "light";
  showWordmark?: boolean;
}

export function BrandMark({ variant = "dark", showWordmark = true }: BrandMarkProps) {
  const wordmarkColor = variant === "dark" ? "#FFFFFF" : "#14161A";
  const subBg = variant === "dark" ? "#14161A" : "transparent";

  return (
    <span
      className="inline-flex items-center gap-2 shrink-0"
      style={{ backgroundColor: subBg }}
    >
      <svg
        width="34"
        height="24"
        viewBox="0 0 68 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <path
          d="M6 44L22 6H31L18 36H29L25 44H6Z"
          fill="#C0111F"
        />
        <path
          d="M28 6H50C57 6 61 11 59 18C57.5 23 53.5 26 48 27L58 44H46L37 28H33L28 6ZM37 14L39.5 21H46C48.5 21 50 19.5 50.5 17.5C51 15.5 49.5 14 47 14H37Z"
          fill="#C0111F"
        />
        <path
          d="M20 30L24 19L29 30H20Z"
          fill={variant === "dark" ? "#14161A" : "#FFFFFF"}
        />
      </svg>
      {showWordmark && (
        <span
          className="b3-ltr font-display text-[15px] font-extrabold tracking-normal whitespace-nowrap"
          style={{ color: wordmarkColor }}
        >
          BE3LY CAR
        </span>
      )}
    </span>
  );
}
