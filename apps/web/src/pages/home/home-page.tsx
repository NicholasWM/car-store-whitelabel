import { Hero } from "../../widgets/hero/index.js";
import { CarListWidget } from "../../widgets/car-list/index.js";
import { ContactCta } from "../../widgets/contact-cta/index.js";

export function HomePage() {
  return (
    <>
      <Hero />
      <CarListWidget />
      <ContactCta />
    </>
  );
}
