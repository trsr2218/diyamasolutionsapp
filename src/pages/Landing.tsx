import { Link, useLocation } from "react-router-dom";
import { motion, type Variants } from "framer-motion";
import { ArrowRight, Check, ExternalLink, MessageCircle } from "lucide-react";
import PageTransition from "@/components/PageTransition";
import Seo from "@/components/Seo";
import NotFound from "@/pages/NotFound";
import { landingByPath, type LandingWork } from "@/data/landingPages";
import { priceNote } from "@/data/pricing";

/* One template for the search landing pages in src/data/landingPages.ts
 * (website design in Zambia, Lusaka, Livingstone, the price question and so on).
 * The route path picks the entry. Each page carries its own Service, FAQ and
 * breadcrumb structured data, so Google can show it for the phrase it answers. */

const ORIGIN = "https://diyama.online";
const WA_NUMBER = "260966138238";

const fadeUp: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

const WorkLink = ({ w }: { w: LandingWork }) => {
  const external = /^https?:/.test(w.href);
  const inner = (
    <>
      <div className="flex items-center justify-between gap-3 mb-2">
        <h3 className="font-display font-bold text-lg">{w.name}</h3>
        {external ? (
          <ExternalLink className="h-4 w-4 text-accent shrink-0" aria-hidden />
        ) : (
          <ArrowRight className="h-4 w-4 text-accent shrink-0" aria-hidden />
        )}
      </div>
      <p className="text-sm text-muted-foreground leading-relaxed">{w.text}</p>
    </>
  );
  const cls = "card-elevated p-6 block hover:border-accent/60 transition-colors";
  return external ? (
    <a href={w.href} target="_blank" rel="noopener noreferrer" className={cls}>{inner}</a>
  ) : (
    <Link to={w.href} className={cls}>{inner}</Link>
  );
};

const Landing = () => {
  const { pathname } = useLocation();
  const page = landingByPath[pathname.replace(/\/+$/, "") || "/"];
  if (!page) return <NotFound />;

  const url = `${ORIGIN}${page.path}/`;
  const wa = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(page.waText)}`;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: page.serviceName,
      url,
      description: page.seoDescription,
      provider: { "@id": `${ORIGIN}/#business` },
      areaServed: page.area.map((name) => ({
        "@type": name === "Zambia" ? "Country" : "City",
        name,
      })),
      offers: page.offers
        .filter((o) => o.price)
        .map((o) => ({
          "@type": "Offer",
          name: o.title,
          price: o.price!.replace(/[^\d]/g, ""),
          priceCurrency: "ZMW",
        })),
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: `${ORIGIN}/` },
        { "@type": "ListItem", position: 2, name: page.h1, item: url },
      ],
    },
  ];

  return (
    <PageTransition>
      <Seo title={page.seoTitle} description={page.seoDescription} path={page.path} jsonLd={jsonLd} />

      {/* Hero */}
      <section className="section-padding pt-32 pb-10">
        <div className="container-narrow">
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <p className="text-accent font-medium tracking-wide uppercase text-sm mb-4">{page.eyebrow}</p>
            <h1 className="font-display text-4xl md:text-6xl font-bold mb-6">{page.h1}</h1>
            {page.intro.map((p) => (
              <p key={p} className="text-lg text-muted-foreground leading-relaxed mb-4">{p}</p>
            ))}
            <div className="flex flex-wrap gap-3 mt-6">
              <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-accent inline-flex items-center gap-2 font-semibold">
                <MessageCircle className="h-5 w-5" aria-hidden />
                WhatsApp 096 613 8238
              </a>
              <Link to="/pricing/" className="btn-outline-primary inline-flex items-center gap-2">
                See every price <ArrowRight className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Offers with prices */}
      <section className="section-padding pt-6">
        <div className="container-wide">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-8">{page.offersHeading}</h2>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {page.offers.map((o) => (
              <div key={o.title} className="card-elevated p-6 flex flex-col">
                <h3 className="font-display text-lg font-bold mb-2">{o.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mb-5 flex-grow">{o.text}</p>
                {o.price && (
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-2xl font-bold text-accent">{o.price}</span>
                    {o.unit && <span className="text-sm text-muted-foreground">{o.unit}</span>}
                  </div>
                )}
              </div>
            ))}
          </div>
          <p className="text-sm text-muted-foreground mt-6 max-w-3xl">{priceNote}</p>
        </div>
      </section>

      {/* Body sections */}
      {page.sections.map((s) => (
        <section key={s.heading} className="section-padding py-10">
          <div className="container-narrow">
            <h2 className="font-display text-2xl md:text-3xl font-bold mb-5">{s.heading}</h2>
            {s.body.map((p) => (
              <p key={p} className="text-muted-foreground leading-relaxed mb-4">{p}</p>
            ))}
            {s.bullets && (
              <ul className="space-y-3 mt-2">
                {s.bullets.map((b) => (
                  <li key={b} className="flex gap-3">
                    <Check className="h-5 w-5 text-accent shrink-0 mt-0.5" aria-hidden />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      ))}

      {/* Real work */}
      <section className="section-padding py-10">
        <div className="container-wide">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-2">See the work</h2>
          <p className="text-muted-foreground mb-8">Real client work, plus our own samples, clearly labelled.</p>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {page.work.map((w) => <WorkLink key={w.href + w.name} w={w} />)}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding py-10">
        <div className="container-narrow">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-6">Questions people ask</h2>
          <div className="space-y-4">
            {page.faqs.map((f) => (
              <details key={f.q} className="card-elevated p-5 group" open>
                <summary className="font-display font-semibold cursor-pointer list-none">{f.q}</summary>
                <p className="text-muted-foreground leading-relaxed mt-3">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* CTA + related */}
      <section className="section-padding pt-6 pb-24">
        <div className="container-narrow text-center card-elevated p-8 md:p-12">
          <h2 className="font-display text-2xl md:text-3xl font-bold mb-4">Tell us what you need</h2>
          <p className="text-muted-foreground mb-6">
            Send a message on WhatsApp. You get a clear price in writing before any work starts.
          </p>
          <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-accent inline-flex items-center gap-2 font-semibold">
            <MessageCircle className="h-5 w-5" aria-hidden />
            WhatsApp 096 613 8238
          </a>
        </div>
        <div className="container-narrow mt-10">
          <p className="text-sm text-muted-foreground mb-3">Also from Diyama:</p>
          <div className="flex flex-wrap gap-3">
            {page.related.map((r) => {
              const rel = landingByPath[r];
              return rel ? (
                <Link key={r} to={`${r}/`} className="text-sm px-4 py-2 rounded-full border border-border hover:border-accent hover:text-accent transition-colors">
                  {rel.h1}
                </Link>
              ) : null;
            })}
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Landing;
