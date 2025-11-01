'use server';

/**
 * @fileOverview Selects representative projects from a list of projects, their descriptions, and associated links.
 *
 * - selectRepresentativeProjects - A function that selects the most representative projects.
 * - SelectRepresentativeProjectsInput - The input type for the selectRepresentativeProjects function.
 * - SelectRepresentativeProjectsOutput - The return type for the selectRepresentativeProjects function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ProjectSchema = z.object({
  title: z.string().describe('The title of the project.'),
  description: z.string().describe('A detailed description of the project.'),
  githubLink: z.string().url().optional().describe('The link to the GitHub repository of the project.'),
  liveDemoLink: z.string().url().optional().describe('The link to the live demo of the project.'),
});

export type Project = z.infer<typeof ProjectSchema>;

const SelectRepresentativeProjectsInputSchema = z.object({
  projects: z.array(ProjectSchema).describe('An array of projects to select from.'),
});
export type SelectRepresentativeProjectsInput = z.infer<
  typeof SelectRepresentativeProjectsInputSchema
>;

const SelectRepresentativeProjectsOutputSchema = z.object({
  selectedProjects: z.array(ProjectSchema).describe('The selected representative projects.'),
});
export type SelectRepresentativeProjectsOutput = z.infer<
  typeof SelectRepresentativeProjectsOutputSchema
>;

export async function selectRepresentativeProjects(
  input: SelectRepresentativeProjectsInput
): Promise<SelectRepresentativeProjectsOutput> {
  return selectRepresentativeProjectsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'selectRepresentativeProjectsPrompt',
  input: {schema: SelectRepresentativeProjectsInputSchema},
  output: {schema: SelectRepresentativeProjectsOutputSchema},
  prompt: `You are an expert IT consultant tasked with selecting the most representative projects for an IT service agency called "Pure Developers".

  Given the following list of projects, select the projects that best showcase the expertise and capabilities of Pure Developers in areas like web development, software solutions, and IT consulting.
  Prioritize projects with complete information (title, description, GitHub link, and live demo link) and those that demonstrate strong technical skills and real-world applications.
  Remove any duplicate projects or those that are not relevant to the company's focus.

  Projects:
  {{#each projects}}
  - Title: {{this.title}}
    Description: {{this.description}}
    GitHub Link: {{this.githubLink}}
    Live Demo Link: {{this.liveDemoLink}}
  {{/each}}
  
  Return only the selected projects.

  Output format: JSON array of projects
  `,
});

const selectRepresentativeProjectsFlow = ai.defineFlow(
  {
    name: 'selectRepresentativeProjectsFlow',
    inputSchema: SelectRepresentativeProjectsInputSchema,
    outputSchema: SelectRepresentativeProjectsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
