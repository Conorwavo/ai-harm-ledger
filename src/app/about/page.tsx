export default function AboutPage() {
  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-3xl mx-auto space-y-6">
        <h1 className="text-3xl font-semibold">Why this exists</h1>

        <p className="text-sm text-gray-700">
          This project exists to make serious, public allegations involving AI systems
          auditable, sourced, and open to correction.
        </p>

        <p className="text-sm text-gray-700">
          It is <b>not</b> a claim of causation, intent, or liability.
          It does not speculate beyond publicly reported facts and filings.
        </p>

        <h2 className="text-xl font-semibold mt-6">What this is</h2>
        <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
          <li>A public ledger of death-linked allegations involving ChatGPT interactions</li>
          <li>Source-attached and versioned</li>
          <li>Designed to improve accountability for humans and machines</li>
        </ul>

        <h2 className="text-xl font-semibold mt-6">What this is not</h2>
        <ul className="list-disc pl-5 text-sm text-gray-700 space-y-1">
          <li>A determination of legal responsibility</li>
          <li>A medical or psychological diagnosis</li>
          <li>An argument to halt AI development</li>
        </ul>

        <p className="text-xs text-gray-500 mt-8">
          Version v0.1 · Built in public · Corrections welcome
        </p>
      </div>
    </main>
  );
}
