import type { Metadata } from 'next'

// Public privacy policy. Meta requires a publicly reachable privacy policy
// URL before a WhatsApp app can go Live. This route is intentionally not in
// the middleware's protectedPaths, so it loads without signing in.

const OPERATOR = 'Movses Kiredjian'
const CONTACT_EMAIL = 'mosigk@gmail.com'
const LAST_UPDATED = 'December 22, 2026'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: `How ${OPERATOR} handles personal data in this WhatsApp CRM.`,
  robots: { index: true, follow: true },
}

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-6 py-12 leading-relaxed">
      <h1 className="text-3xl font-semibold tracking-tight">Privacy Policy</h1>
      <p className="mt-2 text-sm text-muted-foreground">Last updated: {LAST_UPDATED}</p>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">Who we are</h2>
        <p>
          This service is a customer-communication tool (a CRM for WhatsApp) operated by{' '}
          {OPERATOR} (&ldquo;we&rdquo;, &ldquo;us&rdquo;). It lets us receive and answer WhatsApp
          messages from people who contact our WhatsApp Business number, and keep notes and
          contact records about those conversations. For questions about this policy, contact{' '}
          <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">What data we collect</h2>
        <ul className="list-disc space-y-1 pl-6">
          <li>
            <strong>WhatsApp messages and metadata:</strong> your phone number, WhatsApp profile
            name, the content of messages you send us (text, and media such as images or
            documents), and message delivery and read status.
          </li>
          <li>
            <strong>Contact records:</strong> details we or our team add about a conversation,
            such as your name, tags, notes and sales-pipeline information.
          </li>
          <li>
            <strong>Team accounts:</strong> for staff who sign in, an email address, a hashed
            password and basic account settings.
          </li>
        </ul>
        <p>We collect only what you send to us or what our team records about our conversation.</p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">How we use it</h2>
        <ul className="list-disc space-y-1 pl-6">
          <li>To receive, read and reply to your messages.</li>
          <li>To keep a record of the conversation so we can follow up and give consistent support.</li>
          <li>
            To send messages you have asked for or agreed to receive, including approved WhatsApp
            message templates.
          </li>
          <li>To secure the service and prevent abuse.</li>
        </ul>
        <p>We do not sell your personal data.</p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">Who processes your data</h2>
        <p>We rely on the following service providers to run this service:</p>
        <ul className="list-disc space-y-1 pl-6">
          <li>
            <strong>Meta (WhatsApp Business Platform / Cloud API):</strong> carries your messages
            between WhatsApp and this service. Meta&rsquo;s own privacy terms apply to the use of
            WhatsApp.
          </li>
          <li>
            <strong>Supabase:</strong> hosts the database where messages and contact records are
            stored.
          </li>
          <li>
            <strong>Vercel:</strong> hosts the application.
          </li>
          <li>
            <strong>AI providers (only if enabled):</strong> if our team turns on the optional AI
            reply assistant, the text of relevant messages may be sent to the AI provider the team
            has configured (for example OpenAI or Anthropic) to draft a reply.
          </li>
        </ul>
        <p>
          These providers process data on our behalf and may store it in data centres outside your
          country.
        </p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">How long we keep data</h2>
        <p>
          We keep conversation and contact records for as long as they are useful for the purpose
          they were collected for, or until you ask us to delete them (see below).
        </p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">Security</h2>
        <p>
          Access to stored data is limited to authorised team members. Credentials used to connect
          to WhatsApp are stored encrypted, incoming webhooks are verified by signature, and data in
          transit is protected with HTTPS. No system is perfectly secure, but we take reasonable
          steps to protect your information.
        </p>
      </section>

      <section id="data-deletion" className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">Your rights and data deletion</h2>
        <p>
          You can ask us at any time to access, correct or delete the personal data we hold about
          you. To request deletion of your data, email{' '}
          <a className="underline" href={`mailto:${CONTACT_EMAIL}`}>
            {CONTACT_EMAIL}
          </a>{' '}
          from the address or mention the WhatsApp phone number we should delete. We will confirm
          and delete the data within a reasonable time, except where we must keep something to meet
          a legal obligation. You can also stop receiving messages by telling us in WhatsApp.
        </p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">Children</h2>
        <p>This service is not directed at children, and we do not knowingly collect their data.</p>
      </section>

      <section className="mt-8 space-y-3">
        <h2 className="text-xl font-semibold">Changes to this policy</h2>
        <p>
          We may update this policy from time to time. The &ldquo;Last updated&rdquo; date above
          shows when it last changed.
        </p>
      </section>
    </main>
  )
}
