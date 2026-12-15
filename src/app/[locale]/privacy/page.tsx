import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getDictionary } from "@/lib/i18n";
import { isValidLocale, SITE_INFO } from "@/lib/format";
import type { Locale } from "@/lib/types";

const PRIVACY_COPY: Record<
  Locale,
  { title: string; lead: string; sections: Array<{ heading: string; body: string }> }
> = {
  es: {
    title: "Política de privacidad",
    lead: `Información sobre el tratamiento de datos personales en ${SITE_INFO.brandName}.`,
    sections: [
      {
        heading: "Responsable del tratamiento",
        body: `${SITE_INFO.brandName}, con domicilio en ${SITE_INFO.address} y correo electrónico ${SITE_INFO.email}.`,
      },
      {
        heading: "Finalidad",
        body: "Atender consultas sobre compraventa, alquiler vacacional, valoraciones y servicios inmobiliarios solicitados expresamente por el usuario.",
      },
      {
        heading: "Derechos",
        body: `Puede ejercer sus derechos de acceso, rectificación, supresión, oposición y limitación escribiendo a ${SITE_INFO.email}.`,
      },
    ],
  },
  en: {
    title: "Privacy policy",
    lead: `Information regarding personal data processing at ${SITE_INFO.brandName}.`,
    sections: [
      {
        heading: "Data controller",
        body: `${SITE_INFO.brandName}, located at ${SITE_INFO.address}, email ${SITE_INFO.email}.`,
      },
      {
        heading: "Purpose",
        body: "Handling property sales, holiday rental, valuation, and private lifestyle service enquiries explicitly initiated by the user.",
      },
      {
        heading: "Your rights",
        body: `You may exercise your GDPR rights of access, rectification, erasure, restriction, and objection by writing to ${SITE_INFO.email}.`,
      },
    ],
  },
  ca: {
    title: "Política de privacitat",
    lead: `Informació sobre el tractament de dades personals a ${SITE_INFO.brandName}.`,
    sections: [
      {
        heading: "Responsable del tractament",
        body: `${SITE_INFO.brandName}, amb domicili a ${SITE_INFO.address} i correu electrònic ${SITE_INFO.email}.`,
      },
      {
        heading: "Finalitat",
        body: "Atendre consultes sobre compravenda, lloguer vacacional, valoracions i serveis immobiliaris sol·licitats per l'usuari.",
      },
      {
        heading: "Drets",
        body: `Podeu exercir els vostres drets d'accés, rectificació, supressió i oposició escrivint a ${SITE_INFO.email}.`,
      },
    ],
  },
  fr: {
    title: "Politique de confidentialité",
    lead: `Informations relatives au traitement des données personnelles par ${SITE_INFO.brandName}.`,
    sections: [
      {
        heading: "Responsable du traitement",
        body: `${SITE_INFO.brandName}, domiciliée à ${SITE_INFO.address}, e-mail ${SITE_INFO.email}.`,
      },
      {
        heading: "Finalité",
        body: "Traiter les demandes relatives à l'achat, la vente, la location saisonnière, l'estimation et les services immobiliers.",
      },
      {
        heading: "Vos droits",
        body: `Vous pouvez exercer vos droits d'accès, de rectification, d'effacement et d'opposition en écrivant à ${SITE_INFO.email}.`,
      },
    ],
  },
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale);
  return {
    title: dict.footer.privacyLabel,
    alternates: { canonical: `/${locale}/privacy` },
  };
}

export default async function PrivacyPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();
  const copy = PRIVACY_COPY[locale];

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 py-14 sm:py-20 space-y-8">
      <header className="pb-6 border-b border-[#D8DADC] space-y-3">
        <h1 className="font-editorial text-4xl text-[#1E2226]">{copy.title}</h1>
        <p className="text-base text-[#52575C]">{copy.lead}</p>
      </header>
      <div className="space-y-8">
        {copy.sections.map((s) => (
          <section key={s.heading} className="space-y-2">
            <h2 className="font-editorial text-2xl text-[#1E2226]">{s.heading}</h2>
            <p className="text-sm leading-relaxed text-[#52575C]">{s.body}</p>
          </section>
        ))}
      </div>
    </div>
  );
}
