import { ArrowUp } from "lucide-react";
import { BrandLogo } from "@/components/ui/brand-logo";
import { SantaHat } from "@/components/ui/noel";
import { LogoLights } from "@/components/ui/noel-logo-lights";
import { SocialDot } from "@/components/ui/social-dot";
import { site } from "@/data/site";
import { useLang } from "@/hooks/use-lang";
import { ui } from "@/data/ui";
import { isNoel } from "@/lib/noel";

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="wrap pb-8 pt-16">
      <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
        <div>
          <div className="relative w-fit">
            <LogoLights>
              <BrandLogo className="h-14 w-auto text-foreground" />
            </LogoLights>
            {isNoel() && <SantaHat className="pointer-events-none absolute -left-3 -top-[26px] w-[53px] -rotate-[14deg]" />}
          </div>
          <p className={`max-w-xs text-sm text-muted-foreground ${isNoel() ? "mt-6" : "mt-2"}`}>
            {t(site.role)}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {site.socials.map((s) => (
            <SocialDot key={s.id} social={s} />
          ))}
          <a
            href="#accueil"
            className="tap ml-2 flex items-center gap-2 rounded-full bg-muted px-5 text-sm transition-colors hover:bg-foreground hover:text-background"
          >
            {t(ui.backToTop)} <ArrowUp className="size-4" aria-hidden />
          </a>
        </div>
      </div>
      <div className="mt-12 flex flex-wrap items-center justify-between gap-2">
        <span className="label">
          © {new Date().getFullYear()} {site.name}
        </span>
      </div>
    </footer>
  );
}
