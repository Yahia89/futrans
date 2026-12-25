import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CaretRightIcon, MapPinIcon, PhoneCallIcon } from "@phosphor-icons/react/dist/ssr";
import { counties } from "@/lib/locations";
import { pageMetadata } from "@/lib/metadata";

interface Props {
  params: Promise<{ slug: string }>;
}

async function getCounty(params: Props["params"]) {
  const { slug } = await params;
  const county = counties.find((entry) => entry.slug === slug);
  if (!county) notFound();
  return county;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const county = await getCounty(params);
  return pageMetadata(
    `/locations/${county.slug}`,
    `${county.name} NEMT & Waiver Rides`,
    county.description,
  );
}

export function generateStaticParams() {
  return counties.map(({ slug }) => ({ slug }));
}

export default async function LocationPage({ params }: Props) {
  const county = await getCounty(params);

  return (
    <main id="main">
      <header className="bg-ivory">
        <div className="wrap grid items-center gap-8 py-12 md:grid-cols-[1.65fr_1fr] md:py-16">
          <div>
            <nav
              aria-label="Breadcrumb"
              className="mb-6 flex flex-wrap items-center gap-2 text-sm font-medium"
            >
              <Link href="/" className="text-cobalt underline underline-offset-4">
                Home
              </Link>
              <CaretRightIcon aria-hidden size={14} />
              <span aria-current="page">{county.name}</span>
            </nav>
            <h1 className="section-title text-balance">
              Medical and waiver transportation in {county.name}
            </h1>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-text-muted">
              {county.description}
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href="tel:6128889966" className="button">
                <PhoneCallIcon aria-hidden size={20} />
                Book a ride
              </a>
              <Link href="/referral" className="button button-outline">
                Make a referral
              </Link>
            </div>
          </div>
          <Image
            src="/horizon/horizon-mark.webp"
            alt=""
            width={768}
            height={768}
            sizes="(min-width: 1280px) 416px, (min-width: 768px) 35vw, 224px"
            className="mx-auto h-auto w-full max-w-56 md:max-w-[26rem]"
            loading="eager"
          />
        </div>
      </header>

      <section className="wrap py-12 md:py-16">
        <h2 className="text-3xl font-semibold tracking-tight">Cities we serve in {county.name}</h2>
        <p className="mt-4 max-w-2xl text-lg leading-relaxed text-text-muted">
          We provide non-emergency medical transportation (NEMT) and waiver rides throughout{" "}
          {county.name}, including these communities.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {county.cities.map((city) => (
            <li
              key={city}
              className="flex items-center gap-3 border-t border-border pt-4 text-lg font-medium"
            >
              <MapPinIcon aria-hidden className="text-cobalt" size={22} />
              {city}
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-2xl text-lg leading-relaxed">
          Call{" "}
          <a
            href="tel:6128889966"
            className="whitespace-nowrap font-semibold text-cobalt underline underline-offset-4"
          >
            (612) 888-9966
          </a>{" "}
          to confirm a pickup address or schedule a trip to an appointment or day program.
        </p>
      </section>
    </main>
  );
}
