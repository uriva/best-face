import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service — Best Face',
  description:
    'Terms of Service, 18+ eligibility, and portrait likeness rules for Best Face (best-face.uriv.me).',
};

export default function TermsPage() {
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
            Terms of Service
          </h1>
          <p className="text-sm text-neutral-500 leading-relaxed">
            By accessing or using Best Face (
            <span className="font-mono text-xs">best-face.uriv.me</span>), you
            agree to these Terms of Service.
          </p>
        </header>

        <div className="space-y-6 text-sm leading-relaxed text-neutral-600">
          <section className="space-y-2">
            <h2 className="text-base font-medium text-black">
              1. Strict 18+ Eligibility
            </h2>
            <p>
              You must be at least{' '}
              <strong className="text-black">18 years old</strong> to access,
              rate faces, or upload a photo on Best Face. By using the service,
              you represent and warrant that you are 18 or older. Minors are
              strictly prohibited.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-medium text-black">
              2. Own-Photo Warranty &amp; Likeness Consent
            </h2>
            <p>
              You represent and warrant that every photo you upload is a genuine
              photograph of <strong className="text-black">yourself</strong>{' '}
              that you own or have full rights to upload. Uploading photos of
              third parties, friends, ex-partners, public figures, or any minor
              is strictly prohibited.
            </p>
            <p>
              By uploading your photo and profile information (name, age,
              gender, target gender, bio, city, and occupation), you grant Best
              Face an explicit, non-exclusive, revocable license and likeness
              consent to store your portrait in InstantDB and display it to
              other users of Best Face for pairwise rating, ranking, and mutual
              match computation until you request deletion.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-medium text-black">
              3. Acceptable Use &amp; Safety
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                Do not upload sexually explicit, abusive, violent, deceptive,
                impersonating, or third-party photos.
              </li>
              <li>
                Do not scrape, harvest, redistribute, or use other users&apos;
                portraits or profile data outside Best Face.
              </li>
              <li>
                Do not manipulate ratings through automated bots, scripts, or
                fraudulent accounts.
              </li>
            </ul>
            <p>
              We may remove any portrait or profile at any time without notice,
              and will promptly process takedown or deletion requests submitted
              via{' '}
              <a
                href="https://uriv.me"
                target="_blank"
                rel="noopener noreferrer"
                className="text-black underline underline-offset-4"
              >
                uriv.me
              </a>
              .
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-medium text-black">
              4. Matching &amp; Safety Disclaimer
            </h2>
            <p>
              Best Face is an experimental matching and ranking engine. We do
              not verify user identities, run background checks, or guarantee
              compatibility, mutual contact, or match quality. Exercise caution
              if you ever communicate with or meet anyone offline.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-medium text-black">
              5. Disclaimer of Warranties &amp; Limitation of Liability
            </h2>
            <p>
              Best Face is provided &ldquo;AS IS&rdquo; and &ldquo;AS
              AVAILABLE&rdquo; without warranties of any kind. To the maximum
              extent permitted by law, Best Face and its operators will not be
              liable for any indirect, incidental, special, consequential, or
              punitive damages, or any user conduct or loss of data arising from
              your use of the service.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="text-base font-medium text-black">
              6. Governing Law &amp; Contact
            </h2>
            <p>
              These Terms are governed by the laws of the State of New Mexico,
              United States, without regard to conflict-of-law principles. For
              photo removal, deletion requests, or legal inquiries, contact the
              operator via{' '}
              <a
                href="https://uriv.me"
                target="_blank"
                rel="noopener noreferrer"
                className="text-black underline underline-offset-4"
              >
                uriv.me
              </a>
              . See also our{' '}
              <Link
                href="/privacy"
                className="text-black underline underline-offset-4"
              >
                Privacy Policy
              </Link>
              .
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
            <Link href="/privacy" className="hover:text-black transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="text-black">
              Terms
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
