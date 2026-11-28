import { useState } from 'react';
import { ArrowDown, ArrowRight, Download, ExternalLink, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { CursorRing, DotField, Magnetic, ReactiveText, Spotlight, Tilt, usePointerVars } from './fx';
import { profile, projects, skills, timeline, type Project } from './data';

function LinkBtn({ href, children, icon }: { href: string; children: React.ReactNode; icon: React.ReactNode }) {
  return href
    ? <a className="btn" href={href} target="_blank" rel="noreferrer">{icon}{children}</a>
    : <span className="btn" aria-disabled="true" title="Link coming soon">{icon}{children} <span className="text-dim">(soon)</span></span>;
}

function Section({ id, cmd, children }: { id: string; cmd: string; children: React.ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-5xl px-5 py-14">
      <h2 className="mb-6 text-lg"><span className="text-green">$</span> <span className="text-dim">{cmd}</span></h2>
      {children}
    </section>
  );
}

function Flow({ title, steps }: { title: string; steps: string[] }) {
  return (
    <div>
      <div className="mb-2 text-xs uppercase tracking-widest text-dim">how it works · {title}</div>
      <ol className="flex flex-col gap-1.5 sm:flex-row sm:flex-wrap sm:items-center">
        {steps.map((s, i) => (
          <li key={s} className="flex items-center gap-1.5">
            <span className="border border-cyan/40 bg-cyan/5 px-2 py-1 text-xs text-cyan"><span className="text-dim">{i + 1}</span> {s}</span>
            {i < steps.length - 1 && <ArrowRight size={12} className="hidden text-dim sm:block" aria-hidden />}
          </li>
        ))}
      </ol>
    </div>
  );
}

function Card({ p, open, toggle }: { p: Project; open: boolean; toggle: () => void }) {
  return (
    <Tilt className="border border-line bg-panel/70 p-5 backdrop-blur-sm">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-xl font-bold text-fg">{p.name}</h3>
          <div className="mt-0.5 text-xs text-amber">{p.kind}</div>
        </div>
        <dl className="flex gap-4 text-right text-xs">
          {p.stat.map((s) => <div key={s.k}><dd className="text-base font-bold text-green">{s.v}</dd><dt className="text-dim">{s.k}</dt></div>)}
        </dl>
      </div>
      <p className="mt-3 text-sm leading-relaxed text-fg/90">{p.blurb}</p>
      <ul className="mt-3 space-y-1.5 text-sm text-fg/80">
        {p.highlights.map((h) => <li key={h} className="flex gap-2"><span className="text-green">›</span><span>{h}</span></li>)}
      </ul>
      <div className="mt-4 flex flex-wrap gap-1.5">{p.stack.map((t) => <span key={t} className="chip">{t}</span>)}</div>
      <div className="mt-4 flex flex-wrap gap-2">
        <LinkBtn href={p.demo} icon={<ExternalLink size={14} />}>live demo</LinkBtn>
        <LinkBtn href={p.repo} icon={<Github size={14} />}>source</LinkBtn>
        <button className="btn" onClick={toggle} aria-expanded={open}>{open ? 'hide' : 'show'} how it works</button>
      </div>
      {open && <div className="mt-4 border-t border-line pt-4"><Flow title={p.flowTitle} steps={p.flow} /></div>}
    </Tilt>
  );
}

export default function App() {
  usePointerVars();
  const [open, setOpen] = useState<string | null>('rate-setter');
  return (
    <div>
      <DotField /><Spotlight /><CursorRing />
      <nav className="sticky top-0 z-10 border-b border-line bg-bg/90 backdrop-blur">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-2.5 text-sm sm:px-5">
          <a href="#top" className="font-bold text-green">~/{profile.handle}</a>
          <div className="flex gap-3 text-xs text-dim sm:gap-4 sm:text-sm">
            {['projects', 'skills', 'experience', 'contact'].map((s) => <a key={s} href={`#${s}`} className="hover:text-green">{s}</a>)}
          </div>
        </div>
      </nav>

      <header id="top" className="mx-auto max-w-5xl px-5 pb-6 pt-16 sm:pt-24">
        <p className="text-sm text-dim"><span className="text-green">$</span> whoami</p>
        <h1 className="mt-2 text-4xl font-bold sm:text-6xl"><ReactiveText text={profile.name} /></h1>
        <p className="cursor grad mt-3 text-lg sm:text-xl">{profile.role}</p>
        <p className="mt-5 max-w-2xl leading-relaxed text-fg/90">{profile.tagline}</p>
        <p className="mt-3 flex items-center gap-1.5 text-sm text-dim"><MapPin size={14} /> {profile.location}</p>
        <div className="mt-7 flex flex-wrap gap-2">
          <Magnetic><a className="btn !border-green !text-green" href="#projects"><ArrowDown size={14} /> view projects</a></Magnetic>
          <Magnetic><a className="btn" href={profile.resume} download><Download size={14} /> resume</a></Magnetic>
          <Magnetic><a className="btn" href={`mailto:${profile.email}`}><Mail size={14} /> email</a></Magnetic>
        </div>
      </header>

      <Section id="about" cmd="cat about.md"><p className="max-w-3xl leading-relaxed text-fg/90">{profile.about}</p></Section>

      <Section id="projects" cmd="ls projects/">
        <div className="space-y-5">
          {projects.map((p) => <Card key={p.id} p={p} open={open === p.id} toggle={() => setOpen(open === p.id ? null : p.id)} />)}
        </div>
      </Section>

      <Section id="skills" cmd="skills --list">
        <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
          {skills.map((g) => (
            <div key={g.group}>
              <div className="mb-1.5 text-xs uppercase tracking-widest text-amber">{g.group}</div>
              <div className="flex flex-wrap gap-1.5">{g.items.map((i) => <span key={i} className="chip !text-fg/90">{i}</span>)}</div>
            </div>
          ))}
        </div>
      </Section>

      <Section id="experience" cmd="git log --career">
        <ol className="space-y-5 border-l border-line pl-5">
          {timeline.map((t) => (
            <li key={t.title} className="relative">
              <span className="absolute -left-[26px] top-1.5 h-2 w-2 bg-green" aria-hidden />
              <div className="text-xs text-dim">{t.when}</div>
              <div className="font-bold">{t.title}</div>
              <p className="mt-0.5 text-sm text-fg/80">{t.body}</p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="contact" cmd="echo $CONTACT">
        <p className="mb-4 max-w-xl text-fg/90">Open to software and FinTech roles. The fastest way to reach me is email.</p>
        <div className="flex flex-wrap gap-2">
          <a className="btn !border-green !text-green" href={`mailto:${profile.email}`}><Mail size={14} /> {profile.email}</a>
          <LinkBtn href={profile.github} icon={<Github size={14} />}>github</LinkBtn>
          <LinkBtn href={profile.linkedin} icon={<Linkedin size={14} />}>linkedin</LinkBtn>
          <a className="btn" href={profile.resume} download><Download size={14} /> resume.docx</a>
        </div>
      </Section>

      <footer className="border-t border-line py-6 text-center text-xs text-dim">© {new Date().getFullYear()} {profile.name} · built with React, TypeScript & Tailwind</footer>
    </div>
  );
}
