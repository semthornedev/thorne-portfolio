import { useEffect, useState } from 'react'
import { contact, profile, socials } from '../../data/portfolio'
import type { IconName } from '../../types/portfolio'
import { DownloadCvButton } from '../ui/DownloadCvButton'
import { Icon } from '../ui/Icon'
import { Reveal } from '../ui/Reveal'
import { Section } from '../ui/Section'
import { SocialLinks } from '../ui/SocialLinks'
import { ContactForm } from './contact/ContactForm'
import styles from './Contact.module.css'

interface ChannelLink {
  value: string
  href?: string
}

interface Channel {
  icon: IconName
  label: string
  /** One or more values, stacked (e.g. two phone numbers). */
  links: ChannelLink[]
}

const telegram = socials.find((social) => social.icon === 'telegram')

const allChannels: Channel[] = [
  { icon: 'mail', label: 'Email', links: [{ value: profile.email, href: `mailto:${profile.email}` }] },
  {
    icon: 'phone',
    label: 'Phone',
    links: profile.phones.map((phone) => ({ value: phone, href: `tel:${phone.replace(/[^\d+]/g, '')}` })),
  },
  { icon: 'telegram', label: 'Telegram', links: [{ value: telegram?.handle ?? '', href: telegram?.url }] },
  {
    icon: 'map-pin',
    label: profile.address ? 'Address' : 'Location',
    links: [{ value: profile.address || profile.location }],
  },
]

// Empty values (e.g. no phone number yet) are skipped automatically.
const channels = allChannels
  .map((channel) => ({ ...channel, links: channel.links.filter((link) => link.value.trim() !== '') }))
  .filter((channel) => channel.links.length > 0)

function CopyEmailButton() {
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return
    const timer = window.setTimeout(() => setCopied(false), 2000)
    return () => window.clearTimeout(timer)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <>
      <button
        type="button"
        className={styles.copy}
        onClick={copy}
        aria-label={copied ? 'Email copied' : 'Copy email address'}
        title={copied ? 'Copied!' : 'Copy email'}
        data-copied={copied}
      >
        <Icon name={copied ? 'check' : 'copy'} size={16} />
      </button>
      <span className="sr-only" role="status">
        {copied ? 'Email address copied to clipboard' : ''}
      </span>
    </>
  )
}

export function Contact() {
  return (
    <Section id="contact" className={styles.section}>
      <div className={styles.layout}>
        <div className={styles.info}>
          <Reveal>
            <p className={styles.message}>{contact.message}</p>
          </Reveal>

          <Reveal delay={80}>
            <ul className={styles.channels}>
              {channels.map((channel) => (
                <li key={channel.label} className={styles.channel}>
                  <span className={styles.channelIcon}>
                    <Icon name={channel.icon} size={18} />
                  </span>
                  <span className={styles.channelText}>
                    <span className={styles.channelLabel}>{channel.label}</span>
                    {channel.links.map((link) =>
                      link.href ? (
                        <a
                          key={link.value}
                          href={link.href}
                          className={styles.channelValue}
                          {...(link.href.startsWith('http') && { target: '_blank', rel: 'noopener noreferrer' })}
                        >
                          {link.value}
                        </a>
                      ) : (
                        <span key={link.value} className={styles.channelValue} data-wrap="true">
                          {link.value}
                        </span>
                      ),
                    )}
                  </span>
                  {channel.icon === 'mail' && <CopyEmailButton />}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={160}>
            <dl className={styles.meta}>
              <div>
                <dt>
                  <Icon name="clock" size={15} />
                  Response time
                </dt>
                <dd>{contact.responseTime}</dd>
              </div>
              <div>
                <dt>
                  <Icon name="globe" size={15} />
                  Work model
                </dt>
                <dd>{contact.workModel}</dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={220} className={styles.actions}>
            <DownloadCvButton />
            <SocialLinks />
          </Reveal>
        </div>

        <Reveal delay={120} className={styles.formColumn}>
          <ContactForm />
        </Reveal>
      </div>
    </Section>
  )
}
