import { ServiceDirectory } from "./ServiceDirectory";
import { BrandArc } from "./BrandArc";

export function ServiceShowcase() {
  return (
    <section
      id="services"
      className="chapter"
      aria-labelledby="services-heading"
    >
      <BrandArc />
      <ServiceDirectory />
    </section>
  );
}
