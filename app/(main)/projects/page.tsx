import type { Metadata } from 'next';
import Section from '@/components/ui/Section';
import ProjectGallery from '@/components/projects/ProjectGallery';
import { getProjects } from '@/lib/queries';

export const metadata: Metadata = {
  title: 'Projects',
  description: 'A curated list of projects, case studies, and product builds.',
};

export default async function ProjectsPage() {
  const projects = await getProjects();

  return (
    <Section as='h1' title='Projects' subtitle='Product-focused projects from idea to deployment.'>
      <ProjectGallery projects={projects} headingLevel='h2' filterable />
    </Section>
  );
}
