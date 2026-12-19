import Logo from './Logo'
import { GithubIcon, FacebookIcon, LinkedinIcon } from './Icons'
import { Mail } from 'lucide-react'
import { navItems, siteConfig } from '../data/site'
import { useLang } from '../context/LanguageContext'

export default function Footer() {
  const { t } = useLang()
  const socials = [
    { key: 'email', href: siteConfig.email && `mailto:${siteConfig.email}`, Icon: Mail },
    { key: 'facebook', href: siteConfig.facebook, Icon: FacebookIcon },
    { key: 'linkedin', href: siteConfig.linkedin, Icon: LinkedinIcon },
    { key: 'github', href: siteConfig.github, Icon: GithubIcon },
  ].filter((s) => s.href)

  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Logo height={52} />
          <p className="footer-text">{t.footer.text}</p>
          <p className="footer-inst">{t.footer.institution}<br />{t.footer.department}</p>
        </div>
        <div>
          <h4>{t.footer.links}</h4>
          <ul>{navItems.map((id) => <li key={id}><a href={`#${id}`}>{t.nav[id]}</a></li>)}</ul>
        </div>
        {socials.length > 0 && (
          <div>
            <h4>{t.footer.connect}</h4>
            <div className="social-row">
              {socials.map(({ key, href, Icon }) => (
                <a key={key} href={href} target={key === 'email' ? undefined : '_blank'} rel="noreferrer" aria-label={t.contact.links[key]}><Icon size={20} /></a>
              ))}
            </div>
          </div>
        )}
      </div>
      <div className="container footer-bottom"><span>{t.footer.rights}</span></div>
    </footer>
  )
}
