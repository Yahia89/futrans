import { ArrowUpRightIcon } from "@phosphor-icons/react/dist/ssr";

interface JotformProps {
  id: string;
  title: string;
  src: string;
}

export default function Jotform({ id, title, src }: JotformProps) {
  return (
    <section id={id} className="min-w-0">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
        <a
          href={src}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 font-medium text-cobalt underline underline-offset-4"
        >
          Open in a new tab <ArrowUpRightIcon aria-hidden size={16} />
        </a>
      </div>
      <iframe
        title={title}
        src={src}
        width="100%"
        height="1000"
        allowFullScreen
        loading="lazy"
        className="block rounded-xl border border-border bg-surface-muted"
      />
    </section>
  );
}
