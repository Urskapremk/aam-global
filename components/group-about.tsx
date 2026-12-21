import { getSiteCopy } from '@/lib/site-copy'
import { copyValue } from '@/lib/site-content'

export async function GroupAbout() {
  const copy = await getSiteCopy()
  const pillars = [0, 1, 2].map((i) => ({
    title: copyValue(copy, `about.pillar.${i}.title`),
    description: copyValue(copy, `about.pillar.${i}.description`),
  }))

  return (
    <section id="about" className="bg-secondary py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
          <div className="relative overflow-hidden rounded-3xl">
            <img
              src={copyValue(copy, 'about.image')}
              alt={copyValue(copy, 'about.imageAlt')}
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-col justify-center">
            <p className="mb-4 flex items-center gap-3 text-sm uppercase tracking-[0.3em] text-accent">
              <span className="h-px w-10 bg-accent" />
              {copyValue(copy, 'about.eyebrow')}
            </p>
            <h2 className="text-balance font-serif text-4xl font-medium leading-tight text-foreground lg:text-5xl">
              {copyValue(copy, 'about.title')}
            </h2>
            <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
              {copyValue(copy, 'about.paragraph')}
            </p>

            <div className="mt-10 space-y-6">
              {pillars.map((pillar) => (
                <div
                  key={pillar.title}
                  className="border-l-2 border-accent/40 pl-5"
                >
                  <h3 className="font-serif text-xl font-medium text-foreground">
                    {pillar.title}
                  </h3>
                  <p className="mt-1 text-pretty leading-relaxed text-muted-foreground">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
