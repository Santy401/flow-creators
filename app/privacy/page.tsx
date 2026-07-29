import Link from "next/link";

export default function PrivacyPage() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-16">
      <h1 className="text-2xl font-bold mb-4">Privacy Policy</h1>
      <p className="text-sm text-muted-foreground mb-8">
        Placeholder privacy policy for development purposes.
      </p>
      <p className="text-sm text-muted-foreground">
        No user data is collected, stored, or shared. This is a HomeLab project.
      </p>
      <p className="mt-8">
        <Link href="/" className="text-primary underline">← Back to home</Link>
      </p>
    </div>
  );
}
