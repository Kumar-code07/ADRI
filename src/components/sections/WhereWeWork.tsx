import { Container } from "../ui/Container";
import { SectionHeading } from "../ui/SectionHeading";
import { DistrictMap } from "../DistrictMap";

export function WhereWeWork() {
  return (
    <section
      id="where-we-work"
      className="scroll-mt-24 border-y border-line bg-ivory-deep/50 py-section"
      aria-labelledby="where-title"
    >
      <Container>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading
            eyebrow="Explore Bihar"
            title="Where we work"
            lede="ADRI works across Bihar through research, field studies, policy engagement and development programmes. Select a district to explore ongoing focus areas."
            id="where-title"
            className="max-w-2xl"
          />
        </div>

        <div className="mt-10">
          <DistrictMap />
        </div>
      </Container>
    </section>
  );
}
