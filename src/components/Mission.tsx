import { PhoneCallIcon } from "@phosphor-icons/react/dist/ssr";
import { countyMap } from "@/lib/countyMap";
import { counties } from "@/lib/locations";

export default function Mission() {
  return (
    <section id="about" className="bg-surface-muted">
      <div className="wrap grid items-center gap-8 py-14 md:grid-cols-2 lg:gap-16 lg:py-16">
        <div>
          <p className="eyebrow mb-4">About Future Transportation</p>
          <h2 className="section-title">Serving all seven metro counties</h2>
          <p className="mt-6 max-w-prose text-lg leading-relaxed text-text-muted">
            We work with riders, families and case managers to plan trips around care needs and
            daily routines. Our trained drivers provide rides throughout Minneapolis, St. Paul and
            the surrounding communities.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-text-muted">
            Select a county to see the cities we serve, or call to check a pickup address.
          </p>
          <a href="tel:6128889966" className="text-link mt-4 text-lg text-cobalt">
            <PhoneCallIcon aria-hidden weight="fill" size={21} /> (612) 888-9966
          </a>
        </div>
        <nav aria-label="Twin Cities service map">
          <svg
            viewBox="58 0 485 500"
            className="mx-auto block w-full max-w-[29rem] font-medium"
            textAnchor="middle"
            dominantBaseline="middle"
          >
            {counties.map(({ name, slug }) => {
              const { x, y, path } = countyMap[slug];
              return (
                <a key={slug} href={`/locations/${slug}`} aria-label={name} className="group">
                  <path
                    d={path}
                    stroke="white"
                    strokeWidth="3"
                    strokeLinejoin="round"
                    className="fill-[#cedcf7] group-hover:fill-periwinkle group-focus-visible:fill-periwinkle"
                  />
                  <text
                    x={x}
                    y={y}
                    fontSize={slug === "washington-county" ? 15 : 18}
                    className="fill-navy"
                  >
                    {name.replace(" County", "")}
                  </text>
                </a>
              );
            })}
          </svg>
        </nav>
      </div>
    </section>
  );
}
