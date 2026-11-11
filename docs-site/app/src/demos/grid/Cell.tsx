import clsx from "clsx";

const PALETTE = [
  "bg-blue-500",
  "bg-emerald-500",
  "bg-amber-500",
  "bg-rose-500",
  "bg-violet-500",
  "bg-cyan-600",
  "bg-fuchsia-500",
  "bg-lime-600",
  "bg-indigo-500",
  "bg-orange-500",
  "bg-teal-500",
  "bg-pink-500",
];

export function Cell({
  children,
  tone = 0,
}: {
  children: React.ReactNode;
  tone?: number;
}) {
  return (
    <div
      className={clsx(
        "flex items-center justify-center h-12 rounded-lg px-2 text-sm text-white",
        PALETTE[tone % PALETTE.length],
      )}
    >
      {children}
    </div>
  );
}
