import { ArrowDownIcon, ArrowRightIcon } from "@phosphor-icons/react/dist/ssr";
import { Newsreader } from "next/font/google";
import { getImageProps } from "next/image";
import Link from "next/link";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: "500",
  style: "italic",
});

export default function Hero() {
  const common = { alt: "", sizes: "100vw", loading: "eager", fetchPriority: "high" } as const;
  const { props: portrait } = getImageProps({
    ...common,
    src: "/horizon/horizon-vertical.webp",
    width: 941,
    height: 1672,
  });
  const { props: wide } = getImageProps({
    ...common,
    src: "/horizon/horizon-wide.webp",
    sizes: "(max-width: 1120px) 1380px, 123vw",
    width: 2172,
    height: 724,
  });

  return (
    <section className="hero" aria-labelledby="hero-title">
      <picture>
        <source
          media="(min-width: 48rem)"
          srcSet={wide.srcSet}
          sizes={wide.sizes}
          width={wide.width}
          height={wide.height}
        />
        <img {...portrait} alt="" className="hero-art" />
      </picture>
      <div className="wrap">
        <p className="eyebrow mb-4 justify-center md:mb-6 md:justify-start">
          NEMT &amp; waiver services
        </p>
        <h1 className="hero-title" id="hero-title">
          Medical rides in
          <br />
          the <em className={newsreader.className}>Twin Cities</em>
          <span className="text-tangerine">.</span>
        </h1>
        <p className="mx-auto mt-4 max-w-[30rem] text-balance text-lg leading-[1.5] text-[#304668] md:mx-0 md:w-[51%] lg:max-w-[34rem] lg:text-xl">
          We offer wheelchair-accessible rides to appointments, work and day programs across all
          seven metro counties.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 min-[375px]:gap-x-5 sm:gap-x-8 md:mt-8 md:justify-start">
          <Link className="button px-4 min-[375px]:px-5 sm:px-7 md:text-lg" href="/referral">
            Make a referral <ArrowRightIcon aria-hidden weight="bold" size={19} />
          </Link>
          <a className="text-link" href="#services">
            Our services <ArrowDownIcon aria-hidden size={18} />
          </a>
        </div>
      </div>
    </section>
  );
}
