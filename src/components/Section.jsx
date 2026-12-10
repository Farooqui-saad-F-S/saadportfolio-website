import Reveal from "@/components/Reveal"

export default function Section({ id, title, description, children }) {
  return (
    <section id={id} className="px-5 py-20 sm:px-8 md:py-24">
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-12 max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">{title}</h2>
          {description && <p className="mt-3 text-lg text-slate-400">{description}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}
