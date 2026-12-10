import { profile, socials } from '../../data/profile';
import { useCopyToClipboard } from '../../hooks/useCopyToClipboard';
import SectionHeader from '../../components/SectionHeader/SectionHeader';
import Reveal from '../../components/Reveal/Reveal';
import Scribble from '../../components/Scribble/Scribble';
import Icon from '../../components/Icon';
import ContactForm from './ContactForm';
import styles from './Contact.module.css';

const quickLinks = [
  { label: 'LinkedIn', detail: 'Let’s connect', href: socials.find((s) => s.id === 'linkedin').href, icon: 'linkedin', external: true },
  { label: 'GitHub', detail: '@rahulprmr18', href: socials.find((s) => s.id === 'github').href, icon: 'github', external: true },
  { label: 'Resume', detail: 'PDF, 1 page', href: profile.resume, icon: 'download', download: profile.resumeFileName },
];

export default function Contact() {
  const { copied, copy } = useCopyToClipboard();

  return (
    <section id="contact" className={styles.contact} aria-labelledby="contact-title">
      <div className="container">
        <SectionHeader
          index="04"
          kicker="Contact"
          titleId="contact-title"
          title={
            <>
              Have a role in mind? <span className="serif">Let’s talk.</span>
            </>
          }
        >
          <p>
            I’m looking for frontend and React.js roles. Email is the quickest way to reach me, and the form works too.
          </p>
        </SectionHeader>

        <div className={styles.layout}>
          <Reveal className={styles.direct}>
            <p className={`mono ${styles.label}`}>Email: click to copy</p>
            <button
              type="button"
              className={styles.email}
              onClick={() => copy(profile.email)}
              data-cursor={copied ? 'Copied!' : 'Copy'}
            >
              <span className={styles.emailText}>{profile.email}</span>
              <span className={`${styles.copyBadge} ${copied ? styles.copied : ''}`} aria-hidden="true">
                <Icon name={copied ? 'check' : 'copy'} />
                {copied ? 'Copied' : 'Copy'}
              </span>
              <span className="visually-hidden">Copy email address</span>
            </button>
            <p className="visually-hidden" role="status">
              {copied ? 'Email address copied to clipboard.' : ''}
            </p>
            <Scribble shape="underline" className={styles.emailScribble} delay={300} />

            <ul role="list" className={styles.links}>
              <li>
                <a href={`mailto:${profile.email}`} className={styles.link}>
                  <Icon name="mail" className={styles.linkIcon} />
                  <span className={styles.linkLabel}>Open in mail app</span>
                  <Icon name="arrowUpRight" className={styles.linkArrow} />
                </a>
              </li>
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className={styles.link}
                    {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    {...(link.download ? { download: link.download } : {})}
                  >
                    <Icon name={link.icon} className={styles.linkIcon} />
                    <span className={styles.linkLabel}>
                      {link.label}
                      <span className={styles.linkDetail}>{link.detail}</span>
                    </span>
                    <Icon name={link.download ? 'arrowDown' : 'arrowUpRight'} className={styles.linkArrow} />
                    {link.external && <span className="visually-hidden">(opens in a new tab)</span>}
                  </a>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={150}>
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
