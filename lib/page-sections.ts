import type {
  GeneratedPage,
  RefactorContentSection,
  RefactorCtaSection,
  RefactorFeatureItem,
  RefactorFeaturesSection,
  RefactorFooterSection,
  RefactorHeroSection,
  RefactorTestimonialsSection
} from "@/lib/types";

export function getHeroSection(page: GeneratedPage) {
  return page.sections.find((section): section is RefactorHeroSection => section.type === "hero");
}

export function getFeaturesSection(page: GeneratedPage) {
  return page.sections.find(
    (section): section is RefactorFeaturesSection => section.type === "features"
  );
}

export function getContentSections(page: GeneratedPage) {
  return page.sections.filter(
    (section): section is RefactorContentSection => section.type === "content"
  );
}

export function getTestimonialsSection(page: GeneratedPage) {
  return page.sections.find(
    (section): section is RefactorTestimonialsSection => section.type === "testimonials"
  );
}

export function getCtaSection(page: GeneratedPage) {
  return page.sections.find((section): section is RefactorCtaSection => section.type === "cta");
}

export function getFooterSection(page: GeneratedPage) {
  return page.sections.find(
    (section): section is RefactorFooterSection => section.type === "footer"
  );
}

export function getFeatureCards(page: GeneratedPage): RefactorFeatureItem[] {
  return getFeaturesSection(page)?.items ?? [];
}
