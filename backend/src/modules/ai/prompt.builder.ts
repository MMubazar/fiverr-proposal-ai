export interface GenerationInput {
  jobTitle: string;
  jobDescription: string;
  skills?: string[];
  platform?: string;
  tone?: string;
  freelancerName?: string;
  freelancerHeadline?: string;
}

const TONE_GUIDE: Record<string, string> = {
  professional: 'confident, polished, and professional',
  friendly: 'warm, approachable, and personable while staying professional',
  persuasive: 'persuasive and results-driven, emphasizing ROI and outcomes',
  concise: 'extremely concise and punchy, no filler',
  enthusiastic: 'energetic and enthusiastic, showing genuine excitement',
};

function context(input: GenerationInput): string {
  const skills = input.skills?.length
    ? input.skills.join(', ')
    : 'relevant professional skills';
  const tone = TONE_GUIDE[input.tone ?? 'professional'] ?? TONE_GUIDE.professional;
  return [
    `Platform: ${input.platform || 'Fiverr'}`,
    `Job title: ${input.jobTitle}`,
    `Job description: """${input.jobDescription}"""`,
    `Freelancer skills: ${skills}`,
    input.freelancerName ? `Freelancer name: ${input.freelancerName}` : '',
    input.freelancerHeadline
      ? `Freelancer headline: ${input.freelancerHeadline}`
      : '',
    `Desired tone: ${tone}`,
  ]
    .filter(Boolean)
    .join('\n');
}

const SYSTEM = `You are an elite freelance proposal strategist who has won millions of dollars in contracts on Upwork, Fiverr and Freelancer. You write proposals that get replies. You never use generic openings like "I am excited to apply". You open with a hook tied to the client's specific problem, demonstrate understanding, present a concise plan, and end with a clear call to action. You never invent fake past clients or metrics.`;

export function buildProposalPrompt(input: GenerationInput): string {
  return `${SYSTEM}

Write a winning proposal for the following job. Requirements:
- Open with a personalized hook referencing the client's actual need (no "I hope this finds you well").
- Show you understand the problem in 1-2 sentences.
- Present a short, scannable plan or approach (use 3-4 short bullet points).
- Briefly establish credibility based ONLY on the provided skills.
- End with a confident, low-friction call to action.
- 130-200 words. Use line breaks for readability. Plain text, no markdown headers.

${context(input)}

Proposal:`;
}

export function buildCoverLetterPrompt(input: GenerationInput): string {
  return `${SYSTEM}

Write a polished cover letter for this opportunity. It should be slightly more formal than a proposal, 150-220 words, with a greeting and sign-off. Plain text.

${context(input)}

Cover letter:`;
}

export function buildFollowUpPrompt(input: GenerationInput): string {
  return `${SYSTEM}

Write a short, friendly follow-up message to send 3-4 days after the proposal if the client hasn't replied. It must add value (a quick idea or question), never sound needy, and be under 70 words. Plain text.

${context(input)}

Follow-up message:`;
}

/**
 * Deterministic local fallback used when no Gemini API key is configured,
 * so the product remains fully functional in demo mode.
 */
export function fallbackProposal(input: GenerationInput): string {
  const name = input.freelancerName || 'there';
  void name;
  const skills = input.skills?.slice(0, 3).join(', ') || 'the exact skill set';
  const need = input.jobTitle || 'your project';
  return `Hi — I read your brief on "${need}" closely, and the part about getting it done right (not just done) stood out to me.

Here's how I'd approach it:
• Start with a quick audit so we align on scope and success metrics before any work begins
• Build in focused milestones so you see progress early and often
• Hand off clean, documented deliverables you (or your team) can run with

I work with ${skills}, and I care more about your outcome than billing hours. If it helps, I can share a 2-line plan tailored to your timeline.

Would it make sense to hop on a quick call this week to scope it out?`;
}

export function fallbackCoverLetter(input: GenerationInput): string {
  const role = input.jobTitle || 'this role';
  return `Dear Hiring Manager,

I'm writing regarding ${role}. After reading your description, I'm confident I can deliver exactly what you're looking for — and then some.

My focus is simple: understand the real goal behind the project, then execute with clear communication and zero surprises. I bring ${
    input.skills?.join(', ') || 'a strong, relevant toolkit'
  } and a track record of shipping work that clients are genuinely happy to pay for.

I'd welcome the chance to discuss how I can help. Thank you for your time and consideration.

Warm regards,
${input.freelancerName || 'Your Freelancer'}`;
}

export function fallbackFollowUp(input: GenerationInput): string {
  return `Hi! Quick follow-up on my proposal for "${
    input.jobTitle || 'your project'
  }". I had one more idea that could save you time on this — happy to share it whenever you have a moment. No rush, and either way I'd love to help when the timing's right.`;
}
