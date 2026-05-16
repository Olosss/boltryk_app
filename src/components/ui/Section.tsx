import type { ReactNode } from "react";

import { Container } from "@/components/ui/Container";

type SectionProps = {
  id: string;
  children: ReactNode;
};

export const Section = ({ id, children }: SectionProps) => (
  <section id={id} className="py-16 sm:py-24">
    <Container>{children}</Container>
  </section>
);
