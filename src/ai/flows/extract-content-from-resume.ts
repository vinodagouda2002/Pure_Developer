'use server';

/**
 * @fileOverview Extracts project details, experiences, and skills from a resume (PDF) using AI.
 *
 * - extractContentFromResume - A function that handles the resume content extraction process.
 * - ExtractContentFromResumeInput - The input type for the extractContentFromResume function.
 * - ExtractContentFromResumeOutput - The return type for the extractContentFromResume function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractContentFromResumeInputSchema = z.object({
  resumeDataUri: z
    .string()
    .describe(
      "The resume file (PDF) as a data URI that must include a MIME type and use Base64 encoding. Expected format: 'data:<mimetype>;base64,<encoded_data>'."
    ),
});
export type ExtractContentFromResumeInput = z.infer<typeof ExtractContentFromResumeInputSchema>;

const ExtractContentFromResumeOutputSchema = z.object({
  projects: z.array(
    z.object({
      title: z.string().describe('The title of the project.'),
      description: z.string().describe('A brief description of the project.'),
      technologies: z.string().describe('A comma-separated list of technologies used in the project.'),
      githubLink: z.string().optional().describe('The link to the project on GitHub.'),
      liveDemoLink: z.string().optional().describe('The link to a live demo of the project.'),
    })
  ).describe('A list of projects extracted from the resume.'),
  experience: z.array(
    z.object({
      title: z.string().describe('The job title or role.'),
      company: z.string().describe('The name of the company or organization.'),
      dates: z.string().describe('The start and end dates of the employment.'),
      description: z.string().describe('A description of the responsibilities and achievements.'),
    })
  ).describe('A list of work experiences extracted from the resume.'),
  skills: z.array(z.string()).describe('A list of skills extracted from the resume.'),
});
export type ExtractContentFromResumeOutput = z.infer<typeof ExtractContentFromResumeOutputSchema>;

export async function extractContentFromResume(input: ExtractContentFromResumeInput): Promise<ExtractContentFromResumeOutput> {
  return extractContentFromResumeFlow(input);
}

const prompt = ai.definePrompt({
  name: 'extractContentFromResumePrompt',
  input: {schema: ExtractContentFromResumeInputSchema},
  output: {schema: ExtractContentFromResumeOutputSchema},
  prompt: `You are an expert resume parser. Your job is to extract project details, work experience, and skills from a resume.

  Analyze the resume content provided in the following data URI, and extract the following information:

  1.  Project Details: Extract all project details, including project names, descriptions, technologies used, GitHub links, and live demo links. Remove any duplicate projects.
  2.  Work Experience: Extract all work experiences, including job titles, company names, dates of employment, and descriptions of responsibilities and achievements.
  3.  Skills: Extract a list of technical skills mentioned in the resume.

  Resume Content: {{media url=resumeDataUri}}
  \n  Ensure that the extracted content is well-structured and easy to read.
  Follow the schema for output.  If a field is not present in the resume, leave it blank.  Do not add extra fields not present in the schema.
  `,
});

const extractContentFromResumeFlow = ai.defineFlow(
  {
    name: 'extractContentFromResumeFlow',
    inputSchema: ExtractContentFromResumeInputSchema,
    outputSchema: ExtractContentFromResumeOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
