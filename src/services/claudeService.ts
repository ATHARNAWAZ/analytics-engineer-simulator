import Anthropic from '@anthropic-ai/sdk'
import type { Question } from '../types/question'

export interface Feedback {
  score: number
  isCorrect: boolean
  summary: string
  strengths: string[]
  improvements: string[]
  idealAnswerExplanation: string
  followUpQuestion: string
  xpEarned: number
}

const getClient = () =>
  new Anthropic({
    apiKey: import.meta.env.VITE_ANTHROPIC_API_KEY || '',
    dangerouslyAllowBrowser: true,
  })

export async function getAIFeedback(
  question: Question,
  userAnswer: string,
  hintsUsed: number,
  timeSpent: number
): Promise<Feedback> {
  const client = getClient()

  const prompt = `You are an expert analytics engineering interviewer. Evaluate this answer for a technical interview question.

**Question:** ${question.title}
**Topic:** ${question.topic}
**Difficulty:** ${question.difficulty}
**Type:** ${question.type}

**Question Description:**
${question.description}

**Ideal Answer:**
${question.idealAnswer}

**User's Answer:**
${userAnswer || '(no answer provided)'}

**Context:**
- Hints used: ${hintsUsed} of ${question.hints.length}
- Time spent: ${Math.floor(timeSpent / 60)}m ${timeSpent % 60}s
- Time limit: ${Math.floor(question.timeLimit / 60)}m ${question.timeLimit % 60}s

Please evaluate the answer and respond with a JSON object (no markdown, just raw JSON) with this exact structure:
{
  "score": <0-100 integer>,
  "isCorrect": <true if score >= 70>,
  "summary": "<2-3 sentence overall assessment>",
  "strengths": ["<strength 1>", "<strength 2>"],
  "improvements": ["<improvement 1>", "<improvement 2>"],
  "idealAnswerExplanation": "<clear explanation of the ideal answer and key concepts>",
  "followUpQuestion": "<a relevant follow-up question an interviewer might ask>",
  "xpEarned": <10-50 based on score and difficulty>
}

Scoring guide:
- 90-100: Perfect or near-perfect answer
- 70-89: Good answer with minor gaps
- 50-69: Partial understanding shown
- 30-49: Some relevant points but significant gaps
- 0-29: Off-track or no meaningful answer

XP guide:
- Hard + score 90+: 50 XP
- Hard + score 70-89: 35 XP
- Medium + score 90+: 40 XP
- Medium + score 70-89: 30 XP
- Easy + score 90+: 25 XP
- Any score < 70: 10-15 XP
- Deduct 5 XP per hint used (minimum 10 XP)`

  try {
    const message = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1024,
      messages: [{ role: 'user', content: prompt }],
    })

    const content = message.content[0]
    if (content.type !== 'text') throw new Error('Unexpected response type')

    const text = content.text.trim()
    const jsonStart = text.indexOf('{')
    const jsonEnd = text.lastIndexOf('}')
    const jsonStr = text.slice(jsonStart, jsonEnd + 1)

    const parsed = JSON.parse(jsonStr) as Feedback
    return parsed
  } catch (error) {
    console.error('Claude API error:', error)
    // Fallback scoring for when API is unavailable
    return generateFallbackFeedback(question, userAnswer, hintsUsed)
  }
}

function generateFallbackFeedback(
  question: Question,
  userAnswer: string,
  hintsUsed: number
): Feedback {
  const hasAnswer = userAnswer.trim().length > 20
  const score = hasAnswer ? 65 : 0
  const xpEarned = Math.max(10, score / 2 - hintsUsed * 5)

  return {
    score,
    isCorrect: score >= 70,
    summary: hasAnswer
      ? 'Your answer has been recorded. AI feedback is currently unavailable — please check your API key in .env'
      : 'No answer was provided.',
    strengths: hasAnswer ? ['You provided an answer'] : [],
    improvements: [
      'Set VITE_ANTHROPIC_API_KEY in your .env file for AI-powered feedback',
      'Compare your answer with the ideal answer shown below',
    ],
    idealAnswerExplanation: question.explanation,
    followUpQuestion: `Can you explain the trade-offs involved in ${question.title.toLowerCase()}?`,
    xpEarned: Math.round(xpEarned),
  }
}

export async function getMockInterviewFeedback(
  questions: Question[],
  answers: Record<string, string>
): Promise<string> {
  const client = getClient()

  const summary = questions
    .map((q, i) => `Q${i + 1}: ${q.title}\nAnswer: ${answers[q.id] || '(no answer)'}`)
    .join('\n\n')

  const prompt = `You are conducting a mock analytics engineering interview. Here are the questions and answers from a ${questions.length}-question session:

${summary}

Please provide:
1. An overall performance assessment (2-3 sentences)
2. Top 3 strengths demonstrated
3. Top 3 areas for improvement
4. Specific topics to study before a real interview
5. An estimated readiness score out of 10

Format as a structured text response (no JSON needed). Be encouraging but honest.`

  try {
    const message = await client.messages.create({
      model: 'claude-sonnet-4-20250514',
      max_tokens: 1500,
      messages: [{ role: 'user', content: prompt }],
    })

    const content = message.content[0]
    if (content.type !== 'text') throw new Error('Unexpected response type')
    return content.text
  } catch (error) {
    console.error('Claude API error:', error)
    return 'AI feedback unavailable. Please check your VITE_ANTHROPIC_API_KEY in .env and try again.'
  }
}
