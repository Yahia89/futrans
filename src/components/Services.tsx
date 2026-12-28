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
        <path
          d="M5 44v-9l4-12q1-3 5-3h23q6 0 11 4l11 10 8 3q4 2 4 6v3q0 3-4 3H10q-5 0-5-5Z"
          fill="white"
        />
        <path
          d="M11 34l3-9h23q5 0 8 3l7 6H11Z"
          fill="var(--color-periwinkle)"
        />
        <path d="M24 25v9m15-9v9M28 39h4m11 0h3" />
        <path d="M39 34v14" strokeWidth="1.5" />
        <path d="M6.5 37h4v6h-4zm56 2h4l2.5 4H64Z" fill="var(--color-tangerine)" stroke="none" />
        <circle cx="19" cy="49" r="6" fill="white" />
        <circle cx="57" cy="49" r="6" fill="white" />
        <path d="M19 49h0m38 0h0" strokeWidth="4" />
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
