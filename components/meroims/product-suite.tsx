import {
  Bot,
  Calculator,
  Check,
  FolderKanban,
  ShoppingCart,
  Store,
  type LucideIcon,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/reveal";
import { contactHref } from "@/lib/inquiry";
import { meroimsProducts, type MeroimsProductId } from "@/lib/meroims";
import { meroimsLinks } from "@/lib/site-config";
import { cn } from "@/lib/utils";

const productIcons: Record<MeroimsProductId, LucideIcon> = {
  accounting: Calculator,
  pos: ShoppingCart,
  meroshop: Store,
  meropms: FolderKanban,
  "ai-agents": Bot,
};

/**
 * The five MeroIMS products as cards. Used on /solutions and /services.
 */
export default function MeroimsProductSuite({
  id = "products",
  eyebrow = "Product family",
  title = "Five products, one connected platform",
  description = "Accounting, point of sale, online commerce, project management, and AI agents, all built by AK Research Lab and sharing the same business records.",
  className,
}: {
  id?: string;
  eyebrow?: string;
  title?: string;
  description?: string;
  className?: string;
}) {
  const titleId = `${id}-title`;
  return (
    <section
      id={id}
      aria-labelledby={titleId}
      className={cn("bg-surface scroll-mt-16 py-16 sm:py-24", className)}
    >
      <Container className="flex flex-col gap-12">
        <SectionHeading
          eyebrow={eyebrow}
          id={titleId}
          title={title}
          description={description}
        />

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {meroimsProducts.map((product, index) => {
            const Icon = productIcons[product.id];
            return (
              <Reveal
                as="li"
                index={index}
                key={product.id}
                className="flex flex-col rounded-2xl border border-slate-200 bg-gradient-to-b from-emerald-50/60 to-white p-6 transition-all hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-[0_20px_40px_-24px_rgb(15_23_42/0.25)] sm:p-7"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-600 text-white">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-xs text-emerald-800">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-5 text-lg font-semibold text-slate-950">
                  {product.name}
                </h3>
                <p className="text-sm font-medium text-emerald-800">
                  {product.category}
                </p>
                <p className="mt-3 text-sm leading-6 text-slate-600">
                  {product.summary}
                </p>
                <ul className="mt-5 flex flex-col gap-2 border-t border-slate-100 pt-5">
                  {product.points.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2 text-sm text-slate-700"
                    >
                      <Check
                        aria-hidden="true"
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600"
                        strokeWidth={3}
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </Reveal>
            );
          })}

          {/* Closing card: plans and demo */}
          <Reveal
            as="li"
            index={meroimsProducts.length}
            className="flex flex-col justify-between gap-6 rounded-2xl bg-gradient-to-br from-emerald-600 to-teal-700 p-6 text-white sm:p-7"
          >
            <div className="flex flex-col gap-2">
              <h3 className="text-lg font-semibold">
                Start with one, add the rest
              </h3>
              <p className="text-sm leading-6 text-emerald-50">
                Plans, add-ons, and billing periods for every product are on the
                MeroIMS pricing page.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <ButtonLink
                href={meroimsLinks.pricing}
                external
                className="bg-white text-emerald-800 shadow-none hover:bg-emerald-50"
              >
                View pricing
              </ButtonLink>
              <ButtonLink
                href={contactHref("meroims-demo")}
                variant="outline-dark"
              >
                Request a Demo
              </ButtonLink>
            </div>
          </Reveal>
        </ul>
      </Container>
    </section>
  );
}
