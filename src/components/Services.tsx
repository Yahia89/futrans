import { ArrowDownRightIcon } from "@phosphor-icons/react/dist/ssr";

const services = [
  {
    title: "Medical appointments",
    description:
      "Arrange non-emergency medical transportation (NEMT) for dialysis, therapy, specialist visits and follow-up care.",
    icon: (
      <>
        <rect x="13" y="16" width="47" height="40" rx="6" fill="white" />
        <path d="M13 28h47M25 10v11m22-11v11" />
        <path d="M33 32h7v6h6v7h-6v6h-7v-6h-6v-7h6z" fill="var(--color-tangerine)" stroke="none" />
      </>
    ),
  },
  {
    title: "Accessible vans",
    description:
      "Let us know what mobility equipment you use so we can match you with a standard or wheelchair-accessible van.",
    icon: (
      <>
        <path d="M7 49V24a6 6 0 0 1 6-6h36c4 0 6 1 8 5l7 12 5 4v10H7Z" fill="white" />
        <path d="M47 18v17h17M7 41h62" />
        <g fill="var(--color-periwinkle)">
          <path d="M14 25h10v9H14zM31 25h9v9h-9z" />
        </g>
        <circle cx="20" cy="50" r="6" fill="white" />
        <circle cx="56" cy="50" r="6" fill="white" />
      </>
    ),
  },
  {
    title: "Waiver transportation",
    description:
      "Coordinate approved trips to work, day programs and community activities through Minnesota’s CADI, BI, EW and DD waivers.",
    icon: (
      <>
        <path d="m9 28 23-8 17 7 15-5v29l-15 5-17-7-23 8z" fill="white" />
        <path d="M49 56V41M32 49V35" />
        <path
          d="M55 22c0 8-12 19-12 19S31 30 31 22a12 12 0 0 1 24 0Z"
          fill="var(--color-tangerine)"
        />
        <circle cx="43" cy="22" r="4" fill="white" />
        <path d="M16 44q6-9 14-4t13 4" strokeDasharray="2 5" />
      </>
    ),
  },
];

export default function Services() {
  return (
    <section id="services" className="wrap py-14 lg:py-20">
      <div className="mb-10 flex flex-wrap items-center justify-between gap-x-6">
        <h2 className="section-title">Our services</h2>
        <a className="text-link text-cobalt" href="#how-it-works">
          How it works <ArrowDownRightIcon aria-hidden weight="bold" size={18} />
        </a>
      </div>
      <ul className="grid gap-9 md:grid-cols-3 lg:gap-16">
        {services.map(({ title, description, icon }) => (
          <li key={title}>
            <svg
              width="76"
              height="64"
              viewBox="0 0 76 64"
              aria-hidden="true"
              fill="none"
              stroke="currentColor"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="24" cy="24" r="22" fill="var(--color-ivory)" stroke="none" />
              {icon}
            </svg>
            <h3 className="mt-4 text-2xl font-semibold tracking-tight">{title}</h3>
            <p className="mt-2 max-w-md text-lg leading-relaxed text-text-muted">{description}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
