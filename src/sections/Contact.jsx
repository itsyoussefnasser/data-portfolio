import { useState } from 'react'
import Reveal from '../components/Reveal.jsx'
import SectionHead from '../components/SectionHead.jsx'
import Tilt3D from '../components/Tilt3D.jsx'
import { contact, site } from '../config.js'
import portrait from '../assets/portrait.jpg'

export default function Contact() {
  const [form, setForm] = useState({ name: '', role: '', email: '', status: 'I have a project', info: '' })
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = (e) => {
    e.preventDefault()
    const subject = encodeURIComponent(`Portfolio inquiry from ${form.name || 'your website'}`)
    const body = encodeURIComponent(
      `Name: ${form.name}\nRole: ${form.role}\nEmail: ${form.email}\nStatus: ${form.status}\n\n${form.info}`,
    )
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`
  }

  return (
    <section id="contact" className="px-4 py-10">
      <div className="panel">
        <SectionHead label={contact.label} heading={contact.heading} />
        <div className="grid gap-12 md:grid-cols-2">
          <Reveal>
            <h3 className="heading text-3xl md:text-4xl">{contact.formTitle}</h3>
            <p className="mt-2 text-sm text-muted">{contact.formSub}</p>
            <form onSubmit={submit} className="mt-8 space-y-6">
              <label className="block">
                <span className="mb-1 block text-sm font-medium">Your Full Name *</span>
                <input required value={form.name} onChange={set('name')} placeholder="John Smith" autoComplete="name" />
              </label>
              <label className="block">
                <span className="mb-1 block text-sm font-medium">Your Role *</span>
                <input required value={form.role} onChange={set('role')} placeholder="Founder, Recruiter, Freelancer, etc." />
              </label>
              <label className="block">
                <span className="mb-1 block text-sm font-medium">Your E-mail Address *</span>
                <input required type="email" value={form.email} onChange={set('email')} placeholder="mail@example.com" autoComplete="email" />
              </label>
              <fieldset>
                <legend className="mb-2 text-sm font-medium">Your status? *</legend>
                <div className="flex gap-6">
                  {['I have a project', 'I am a recruiter'].map((s) => (
                    <label key={s} className="flex cursor-pointer items-center gap-2 text-sm text-ink/80">
                      <input
                        type="radio"
                        name="status"
                        value={s}
                        checked={form.status === s}
                        onChange={set('status')}
                        className="h-4 w-4 accent-accent"
                        style={{ width: '1rem' }}
                      />
                      {s}
                    </label>
                  ))}
                </div>
              </fieldset>
              <label className="block">
                <span className="mb-1 block text-sm font-medium">More info *</span>
                <textarea
                  required
                  rows="3"
                  value={form.info}
                  onChange={set('info')}
                  placeholder="What's this about? Project, hiring, or opportunity?"
                />
              </label>
              <button
                type="submit"
                className="w-full rounded-xl bg-accent py-3.5 text-sm font-semibold text-white transition-colors hover:bg-accentdark"
              >
                Submit <span aria-hidden="true">›</span>
              </button>
            </form>
          </Reveal>

          <Reveal delay={0.15}>
            <Tilt3D max={4} className="relative h-full min-h-[420px] overflow-hidden rounded-3xl shadow-card">
              <img src={portrait} alt={`${site.firstName} ${site.lastName}`} className="parallax-img absolute inset-0 h-full w-full object-cover" />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/35 to-transparent p-7 pt-20">
                <p className="text-sm leading-relaxed text-white/95">{contact.note}</p>
                <p className="mt-4 font-hand text-3xl text-white">
                  {site.firstName} {site.lastName}
                </p>
              </div>
            </Tilt3D>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
