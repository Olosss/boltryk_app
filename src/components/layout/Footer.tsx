import { getTranslations } from "next-intl/server";
import type { ReactNode } from "react";

import { Brand } from "@/components/ui/Brand";
import { Container } from "@/components/ui/Container";
import { CONTACT } from "@/content/contact";

const PAGE_LINKS = [
  { href: "#about", labelKey: "about" },
  { href: "#stack", labelKey: "stack" },
  { href: "#experience", labelKey: "experience" },
  { href: "#areas", labelKey: "areas" },
  { href: "#process", labelKey: "process" },
] as const;

export const Footer = async () => {
  const tFooter = await getTranslations("footer");
  const tNav = await getTranslations("nav");
  return (
    <footer className="border-border border-t pt-12 pb-10">
      <Container>
        <div className="mb-16 grid grid-cols-1 gap-8 min-[720px]:grid-cols-[2fr_1fr_1fr]">
          <div>
            <Brand label={tNav("brand-name")} direction="column" />
            <p className="text-muted mt-5 max-w-[32ch] text-sm">{tFooter("tagline")}</p>
          </div>
          <FooterColumn heading={tFooter("page-heading")}>
            {PAGE_LINKS.map((link) => (
              <FooterLink key={link.href} href={link.href}>
                {tNav(link.labelKey)}
              </FooterLink>
            ))}
          </FooterColumn>
          <FooterColumn heading={tFooter("contact-heading")}>
            <FooterLink href={`mailto:${CONTACT.email}`}>{CONTACT.email}</FooterLink>
            <FooterLink href={CONTACT.linkedin} external>
              LinkedIn ↗
            </FooterLink>
            <FooterLink href={CONTACT.github} external>
              GitHub ↗
            </FooterLink>
          </FooterColumn>
        </div>
        <div className="border-border text-muted flex justify-between border-t border-dashed pt-8 font-mono text-xs">
          <span>{tFooter("copyright")}</span>
          <span>{tFooter("metadata")}</span>
        </div>
      </Container>
    </footer>
  );
};

const FooterColumn = ({ heading, children }: { heading: string; children: ReactNode }) => (
  <div>
    <h5 className="text-muted mb-4 font-mono text-xs font-medium tracking-[0.06em] uppercase">
      {heading}
    </h5>
    {children}
  </div>
);

const FooterLink = ({
  href,
  external = false,
  children,
}: {
  href: string;
  external?: boolean;
  children: ReactNode;
}) => (
  <a
    href={href}
    {...(external ? { target: "_blank", rel: "noopener" } : {})}
    className="text-fg hover:text-muted block py-1 text-sm transition-colors"
  >
    {children}
  </a>
);
