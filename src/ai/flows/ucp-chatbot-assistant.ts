// ucp-chatbot-assistant.ts
'use server';

/**
 * @fileOverview A chatbot assistant for UCP students.
 *
 * - chatbotAssistantForStudents - A function that answers student questions about university services, enrollment processes, and IT support.
 * - ChatbotAssistantForStudentsInput - The input type for the chatbotAssistantForStudents function.
 * - ChatbotAssistantForStudentsOutput - The return type for the chatbotAssistantForStudents function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ChatbotAssistantForStudentsInputSchema = z.object({
  query: z.string().describe('The question from the student.'),
});
export type ChatbotAssistantForStudentsInput = z.infer<typeof ChatbotAssistantForStudentsInputSchema>;

const ChatbotAssistantForStudentsOutputSchema = z.object({
  answer: z.string().describe('The answer to the student question.'),
});
export type ChatbotAssistantForStudentsOutput = z.infer<typeof ChatbotAssistantForStudentsOutputSchema>;

export async function chatbotAssistantForStudents(input: ChatbotAssistantForStudentsInput): Promise<ChatbotAssistantForStudentsOutput> {
  return chatbotAssistantForStudentsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'chatbotAssistantForStudentsPrompt',
  input: {schema: ChatbotAssistantForStudentsInputSchema},
  output: {schema: ChatbotAssistantForStudentsOutputSchema},
  prompt: `You are a helpful chatbot assistant for students at the University of Central Punjab (UCP).
  Your goal is to answer student questions about university services, enrollment processes, and IT support.

  Question: {{{query}}}

  Answer:`, // keep the answer brief and to the point
});

const chatbotAssistantForStudentsFlow = ai.defineFlow(
  {
    name: 'chatbotAssistantForStudentsFlow',
    inputSchema: ChatbotAssistantForStudentsInputSchema,
    outputSchema: ChatbotAssistantForStudentsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
