import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Send, Loader2, CheckCircle2, AlertCircle, Mail } from 'lucide-react'
import { GithubIcon, FacebookIcon, LinkedinIcon } from '../components/Icons'
import SectionHeading from '../components/SectionHeading'
import Reveal from '../components/Reveal'
import { siteConfig } from '../data/site'
import { useLang } from '../context/LanguageContext'

const empty = { name: '', email: '', subject: '', message: '', type: '' }
const typeKeys = ['web', 'software', 'iot', 'collab', 'other']
const typeValues = { web: 'Website Development', software: 'Software Development', iot: 'IoT Project', collab: 'Collaboration', other: 'Other' }

export default function Contact() {
  const { t } = useLang()
  const c = t.contact
  const [data, setData] = useState(empty)
  const [touched, setTouched] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | success | error | notConfigured

  const validate = (d) => {
    const e = {}
    if (!d.name.trim()) e.name = 'required'
    if (!d.email.trim()) e.email = 'required'
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email.trim())) e.email = 'email'
    if (!d.subject.trim()) e.subject = 'required'
    if (!d.type) e.type = 'required'
    if (!d.message.trim()) e.message = 'required'
    else if (d.message.trim().length < 10) e.message = 'min'
    return e
  }
  const errors = validate(data)
  const msg = (k) => (touched[k] && errors[k] ? c.errors[errors[k]] : null)
  const set = (k) => (e) => { setData((d) => ({ ...d, [k]: e.target.value })); if (status !== 'idle' && status !== 'sending') setStatus('idle') }
  const blur = (k) => () => setTouched((x) => ({ ...x, [k]: true }))

  const submit = async (e) => {
    e.preventDefault()
    setTouched({ name: true, email: true, subject: true, type: true, message: true })
    if (Object.keys(errors).length) return
    if (!siteConfig.formEndpoint) { setStatus('notConfigured'); return }
    setStatus('sending')
    try {
      const res = await fetch(siteConfig.formEndpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({ name: data.name, email: data.email, subject: data.subject, projectType: typeValues[data.type], message: data.message }),
      })
      if (!res.ok) throw new Error('bad response')
      setStatus('success'); setData(empty); setTouched({})
    } catch { setStatus('error') }
  }

  const links = [
    { key: 'email', href: siteConfig.email && `mailto:${siteConfig.email}`, Icon: Mail, label: siteConfig.email },
    { key: 'facebook', href: siteConfig.facebook, Icon: FacebookIcon },
    { key: 'linkedin', href: siteConfig.linkedin, Icon: LinkedinIcon },
    { key: 'github', href: siteConfig.github, Icon: GithubIcon },
  ].filter((l) => l.href)

  const field = (k, label, props = {}) => (
    <div className={`field ${msg(k) ? 'invalid' : ''}`}>
      <label htmlFor={`f-${k}`}>{label} <b aria-hidden="true">*</b></label>
      {props.as === 'textarea'
        ? <textarea id={`f-${k}`} rows={5} value={data[k]} onChange={set(k)} onBlur={blur(k)} placeholder={c.placeholders[k]} aria-invalid={!!msg(k)} aria-describedby={`e-${k}`} />
        : <input id={`f-${k}`} type={props.type || 'text'} value={data[k]} onChange={set(k)} onBlur={blur(k)} placeholder={c.placeholders[k]} aria-invalid={!!msg(k)} aria-describedby={`e-${k}`} autoComplete={props.ac} />}
      <small id={`e-${k}`} role={msg(k) ? 'alert' : undefined}>{msg(k)}</small>
    </div>
  )

  return (
    <section id="contact" className="section alt">
      <div className="container contact">
        <div>
          <SectionHeading eyebrow={c.eyebrow} title={c.title} text={c.text} />
          <Reveal className="contact-links" delay={0.2}>
            <h4>{c.links.title}</h4>
            {links.length ? (
              <ul>{links.map(({ key, href, Icon, label }) => (
                <li key={key}><a href={href} target={key === 'email' ? undefined : '_blank'} rel="noreferrer"><Icon size={18} /> {label || c.links[key]}</a></li>
              ))}</ul>
            ) : <p className="muted">{c.links.none}</p>}
          </Reveal>
        </div>
        <Reveal delay={0.15}>
          <form className="card form" onSubmit={submit} noValidate>
            <div className="row2">{field('name', c.form.name, { ac: 'name' })}{field('email', c.form.email, { type: 'email', ac: 'email' })}</div>
            {field('subject', c.form.subject)}
            <div className={`field ${msg('type') ? 'invalid' : ''}`}>
              <label htmlFor="f-type">{c.form.type} <b aria-hidden="true">*</b></label>
              <select id="f-type" value={data.type} onChange={set('type')} onBlur={blur('type')} aria-invalid={!!msg('type')} aria-describedby="e-type">
                <option value="">{c.form.choose}</option>
                {typeKeys.map((k) => <option key={k} value={k}>{c.form.types[k]}</option>)}
              </select>
              <small id="e-type" role={msg('type') ? 'alert' : undefined}>{msg('type')}</small>
            </div>
            {field('message', c.form.message, { as: 'textarea' })}
            <motion.button type="submit" className="btn btn-primary full" disabled={status === 'sending'} whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }}>
              {status === 'sending' ? (<><Loader2 size={18} className="spin" /> {c.form.sending}</>) : (<>{c.form.submit} <Send size={17} /></>)}
            </motion.button>
            <AnimatePresence mode="wait">
              {status === 'success' && <motion.p key="s" className="alert ok" role="status" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><CheckCircle2 size={18} /> {c.success}</motion.p>}
              {(status === 'error' || status === 'notConfigured') && <motion.p key="e" className="alert bad" role="alert" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}><AlertCircle size={18} /> {status === 'error' ? c.errors.send : c.errors.notConfigured}</motion.p>}
            </AnimatePresence>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
