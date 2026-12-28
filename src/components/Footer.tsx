import Link from "next/link";
import Image from "next/image";
import { counties } from "@/lib/locations";
import { addressLines, officeHours } from "@/lib/metadata";
import StoreBadges from "./StoreBadges";

const navigation = [
  ["Make a referral", "/referral"],
  ["Services", "/#services"],
  ["How it works", "/#how-it-works"],
  ["About us", "/#about"],
  ["Mobile app", "/#app"],
  ["FAQ", "/#faq"],
  ["Careers", "/career"],
];

export default function Footer() {
  return (
    <footer>
      <div
        id="contact"
        className="wrap footer-links grid grid-cols-2 gap-x-5 gap-y-10 py-14 md:grid-cols-3 lg:grid-cols-[1.5fr_1fr_1fr_1fr] lg:gap-x-12 lg:py-18"
      >
        <div className="col-span-2 md:col-span-3 lg:col-span-1">
          <h2 className="mb-4 text-xl font-semibold">Contact us</h2>
          <address className="space-y-2 not-italic">
            <a className="block w-fit font-semibold text-cobalt" href="tel:6128889966">
              (612) 888-9966
            </a>
            <a className="block w-fit text-cobalt" href="mailto:info@futrans.us">
              info@futrans.us
            </a>
            <p>
              {addressLines[0]}
              <br />
              {addressLines[1]}
            </p>
          </address>
          <p className="mt-2 mb-5">Daily, {officeHours.label}</p>
          <StoreBadges />
        </div>
        <nav aria-label="Footer">
          <h2 className="mb-4 text-xl font-semibold">Explore</h2>
          <ul className="space-y-2 text-text-muted">
            {navigation.map(([label, href]) => (
              <li key={href}>
                <Link href={href} prefetch={false}>
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Service areas">
          <h2 className="mb-4 text-xl font-semibold">Service areas</h2>
          <ul className="space-y-2 text-text-muted">
            {counties.map(({ name, slug }) => (
              <li key={slug}>
                <Link href={`/locations/${slug}`} prefetch={false}>
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-label="Policies" className="col-span-2 md:col-span-1">
          <h2 className="mb-4 text-xl font-semibold">Policies</h2>
          <ul className="space-y-2 text-text-muted">
            <li>
              <Link href="/privacy-policy" prefetch={false}>
                Privacy policy
              </Link>
            </li>
            <li>
              <Link href="/sms-terms" prefetch={false}>
                SMS terms of use
              </Link>
            </li>
            <li>
              <Link href="/company-policy" prefetch={false}>
                Company policy
              </Link>
            </li>
            <li>
              <a
                href="https://futuretransportion.pages.dev/Driver%20Policy.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Driver policy (PDF)
              </a>
            </li>
            <li>
              <a
                href="https://futuretransportion.pages.dev/Office%20Staff%20Policy.pdf"
                target="_blank"
                rel="noopener noreferrer"
              >
                Office staff policy (PDF)
              </a>
            </li>
          </ul>
        </nav>
      </div>
      <Link href="/" className="block" aria-label="Future Transportation home">
        <Image
          src="/horizon/future-transportation-banner.webp"
          width={2172}
          height={724}
          sizes="100vw"
          alt="Future Transportation"
          className="h-auto w-full"
        />
      </Link>
      <p className="wrap py-5 text-sm text-text-muted">
        © {new Date().getFullYear()} Future Transportation. All rights reserved.
      </p>
    </footer>
  );
}
