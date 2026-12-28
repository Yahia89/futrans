import Link from "next/link";
import type { ReactNode } from "react";
import { addressLines } from "@/lib/metadata";

interface PolicySection {
  id: string;
  title: string;
  content?: string;
  items?: string[];
  subsections?: { subtitle: string; items: string[] }[];
  contact?: boolean;
  link?: { label: string; href: string };
  note?: string;
}

interface PolicyDocumentProps {
  title: string;
  summary: string;
  updated?: string;
  introduction?: string;
  sections: PolicySection[];
  children?: ReactNode;
}

function PolicyList({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-2 pl-5 marker:text-cobalt">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}

function PolicyContact() {
  return (
    <address className="not-italic">
      <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-2">
        <dt className="font-semibold text-foreground">Email</dt>
        <dd>
          <a className="text-cobalt underline underline-offset-4" href="mailto:info@futrans.us">
            info@futrans.us
          </a>
        </dd>
        <dt className="font-semibold text-foreground">Phone</dt>
        <dd>
          <a className="text-cobalt underline underline-offset-4" href="tel:6128889966">
            612-888-9966
          </a>
        </dd>
        <dt className="font-semibold text-foreground">Address</dt>
        <dd>{addressLines.join(", ")}</dd>
      </dl>
    </address>
  );
}

export default function PolicyDocument({
  title,
  summary,
  updated,
  introduction,
  sections,
  children,
}: PolicyDocumentProps) {
  return (
    <main id="main">
      <header className="bg-ivory">
        <div className="wrap py-12 md:py-16">
          <h1 className="section-title">{title}</h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-text-muted">{summary}</p>
          {updated && <p className="mt-4 text-sm font-medium">Last Updated: {updated}</p>}
        </div>
      </header>

      <div className="wrap grid items-start gap-12 py-12 lg:grid-cols-[1fr_2.5fr] lg:py-16">
        <nav aria-label={`${title} contents`} className="hidden lg:block">
          <p className="eyebrow mb-4">On this page</p>
          {sections.map(({ id, title }) => (
            <a
              key={id}
              href={`#policy-${id}`}
              className="block py-2 text-cobalt underline-offset-4 hover:underline"
            >
              {title}
            </a>
          ))}
        </nav>

        <div className="max-w-3xl divide-y divide-border text-lg leading-relaxed text-text-muted">
          {introduction && <p className="pb-8">{introduction}</p>}
          {sections.map((section) => (
            <section
              key={section.id}
              id={`policy-${section.id}`}
              className="space-y-4 py-8 first:pt-0 last:pb-0"
            >
              <h2 className="text-2xl font-semibold tracking-tight text-foreground">
                {section.title}
              </h2>
              {section.content && <p>{section.content}</p>}
              {section.items && <PolicyList items={section.items} />}
              {section.subsections?.map(({ subtitle, items }) => (
                <div key={subtitle}>
                  <h3 className="mb-2 font-semibold text-foreground">{subtitle}</h3>
                  <PolicyList items={items} />
                </div>
              ))}
              {section.contact && <PolicyContact />}
              {section.link && (
                <Link
                  href={section.link.href}
                  className="inline-block font-medium text-cobalt underline underline-offset-4"
                >
                  {section.link.label}
                </Link>
              )}
              {section.note && <p className="border-l-2 border-tangerine pl-4">{section.note}</p>}
            </section>
          ))}
          {children}
        </div>
      </div>
    </main>
  );
}
