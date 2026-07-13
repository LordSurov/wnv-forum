import { cn } from "@/lib/utils";

export function LogoMark({ className }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/logo-mark.png"
      alt="Женщины нового времени"
      className={cn("h-9 w-auto", className)}
    />
  );
}

export function Logo({
  className,
  onDark = false,
}: {
  className?: string;
  onDark?: boolean;
}) {
  return (
    <div className={cn("flex items-center gap-3", className)}>
      <LogoMark className="h-10" />
      <div className="leading-none">
        <div
          className={cn(
            "text-[10px] font-semibold tracking-[0.22em]",
            onDark ? "text-blue-300" : "text-blue",
          )}
        >
          ФОРУМ
        </div>
        <div
          className={cn(
            "mt-1 text-[13px] font-extrabold leading-tight tracking-tight",
            onDark ? "text-white" : "text-navy",
          )}
        >
          ЖЕНЩИНЫ
          <br />
          НОВОГО ВРЕМЕНИ
        </div>
      </div>
    </div>
  );
}
