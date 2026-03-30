import { SiteCta } from "@/components/site-cta";
import { SiteFooter } from "@/components/site-footer";
import { SiteHero } from "@/components/site-hero";
import { SiteNavigation } from "@/components/site-navigation";
import { SiteSections } from "@/components/site-sections";
import { cn } from "@/lib/utils";
import type { GeneratedPage, NavigationItem } from "@/lib/types";

export function PreviewSite({
  page,
  navigation,
  sessionId,
  compact = false
}: {
  page: GeneratedPage;
  navigation: NavigationItem[];
  sessionId: string;
  compact?: boolean;
}) {
  return (
    <div className={cn("min-h-[720px] bg-[#f4f6fb] text-slate-900", compact && "min-h-screen")}>
      <SiteNavigation page={page} navigation={navigation} sessionId={sessionId} />
      <main>
        <SiteHero page={page} />
        <SiteSections page={page} />
        <SiteCta page={page} />
      </main>
      <SiteFooter page={page} />
    </div>
  );
}
