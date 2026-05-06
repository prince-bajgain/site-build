import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-white px-8">
      <div className="text-center">
        <h1
          className="leading-none text-[#111]"
          style={{
            fontSize: "clamp(5rem, 15vw, 9rem)",
            fontWeight: 300,
            letterSpacing: "-0.03em",
          }}
        >
          404
        </h1>

        <div className="mx-auto my-7 h-px w-8 bg-[#C9960C]" />

        <p
          className="mb-2 text-[#333]"
          style={{
            fontSize: "clamp(1.1rem, 3vw, 1.5rem)",
            fontWeight: 300,
            // fontStyle: "italic",
            letterSpacing: "0.01em",
          }}
        >
          Page not found
        </p>

        <p className="mb-10 text-[12px] font-light tracking-[0.05em] text-[#999]">
          This page doesn&apos;t exist or has been moved.
        </p>

        <Link
          href="/"
          className="border p-2 border-[#C9960C] text-base font-normal tracking-[0.18em] text-[#C9960C] transition-opacity duration-200 hover:opacity-60"
          style={{
            textTransform: "uppercase",
          }}
        >
          Return to Home
        </Link>
      </div>
    </div>
  );
}
