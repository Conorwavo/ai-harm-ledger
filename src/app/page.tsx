import { cases, LEDGER_VERSION } from "@/data/cases";

console.log("🔥 SRC/APP/PAGE.TSX IS LOADING");

export default function Page() {
  const totalDeaths = cases.reduce((sum, c) => sum + c.deaths, 0);

  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <div className="max-w-4xl mx-auto space-y-6">
        <header>
          <h1 className="text-3xl font-semibold">
            Public AI Harm Ledger
          </h1>
          <p className="text-sm text-gray-600 mt-2">
            Publicly auditable, source-attached allegations. Not a claim of causation.
          </p>
          <p className="text-xs text-gray-500 mt-1">
            Version {LEDGER_VERSION}
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="bg-white border rounded-xl p-4">
            <div className="text-sm text-gray-500">Cases</div>
            <div className="text-2xl font-semibold">{cases.length}</div>
          </div>

          <div className="bg-white border rounded-xl p-4">
            <div className="text-sm text-gray-500">Deaths cited</div>
            <div className="text-2xl font-semibold">{totalDeaths}</div>
          </div>

          <div className="bg-white border rounded-xl p-4">
            <div className="text-sm text-gray-500">Provisional cases</div>
            <div className="text-2xl font-semibold">
              {cases.filter(c => c.provisional).length}
            </div>
          </div>
        </div>

        <div className="bg-white border rounded-xl overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-gray-50">
              <tr>
                <th className="text-left p-3">Case</th>
                <th className="text-left p-3">Type</th>
                <th className="text-left p-3">Deaths</th>
                <th className="text-left p-3">Source</th>
              </tr>
            </thead>
            <tbody>
              {cases.map(c => (
                <tr key={c.id} className="border-t">
                  <td className="p-3">{c.title}</td>
                  <td className="p-3">{c.type}</td>
                  <td className="p-3">{c.deaths}</td>
                  <td className="p-3">{c.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </main>
  );
}
