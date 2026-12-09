import { asset } from "@/lib/utils";

export function Avatar({ size, className = "" }: { size: number; className?: string }) {
  return (
    <span
      className={`relative inline-block shrink-0 rounded-full bg-gradient-to-br from-violet via-blue to-cyan p-[2px] ${className}`}
      style={{ width: size, height: size }}
    >
      {/* Source image has a white ring; scaling crops it out. */}
      <span className="block h-full w-full overflow-hidden rounded-full bg-bg2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={asset("profile.jpg")}
          alt="Portrait of Prabu K"
          width={size}
          height={size}
          className="h-full w-full scale-[1.3] object-cover object-[50%_28%]"
        />
      </span>
    </span>
  );
}
