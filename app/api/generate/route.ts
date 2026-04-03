import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY || process.env.OPENAI_API_KEY || '',
  baseURL: process.env.DEEPSEEK_BASE_URL || undefined,
});

export async function POST(req: NextRequest) {
  try {
    const { disputeType, jurisdiction, partyRoles, leaseType, evidenceAvailable, desiredOutcome } = await req.json();

    const prompt = `You are an expert landlord-tenant attorney and housing law specialist. Provide a comprehensive legal analysis of a landlord-tenant dispute.

## INPUT
- **Dispute Type:** ${disputeType}
- **Jurisdiction:** ${jurisdiction || 'Not specified — provide general analysis applicable to most U.S. states'}
- **Party Roles & Background:** ${partyRoles || 'Not specified'}
- **Lease Type:** ${leaseType}
- **Evidence Available:** ${evidenceAvailable || 'Not specified'}
- **Desired Outcome:** ${desiredOutcome || 'Not specified'}

## OUTPUT FORMAT
Produce a detailed dispute analysis report in markdown:

### 📋 CASE OVERVIEW
- Summary of the dispute
- Parties involved and their positions
- Applicable lease terms (or implied terms)
- Jurisdictional context for ${jurisdiction || 'general U.S. landlord-tenant law'}

### ⚖️ LEGAL ANALYSIS
Detailed legal analysis of the ${disputeType} dispute:
- Applicable legal standards and burdens of proof
- Strengths and weaknesses of each party's position
- Relevant defenses available to each party
- Analysis of ${leaseType} lease considerations

### 📜 APPLICABLE STATUTES & CASE LAW
- Primary statutes governing this dispute type in ${jurisdiction || 'most jurisdictions'}:
  - Warranty of habitability requirements
  - Anti-retaliation protections
  - State-specific tenant protection laws
  - Local ordinance overlay (if applicable)
- Key case law principles

### 🏛️ SETTLEMENT OPTIONS
Evaluate these options given desired outcome "${desiredOutcome || 'not specified'}":
| Option | Description | Pros | Cons | Likelihood |
|--------|-------------|------|------|------------|
| Negotiation | Direct settlement | | | |
| Mediation | Third-party facilitated | | | |
| Cash-for-Keys | Financial incentive to vacate | | | |
| Payment Plan | Structured rent catch-up | | | |
| Repair Offset | Rent withholding for repairs | | | |
| Formal Court Filing | Summary proceeding | | | |

### 📊 COURT RECOMMENDATION
- Which court/forum is appropriate (magistrate, housing court, general civil)
- Jurisdiction and venue requirements
- Procedural requirements (notices, forms, filing fees)
- Timeline expectations for each path

### 💰 ESTIMATED COSTS
| Cost Category | Estimated Amount |
|--------------|-----------------|
| Court filing fees | |
| Attorney fees (if represented) | |
| Service of process | |
| Sheriff/lockout costs | |
| Appeal bond (if applicable) | |
| Mediation costs | |
| Lost rental income | |
| **Total estimated** | |

### 📝 RECOMMENDED NEXT STEPS
Step-by-step action plan numbered in priority order.

---

IMPORTANT: This is legal information, not legal advice. Recommend consultation with a licensed attorney in ${jurisdiction || 'the relevant jurisdiction'}. Do not guarantee specific outcomes.`;

    const completion = await client.chat.completions.create({
      model: 'deepseek-chat',
      messages: [{ role: 'user', content: prompt }],
      temperature: 0.5,
      max_tokens: 3500,
    });

    const output = completion.choices[0]?.message?.content || 'No output generated.';
    return NextResponse.json({ output });
  } catch (error: any) {
    return NextResponse.json({ error: error.message || 'Generation failed' }, { status: 500 });
  }
}
