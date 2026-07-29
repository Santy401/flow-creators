import Link from "next/link";

export default function TermsPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <h1 className="text-2xl font-bold mb-4">Terms of Service</h1>
      <p className="text-sm text-muted-foreground mb-8">
        These are placeholder terms for development purposes.
      </p>
      <p className="text-sm text-muted-foreground">
        This is a HomeLab project. No real services are provided.
      </p>
      <p className="mt-8">
        <Link href="/" className="text-primary underline">← Back to home</Link>
      </p>
    </div>
  );
}
