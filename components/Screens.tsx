import Link from "next/link";
import { profile } from "@/content/profile";
import { EasterEgg } from "@/components/EasterEgg";
import { BookingForm } from "@/components/Forms";
import type { Dict } from "@/lib/dictionaries";
import type { Lang } from "@/lib/i18n";

function Gap({ label }: { label: string }) {
  return <span className="gap">{label}</span>;
}

export function PageHero({ kicker, title, lead }: { kicker: string; title: string; lead: string }) {
  return (
    <header className="hero">
      <p className="kicker">{kicker}</p>
      <h1>{title}</h1>
      <p className="lead">{lead}</p>
    </header>
  );
}

function Fact({ label, value, gap }: { label: string; value: string | null; gap: string }) {
  return (
    <div className="fact">
      <span>{label}</span>
      {value ? <strong>{value}</strong> : <Gap label={gap} />}
    </div>
  );
}

export function AboutScreen({ lang, t }: { lang: Lang; t: Dict }) {
  return (
    <article className="sheet about-sheet">
      <PageHero kicker={t.about.kicker} title={t.about.title} lead={t.about.lead} />
      <EasterEgg closeLabel={t.nav.close} />
      <div className="facts">
        <Fact label={t.about.facts} value={[profile.city, profile.format, profile.sessionLanguages].filter(Boolean).join(" · ") || null} gap={t.gap} />
        <Fact label={t.about.education} value={profile.education.length ? profile.education.join(" · ") : null} gap={t.gap} />
        <Fact label={t.about.credentials} value={profile.credentials.length || profile.methods.length ? [...profile.credentials, ...profile.methods].join(" · ") : null} gap={t.gap} />
      </div>
      <p className="prose">{profile.bio || <Gap label={t.emptyChapter} />}</p>
      <Link className="cta" href={`/${lang}/contacts/#book`}>{t.book}</Link>
    </article>
  );
}

export function DirectionsScreen({ t }: { t: Dict }) {
  return (
    <article className="sheet">
      <PageHero kicker={t.directions.kicker} title={t.directions.title} lead={t.directions.lead} />
      <ol className="topics tall">
        {t.services.map((service, index) => (
          <li key={service.id}>
            <b>{String(index + 1).padStart(2, "0")}</b>
            <span>{service.title}</span>
            <em>{t.proposed}</em>
          </li>
        ))}
      </ol>
    </article>
  );
}

export function ConsultScreen({ t }: { t: Dict }) {
  return (
    <article className="sheet">
      <PageHero kicker={t.consultations.kicker} title={t.consultations.title} lead={t.consultations.lead} />
      <div className="facts">
        <Fact label={t.consultations.format} value={profile.format} gap={t.gap} />
        <Fact label={t.consultations.duration} value={profile.duration} gap={t.gap} />
        <Fact label={t.consultations.price} value={profile.price} gap={t.gap} />
        <Fact label={t.consultations.languages} value={profile.sessionLanguages} gap={t.gap} />
      </div>
      <h2>{t.consultations.steps}</h2>
      {profile.process.length ? (
        <ol className="steps">{profile.process.map((step) => <li key={step}>{step}</li>)}</ol>
      ) : (
        <p className="gap">{t.emptyChapter}</p>
      )}
    </article>
  );
}

export function ApproachScreen({ t }: { t: Dict }) {
  return (
    <article className="sheet">
      <PageHero kicker={t.approach.kicker} title={t.approach.title} lead={t.approach.lead} />
      <p className="prose">{profile.approach || <Gap label={t.emptyChapter} />}</p>
      <h2>{t.approach.safetyTitle}</h2>
      <ul className="safety">
        {t.approach.safety.map((line) => <li key={line}>{line}</li>)}
      </ul>
      {profile.principlesNote ? <p className="prose">{profile.principlesNote}</p> : null}
    </article>
  );
}

export function ReviewsScreen({ t }: { t: Dict }) {
  return (
    <article className="sheet">
      <PageHero kicker={t.reviews.kicker} title={t.reviews.title} lead={t.reviews.empty} />
      {profile.testimonials.length ? (
        <ul className="quotes">
          {profile.testimonials.map((item) => (
            <li key={item.quote}>
              <blockquote>{item.quote}</blockquote>
              <cite>{item.name}{item.year ? `, ${item.year}` : ""}</cite>
            </li>
          ))}
        </ul>
      ) : (
        <p className="gap">{t.gap}</p>
      )}
    </article>
  );
}

export function BlogScreen({ lang, t }: { lang: Lang; t: Dict }) {
  return (
    <article className="sheet">
      <PageHero kicker={t.blog.kicker} title={t.blog.title} lead={t.blog.empty} />
      <ul className="posts">
        {profile.posts.map((post) => (
          <li key={post.slug}>
            <Link href={`/${lang}/blog/${post.slug}/`}>
              <span>{post.placeholder ? t.blog.draft : post.title}</span>
              <em>{post.placeholder ? t.proposed : post.date}</em>
            </Link>
          </li>
        ))}
      </ul>
    </article>
  );
}

export function PostScreen({ lang, t, slug }: { lang: Lang; t: Dict; slug: string }) {
  const post = profile.posts.find((item) => item.slug === slug);
  return (
    <article className="sheet">
      <PageHero
        kicker={t.blog.kicker}
        title={post?.placeholder || !post?.title ? t.blog.draft : post.title}
        lead={post?.placeholder ? t.blog.draftBody : post?.body[0] || t.blog.empty}
      />
      {post && !post.placeholder ? post.body.slice(1).map((paragraph) => <p className="prose" key={paragraph}>{paragraph}</p>) : <p className="gap">{t.gap}</p>}
      <Link className="cta" href={`/${lang}/blog/`}>{t.blog.back}</Link>
    </article>
  );
}

export function FaqScreen({ t }: { t: Dict }) {
  const extra = profile.psychologistFaq;
  return (
    <article className="sheet">
      <PageHero kicker={t.faq.kicker} title={t.faq.title} lead={t.faq.empty} />
      <div className="accordion">
        {t.faq.items.map((item) => (
          <details key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
        {extra.map((item) => (
          <details key={item.q}>
            <summary>{item.q}</summary>
            <p>{item.a}</p>
          </details>
        ))}
      </div>
    </article>
  );
}

export function ContactScreen({ t }: { t: Dict }) {
  const channels = [profile.email, profile.phone, profile.telegram, profile.instagram, profile.whatsapp].filter(Boolean);
  return (
    <article className="sheet">
      <PageHero kicker={t.contacts.kicker} title={t.contacts.title} lead={t.contacts.lead} />
      <div className="facts">
        <Fact label={t.contacts.channels} value={channels.length ? channels.join(" · ") : null} gap={t.gap} />
        <Fact label={t.contacts.address} value={profile.address} gap={t.gap} />
        <Fact label={t.contacts.hours} value={profile.hours} gap={t.gap} />
      </div>
      <BookingForm t={t} />
    </article>
  );
}

export function PrivacyScreen({ t }: { t: Dict }) {
  return (
    <article className="sheet">
      <PageHero kicker={t.privacy.kicker} title={t.privacy.title} lead={profile.legalEntity || t.gap} />
      {t.privacy.paragraphs.map((paragraph) => <p className="prose" key={paragraph}>{paragraph}</p>)}
    </article>
  );
}
