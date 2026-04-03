'use client';
import { useState } from 'react';

export default function Home() {
  const [disputeType, setDisputeType] = useState('non-payment');
  const [jurisdiction, setJurisdiction] = useState('');
  const [partyRoles, setPartyRoles] = useState('');
  const [leaseType, setLeaseType] = useState('fixed-term');
  const [evidenceAvailable, setEvidenceAvailable] = useState('');
  const [desiredOutcome, setDesiredOutcome] = useState('');
  const [loading, setLoading] = useState(false);
  const [output, setOutput] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setOutput('');
    setError('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ disputeType, jurisdiction, partyRoles, leaseType, evidenceAvailable, desiredOutcome }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Generation failed');
      setOutput(data.output);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="max-w-3xl mx-auto px-4 py-12">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2">
            <span className="text-teal-400">🏠</span> AI Landlord-Tenant Dispute Analyzer
          </h1>
          <p className="text-gray-400">Legal analysis and resolution options for landlord-tenant conflicts</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Dispute Type</label>
              <select value={disputeType} onChange={(e) => setDisputeType(e.target.value)}
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-teal-500">
                <option value="non-payment">Non-Payment of Rent</option>
                <option value="eviction">Eviction / Holdover</option>
                <option value="security-deposit">Security Deposit Dispute</option>
                <option value="repair">Failure to Repair / Maintain</option>
                <option value="lease-violation">Lease Violation</option>
                <option value="noise-nuisance">Noise / Nuisance</option>
                <option value="illegal-entry">Illegal Entry / Privacy</option>
                <option value="retaliation">Retaliatory Eviction</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-1">Jurisdiction (State)</label>
              <input type="text" value={jurisdiction} onChange={(e) => setJurisdiction(e.target.value)}
                placeholder="e.g., California, New York, Texas"
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Party Roles & Background</label>
            <textarea value={partyRoles} onChange={(e) => setPartyRoles(e.target.value)}
              placeholder="Describe the parties: residential/commercial, landlord/property manager, tenant circumstances, length of tenancy..."
              rows={3}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Lease Type</label>
            <select value={leaseType} onChange={(e) => setLeaseType(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white focus:outline-none focus:ring-2 focus:ring-teal-500">
              <option value="fixed-term">Fixed-Term Lease</option>
              <option value="month-to-month">Month-to-Month</option>
              <option value="oral">Oral / Verbal Agreement</option>
              <option value="commercial">Commercial Lease</option>
              <option value="section-8">Section 8 / Subsidized</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Evidence Available</label>
            <textarea value={evidenceAvailable} onChange={(e) => setEvidenceAvailable(e.target.value)}
              placeholder="Describe available evidence: lease agreement, written notices, photos, communications, payment records, witness statements..."
              rows={2}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500" />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Desired Outcome</label>
            <input type="text" value={desiredOutcome} onChange={(e) => setDesiredOutcome(e.target.value)}
              placeholder="e.g., Keep tenant, negotiate cash-for-keys, full eviction, repair order..."
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-teal-500" />
          </div>

          <button type="submit" disabled={loading}
            className="w-full bg-teal-600 hover:bg-teal-500 disabled:bg-teal-800 text-white font-semibold py-3 px-6 rounded-lg transition-colors">
            {loading ? 'Analyzing Dispute...' : 'Analyze Landlord-Tenant Dispute'}
          </button>
        </form>

        {error && <div className="mt-6 bg-red-900/30 border border-red-700 rounded-lg p-4 text-red-300">{error}</div>}

        {output && (
          <div className="mt-8">
            <div className="flex items-center justify-between mb-3">
              <h2 className="text-xl font-semibold text-teal-400">Dispute Analysis</h2>
              <button onClick={() => navigator.clipboard.writeText(output)}
                className="text-sm text-gray-400 hover:text-white bg-gray-800 px-3 py-1 rounded">Copy</button>
            </div>
            <div className="bg-gray-900 border border-gray-700 rounded-xl p-6 overflow-x-auto">
              <pre className="whitespace-pre-wrap text-sm font-mono text-gray-200">{output}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
