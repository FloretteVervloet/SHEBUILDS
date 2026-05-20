import Image from "next/image";

type MarqueeProps = {
  text: string;
};

export default function Marquee({ text }: MarqueeProps) {
  const items = Array.from({ length: 5 });

  return (
    <div className="marquee-group overflow-hidden border-y border-signal/30 bg-moss py-7 md:py-10">
      <div className="marquee-track animate-marquee">
        {[0, 1].map((group) => (
          <div key={group} className="flex shrink-0 items-center" aria-hidden={group === 1}>
            {items.map((_, i) => (
              <span key={i} className="flex shrink-0 items-center">
                <span className="whitespace-nowrap px-7 font-display text-3xl font-700 uppercase tracking-tight text-signal md:text-5xl">
                  {text}
                </span>
                <Image
                  src="/brand/brandmark-small.png"
                  alt=""
                  width={36}
                  height={36}
                  className="h-7 w-7 shrink-0 md:h-9 md:w-9"
                />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
