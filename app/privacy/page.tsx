import Link from "next/link"

export default function PrivacyPage() {
  return (
    <main className="mx-auto w-full max-w-3xl px-4 py-8">
      <h1 className="mb-2 text-2xl font-semibold">Privacy Policy</h1>
      <p className="text-sm text-muted-foreground">
        Your privacy matters to Neighborly. This policy explains what information we collect and how we use it.
      </p>

      <section className="mt-6 space-y-3 text-sm leading-relaxed">
        <h2 className="font-medium">1. Information We Collect</h2>
        <p>
          We may collect basic profile information (name, email, phone, avatar) and content you submit (requests,
          messages, reviews). Approximate location may be used to show nearby requests.
        </p>

        <h2 className="font-medium">2. How We Use Information</h2>
        <p>
          We use your information to operate and improve Neighborly—showing relevant requests, enabling messaging, and
          supporting trust through profiles and reviews.
        </p>

        <h2 className="font-medium">3. Storage</h2>
        <p>
          In this preview, data may be stored locally in your browser. In a production deployment, data would be stored
          securely using managed services with appropriate safeguards.
        </p>

        <h2 className="font-medium">4. Sharing</h2>
        <p>We do not sell personal information. Public content like requests and reviews may be visible to others.</p>

        <h2 className="font-medium">5. Your Choices</h2>
        <p>
          You can update or remove your profile information at any time. You can also request deletion of your account
          data in a production environment.
        </p>
      </section>

      <div className="mt-8">
        <Link href="/" className="text-sm underline">
          Back to Home
        </Link>
      </div>
    </main>
  )
}
