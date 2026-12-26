import Section from '@/components/ui/Section';
import { getSkillGroups } from '@/lib/queries';
import SkillExplorer from './SkillExplorer';

export default async function SkillsSection() {
  const groups = await getSkillGroups();

  return (
    <Section id='skills' title='Tech stack' subtitle='Filter by layer or search for a specific tool.'>
      <SkillExplorer groups={groups} />
    </Section>
  );
}
