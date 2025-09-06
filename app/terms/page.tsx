import Link from "next/link"

export default function TermsPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8">
      <h1 className="mb-2 text-2xl font-semibold">Terms of Service</h1>
      <p className="text-sm text-muted-foreground">
        Welcome to Neighborly. By accessing or using our website and services, you agree to these Terms of Service.
      </p>

      <section className="mt-6 space-y-3 text-sm leading-relaxed">
        <h2 className="font-medium">1. Service Overview</h2>
        <p>
          Neighborly is a community platform that helps neighbors request assistance or offer help. Requests may be
          volunteer-based or paid, but all arrangements are strictly between the participants.
        </p>

        <h2 className="font-medium">2. User Responsibilities</h2>
        <p>
          You are responsible for the accuracy of information you post, as well as complying with local laws and
          regulations. You must treat other users respectfully and avoid illegal, unsafe, or inappropriate activities.
        </p>

        <h2 className="font-medium">3. Payments</h2>
        <p>
          Payments, when applicable, are between users. Neighborly does not process payments in this preview experience
          and is not a party to any transaction between users.
        </p>

        <h2 className="font-medium">4. Reviews and Conduct</h2>
        <p>
          Reviews should reflect genuine experiences. Only participants of a completed job may leave a review. We may
          remove abusive or fraudulent content.
        </p>

        <h2 className="font-medium">5. Limitation of Liability</h2>
        <p>
          Neighborly is provided “as is.” We do not guarantee the quality, timing, or outcome of any requests, and we
          are not liable for damages arising from use of the platform.
        </p>

        <h2 className="font-medium">6. Changes</h2>
        <p>We may update these terms from time to time. Continued use constitutes acceptance of the revised terms.</p>
      </section>

      <div className="mt-8">
        <Link href="/" className="text-sm underline">
          Back to Home
        </Link>
      </div>
    </main>
  )
}
