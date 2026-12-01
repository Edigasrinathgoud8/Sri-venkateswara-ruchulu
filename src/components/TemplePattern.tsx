import React from "react";

export function BrandCrest({ className = "w-11 h-11" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 72 72"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer Ornamental Scalloped Gold Halo */}
      <circle
        cx="36"
        cy="36"
        r="34"
        stroke="#C89B3C"
        strokeWidth="1.5"
        strokeDasharray="2.5 2.5"
      />
      <circle
        cx="36"
        cy="36"
        r="30.5"
        stroke="#E6C15A"
        strokeWidth="1.8"
      />
      {/* Heritage Maroon Sanctum Seal */}
      <circle
        cx="36"
        cy="36"
        r="27.5"
        fill="currentColor"
        className="text-[#6D1D26] dark:text-[#2A0E12]"
      />
      {/* Subtle Inner Gold Filigree Ring */}
      <circle
        cx="36"
        cy="36"
        r="24.5"
        stroke="#D4AF37"
        strokeWidth="0.9"
        strokeOpacity="0.65"
      />
      {/* Temple Gopuram Arch Top Accent */}
      <path
        d="M27 17L36 11.5L45 17"
        stroke="#F4D57A"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeOpacity="0.75"
      />
      {/* Tirupati Sri Venkateswara Namam */}
      <path
        d="M24 22V37.5C24 44.5 29.2 49.5 36 49.5C42.8 49.5 48 44.5 48 37.5V22"
        stroke="#F3D778"
        strokeWidth="3.4"
        strokeLinecap="round"
      />
      {/* Sacred Central Flame / Tilak */}
      <path
        d="M36 18.5C38.4 23.2 39.8 27 39.8 32.5C39.8 37.6 38.1 41.2 36 43.8C33.9 41.2 32.2 37.6 32.2 32.5C32.2 27 33.6 23.2 36 18.5Z"
        fill="#FBE79D"
      />
      {/* Temple Pedestal Base */}
      <path
        d="M21 53.5H51"
        stroke="#E6C15A"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="17.5" cy="36" r="1.5" fill="#E6C15A" />
      <circle cx="54.5" cy="36" r="1.5" fill="#E6C15A" />
    </svg>
  );
}

export function TempleDivider({ className = "" }: { className?: string }) {
  return (
    <div
      className={`flex items-center justify-center gap-3 my-4 ${className}`}
      aria-hidden="true"
    >
      <span className="h-[1px] w-16 sm:w-28 bg-gradient-to-r from-transparent via-amber-500/75 to-amber-500" />
      <svg
        width="36"
        height="20"
        viewBox="0 0 36 20"
        fill="none"
        className="text-amber-600 dark:text-amber-400 shrink-0"
      >
        <path
          d="M18 1.5L23.5 10L18 18.5L12.5 10L18 1.5Z"
          stroke="currentColor"
          strokeWidth="1.5"
          fill="currentColor"
          fillOpacity="0.18"
        />
        <circle cx="18" cy="10" r="2.2" fill="currentColor" />
        <circle cx="6" cy="10" r="1.8" fill="currentColor" />
        <circle cx="30" cy="10" r="1.8" fill="currentColor" />
      </svg>
      <span className="h-[1px] w-16 sm:w-28 bg-gradient-to-l from-transparent via-amber-500/75 to-amber-500" />
    </div>
  );
}

export function TempleArchBorder() {
  return (
    <div
      className="h-3.5 w-full bg-repeat-x opacity-90"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='14' viewBox='0 0 40 14' fill='none' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M0 14C7 14 10 2.5 20 2.5C30 2.5 33 14 40 14' stroke='%23C89B3C' stroke-width='1.5' fill='none'/%3E%3Ccircle cx='20' cy='8' r='2' fill='%23C89B3C'/%3E%3Ccircle cx='0' cy='12' r='1.2' fill='%23C89B3C'/%3E%3C/svg%3E")`,
      }}
      aria-hidden="true"
    />
  );
}

export function HeritageCornerMotif({
  position = "top-left",
}: {
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}) {
  const rotate =
    position === "top-right"
      ? "rotate-90"
      : position === "bottom-right"
      ? "rotate-180"
      : position === "bottom-left"
      ? "-rotate-90"
      : "";
  const posClass =
    position === "top-left"
      ? "top-2.5 left-2.5"
      : position === "top-right"
      ? "top-2.5 right-2.5"
      : position === "bottom-right"
      ? "bottom-2.5 right-2.5"
      : "bottom-2.5 left-2.5";

  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={`pointer-events-none absolute w-6 h-6 text-amber-500/55 ${posClass} ${rotate}`}
      aria-hidden="true"
    >
      <path
        d="M2 22V6C2 3.8 3.8 2 6 2H22"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M6 15V7.5C6 6.7 6.7 6 7.5 6H15"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
      />
      <circle cx="9.5" cy="9.5" r="1.5" fill="currentColor" />
    </svg>
  );
}
