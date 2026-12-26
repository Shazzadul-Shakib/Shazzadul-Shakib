import Section from '@/components/ui/Section';
import SocialLinks from '@/components/ui/SocialLinks';
import CopyButton from '@/components/ui/CopyButton';
import ContactForm from './ContactForm';
import { siteConfig } from '@/utils/constants';

export default function ContactSection() {
  return (
    <Section id='contact' title="Let's talk">
      <div className='reveal grid gap-10 lg:grid-cols-12'>
        <div className='flex flex-col items-start gap-6 lg:col-span-5'>
          <p className='max-w-md text-lg leading-relaxed text-muted'>
            Whether you have a new project, a question about technology, or just want to say hi, my
            inbox is always open.
          </p>
          <div className='panel spot w-full p-5'>
            <p className='text-sm text-muted'>Email me directly</p>
            <a href={`mailto:${siteConfig.email}`} className='mt-1 block break-all font-mono text-cyan underline-offset-4 hover:underline'>
              {siteConfig.email}
            </a>
            <div className='mt-4'>
              <CopyButton value={siteConfig.email} label='Copy email' />
            </div>
          </div>
          <p className='text-muted'>Based in Bangladesh</p>
          <SocialLinks className='-ml-2.5' />
        </div>
        <div className='lg:col-span-7'>
          <ContactForm />
        </div>
      </div>
    </Section>
  );
}
