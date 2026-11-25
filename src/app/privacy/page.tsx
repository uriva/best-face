import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Privacy Policy — Best Face',
  description:
    'How Best Face (best-face.uriv.me) collects, stores, displays, and deletes uploaded portrait photos, profile data, and pairwise ratings.',
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-white text-neutral-900 flex flex-col selection:bg-black selection:text-white font-sans">
      <header className="border-b border-neutral-200 bg-white/90 backdrop-blur-md sticky top-0 z-40">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <Link
            href="/"
            className="font-mono text-sm font-semibold tracking-wider uppercase text-black"
          >
            BEST FACE
          </Link>
          <Link
            href="/"
            className="text-xs font-mono text-neutral-500 hover:text-black transition-colors"
          >
            ← Back to app
          </Link>
        </div>
      </header>

      <main className="flex-1 w-full max-w-2xl mx-auto px-4 sm:px-6 py-12 sm:py-16 space-y-8">
        <header className="space-y-2 border-b border-neutral-200 pb-6">
          <p className="text-xs font-mono uppercase tracking-widest text-neutral-400">
            Last Updated: November 25, 2026
          </p>
          <h1 className="text-3xl font-light tracking-tight text-black">
            Privacy Policy
          </h1>
          <p className="text-sm text-neutral-500 leading-relaxed">
            This Privacy Policy explains how Best Face (
            <span className="font-mono text-xs">best-face.uriv.me</span>)
            collects, uses, stores, displays, and deletes your portrait photo,
            profile details, and pairwise rating data.
          </p>
        </header>

        <div className="space-y-6 text-sm leading-relaxed text-neutral-600">
          <section className="space-y-2">
            <h2 className="text-base font-medium text-black">
              1. Strict 18+ Age Requirement
            </h2>
            <p>
              Best Face is strictly restricted to adults aged{' '}
              <strong className="text-black">18 and older</strong>. We do not
              knowingly collect, store, or display photos or profile information
              from anyone under 18. If you believe a minor&apos;s photo or
              information has been uploaded, contact the operator via{' '}
              <a
                href="https://uriv.me"
                target="_blank"
                rel="noopener noreferrer"
                className="text-black underline underline-offset-4"
              >
                uriv.me
              </a>{' '}
              for immediate removal.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-medium text-black">
              2. Information We Collect &amp; Facial Portrait Consent
            </h2>
            <p>
              When you participate in Best Face and submit your profile, you
              explicitly consent to our collection, storage, and display of:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong className="text-black">
                  Uploaded facial portrait photo &amp; likeness:
                </strong>{' '}
                your uploaded portrait image stored in our InstantDB{' '}
                <code className="font-mono text-xs bg-neutral-100 px-1 py-0.5">
                  faces
                </code>{' '}
                and{' '}
                <code className="font-mono text-xs bg-neutral-100 px-1 py-0.5">
                  userProfiles
                </code>{' '}
                records and displayed to other Best Face users for pairwise
                comparison, Elo ranking, leaderboard/market evaluation, and
                mutual matching.
              </li>
              <li>
                <strong className="text-black">Profile details:</strong> name,
                age, gender, target gender preference, bio, city, and occupation
                (where provided).
              </li>
              <li>
                <strong className="text-black">
                  Pairwise ratings &amp; match results:
                </strong>{' '}
                your pairwise comparison choices, preference rankings, Elo
                rating updates, and computed Gale–Shapley mutual match outputs.
              </li>
              <li>
                <strong className="text-black">Browser storage:</strong> local
                session state and profile/rating references stored in your
                browser so you can resume your matching session.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-medium text-black">
              3. Visibility to Other Users
            </h2>
            <p>
              The core purpose of Best Face is pairwise rating and mutual
              matching. When you upload your portrait and profile, your photo
              and profile fields (such as name, age, city, occupation, and bio)
              are shown to other users of the service so they can compare faces
              and compute mutual matches. Do not upload any photo or detail you
              are not comfortable showing to other Best Face participants.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-medium text-black">
              4. Infrastructure &amp; Processors
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong className="text-black">InstantDB:</strong> stores
                uploaded portrait data,{' '}
                <code className="font-mono text-xs bg-neutral-100 px-1 py-0.5">
                  faces
                </code>
                ,{' '}
                <code className="font-mono text-xs bg-neutral-100 px-1 py-0.5">
                  userProfiles
                </code>
                , pairwise votes, and match records.
              </li>
              <li>
                <strong className="text-black">Cloudflare Workers:</strong>{' '}
                hosts the web application and match computation API and
                processes standard request metadata for security and delivery.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-medium text-black">
              5. Retention &amp; Deletion Requests
            </h2>
            <p>
              Uploaded portraits and profiles remain in InstantDB until removed.
              You may withdraw consent and request permanent deletion of your
              photo, profile, and rating records—or report an unauthorized photo
              of yourself—at any time by contacting the operator via{' '}
              <a
                href="https://uriv.me"
                target="_blank"
                rel="noopener noreferrer"
                className="text-black underline underline-offset-4"
              >
                uriv.me
              </a>{' '}
              with your profile name or details so we can locate and delete the
              record promptly.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-medium text-black">
              6. Changes &amp; Contact
            </h2>
            <p>
              We may update this Privacy Policy and will note revisions via the
              &ldquo;Last Updated&rdquo; date above. Contact the operator via{' '}
              <a
                href="https://uriv.me"
                target="_blank"
                rel="noopener noreferrer"
                className="text-black underline underline-offset-4"
              >
                uriv.me
              </a>{' '}
              with any privacy questions.
            </p>
          </section>
        </div>
      </main>

      <footer className="border-t border-neutral-200 py-8 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-neutral-500">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-black">BEST FACE</span>
            <span>• best-face.uriv.me</span>
          </div>
          <div className="flex items-center gap-6">
            <Link href="/" className="hover:text-black transition-colors">
              Home
            </Link>
            <Link href="/privacy" className="text-black">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-black transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
