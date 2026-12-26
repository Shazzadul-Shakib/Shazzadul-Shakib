import Link from 'next/link';
import Section from '@/components/ui/Section';
import ProjectGallery from '@/components/projects/ProjectGallery';
import { getProjects } from '@/lib/queries';

export default async function ProjectsSection() {
  const projects = await getProjects();

  return (
    <Section
      id='projects'
      title='Projects'
      subtitle="A selection of projects I've built from concept to deployment."
      action={
        (
          <Link href='/projects' className='link'>
            Browse and filter all projects
          </Link>
        )
      }
    >
      <ProjectGallery projects={projects.slice(0, 3)} />
    </Section>
  );
}
