import { useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import type { Content } from '../../lib/content';
import { AdminField, AdminPanel, LinesField, SmallButton, inputClass } from './AdminKit';

type ExtrasTab = 'testimonials' | 'faqs' | 'values' | 'process' | 'team' | 'milestones' | 'logos';

const tabs: { id: ExtrasTab; label: string }[] = [
  { id: 'testimonials', label: 'Testimonials' },
  { id: 'faqs', label: 'FAQs' },
  { id: 'values', label: 'Values' },
  { id: 'process', label: 'Process steps' },
  { id: 'team', label: 'Team roles' },
  { id: 'milestones', label: 'Milestones' },
  { id: 'logos', label: 'Trust logos' },
];

const removeRowButton =
  'flex h-9 w-9 flex-none items-center justify-center rounded-full border border-ink/12 text-ink/55 transition hover:border-red-900/30 hover:text-red-900';

export function AdminExtras() {
  const { content, updateContent } = useContent();
  const [tab, setTab] = useState<ExtrasTab>('testimonials');
  const { testimonials, faqs, values, processSteps, teamRoles, milestones, trustLogos } = content;

  const setList = <K extends keyof Content>(key: K, value: Content[K]) => {
    updateContent((current) => ({ ...current, [key]: value }));
  };

  return (
    <div className="space-y-5">
      <div className="no-scrollbar flex gap-2 overflow-x-auto pb-1" role="tablist" aria-label="Extras sections">
        {tabs.map((item) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={tab === item.id}
            className="chip"
            onClick={() => setTab(item.id)}
          >
            {item.label}
          </button>
        ))}
      </div>

      {tab === 'testimonials' && (
        <AdminPanel
          title="Client testimonials"
          description="Shown in the carousel on the homepage and Atelier page."
          actions={
            <SmallButton
              onClick={() =>
                setList('testimonials', [
                  ...testimonials,
                  { quote: '', author: '', role: '', location: '', piece: '' },
                ])
              }
            >
              <Plus size={14} /> Add testimonial
            </SmallButton>
          }
        >
          <div className="space-y-4">
            {testimonials.map((item, index) => (
              <div key={index} className="rounded-2xl border border-ink/10 bg-cream/60 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <p className="font-mono text-[0.64rem] tracking-[0.14em] text-ink/50 uppercase">
                    Testimonial {index + 1}
                  </p>
                  <button
                    type="button"
                    className={removeRowButton}
                    aria-label={`Remove testimonial ${index + 1}`}
                    onClick={() => setList('testimonials', testimonials.filter((_, i) => i !== index))}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
                <AdminField label="Quote">
                  <textarea
                    className="field resize-y"
                    rows={3}
                    value={item.quote}
                    onChange={(event) =>
                      setList(
                        'testimonials',
                        testimonials.map((t, i) => (i === index ? { ...t, quote: event.target.value } : t)),
                      )
                    }
                  />
                </AdminField>
                <div className="mt-3 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  {(['author', 'role', 'location', 'piece'] as const).map((field) => (
                    <AdminField
                      key={field}
                      label={field === 'piece' ? 'Piece / project' : field.charAt(0).toUpperCase() + field.slice(1)}
                    >
                      <input
                        className={inputClass}
                        value={item[field]}
                        onChange={(event) =>
                          setList(
                            'testimonials',
                            testimonials.map((t, i) => (i === index ? { ...t, [field]: event.target.value } : t)),
                          )
                        }
                      />
                    </AdminField>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </AdminPanel>
      )}

      {tab === 'faqs' && (
        <AdminPanel
          title="Frequently asked questions"
          description="Used on the Atelier page and in the contact page’s quick answers."
          actions={
            <SmallButton onClick={() => setList('faqs', [...faqs, { question: '', answer: '' }])}>
              <Plus size={14} /> Add question
            </SmallButton>
          }
        >
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="rounded-2xl border border-ink/10 bg-cream/60 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <p className="font-mono text-[0.64rem] tracking-[0.14em] text-ink/50 uppercase">Question {index + 1}</p>
                  <button
                    type="button"
                    className={removeRowButton}
                    aria-label={`Remove question ${index + 1}`}
                    onClick={() => setList('faqs', faqs.filter((_, i) => i !== index))}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
                <AdminField label="Question">
                  <input
                    className={inputClass}
                    value={faq.question}
                    onChange={(event) =>
                      setList(
                        'faqs',
                        faqs.map((f, i) => (i === index ? { ...f, question: event.target.value } : f)),
                      )
                    }
                  />
                </AdminField>
                <AdminField label="Answer" className="mt-3">
                  <textarea
                    className="field resize-y"
                    rows={3}
                    value={faq.answer}
                    onChange={(event) =>
                      setList(
                        'faqs',
                        faqs.map((f, i) => (i === index ? { ...f, answer: event.target.value } : f)),
                      )
                    }
                  />
                </AdminField>
              </div>
            ))}
          </div>
        </AdminPanel>
      )}

      {tab === 'values' && (
        <AdminPanel
          title="Studio values"
          description="Shown on the homepage manifesto and the Atelier page."
          actions={
            <SmallButton onClick={() => setList('values', [...values, { title: '', body: '' }])}>
              <Plus size={14} /> Add value
            </SmallButton>
          }
        >
          <div className="space-y-4">
            {values.map((value, index) => (
              <div key={index} className="rounded-2xl border border-ink/10 bg-cream/60 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <p className="font-mono text-[0.64rem] tracking-[0.14em] text-ink/50 uppercase">Value {index + 1}</p>
                  <button
                    type="button"
                    className={removeRowButton}
                    aria-label={`Remove value ${index + 1}`}
                    onClick={() => setList('values', values.filter((_, i) => i !== index))}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
                <AdminField label="Title">
                  <input
                    className={inputClass}
                    value={value.title}
                    onChange={(event) =>
                      setList(
                        'values',
                        values.map((v, i) => (i === index ? { ...v, title: event.target.value } : v)),
                      )
                    }
                  />
                </AdminField>
                <AdminField label="Body" className="mt-3">
                  <textarea
                    className="field resize-y"
                    rows={2}
                    value={value.body}
                    onChange={(event) =>
                      setList(
                        'values',
                        values.map((v, i) => (i === index ? { ...v, body: event.target.value } : v)),
                      )
                    }
                  />
                </AdminField>
              </div>
            ))}
          </div>
        </AdminPanel>
      )}

      {tab === 'process' && (
        <AdminPanel
          title="Process steps"
          description="The five-stage journey on the homepage."
          actions={
            <SmallButton
              onClick={() =>
                setList('processSteps', [
                  ...processSteps,
                  {
                    number: String(processSteps.length + 1).padStart(2, '0'),
                    title: '',
                    body: '',
                    duration: '',
                  },
                ])
              }
            >
              <Plus size={14} /> Add step
            </SmallButton>
          }
        >
          <div className="space-y-4">
            {processSteps.map((step, index) => (
              <div key={index} className="rounded-2xl border border-ink/10 bg-cream/60 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <p className="font-mono text-[0.64rem] tracking-[0.14em] text-ink/50 uppercase">Step {index + 1}</p>
                  <button
                    type="button"
                    className={removeRowButton}
                    aria-label={`Remove step ${index + 1}`}
                    onClick={() => setList('processSteps', processSteps.filter((_, i) => i !== index))}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
                <div className="grid gap-3 sm:grid-cols-[0.4fr_0.6fr_1.6fr]">
                  <AdminField label="Number">
                    <input
                      className={inputClass}
                      value={step.number}
                      onChange={(event) =>
                        setList(
                          'processSteps',
                          processSteps.map((s, i) => (i === index ? { ...s, number: event.target.value } : s)),
                        )
                      }
                    />
                  </AdminField>
                  <AdminField label="Duration">
                    <input
                      className={inputClass}
                      value={step.duration}
                      onChange={(event) =>
                        setList(
                          'processSteps',
                          processSteps.map((s, i) => (i === index ? { ...s, duration: event.target.value } : s)),
                        )
                      }
                    />
                  </AdminField>
                  <AdminField label="Title">
                    <input
                      className={inputClass}
                      value={step.title}
                      onChange={(event) =>
                        setList(
                          'processSteps',
                          processSteps.map((s, i) => (i === index ? { ...s, title: event.target.value } : s)),
                        )
                      }
                    />
                  </AdminField>
                </div>
                <AdminField label="Body" className="mt-3">
                  <textarea
                    className="field resize-y"
                    rows={2}
                    value={step.body}
                    onChange={(event) =>
                      setList(
                        'processSteps',
                        processSteps.map((s, i) => (i === index ? { ...s, body: event.target.value } : s)),
                      )
                    }
                  />
                </AdminField>
              </div>
            ))}
          </div>
        </AdminPanel>
      )}

      {tab === 'team' && (
        <AdminPanel
          title="Team roles"
          description="The workshop team breakdown on the Atelier page."
          actions={
            <SmallButton onClick={() => setList('teamRoles', [...teamRoles, { title: '', count: '', body: '' }])}>
              <Plus size={14} /> Add role
            </SmallButton>
          }
        >
          <div className="space-y-4">
            {teamRoles.map((role, index) => (
              <div key={index} className="rounded-2xl border border-ink/10 bg-cream/60 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <p className="font-mono text-[0.64rem] tracking-[0.14em] text-ink/50 uppercase">Role {index + 1}</p>
                  <button
                    type="button"
                    className={removeRowButton}
                    aria-label={`Remove role ${index + 1}`}
                    onClick={() => setList('teamRoles', teamRoles.filter((_, i) => i !== index))}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <AdminField label="Title">
                    <input
                      className={inputClass}
                      value={role.title}
                      onChange={(event) =>
                        setList(
                          'teamRoles',
                          teamRoles.map((r, i) => (i === index ? { ...r, title: event.target.value } : r)),
                        )
                      }
                    />
                  </AdminField>
                  <AdminField label="Count">
                    <input
                      className={inputClass}
                      value={role.count}
                      onChange={(event) =>
                        setList(
                          'teamRoles',
                          teamRoles.map((r, i) => (i === index ? { ...r, count: event.target.value } : r)),
                        )
                      }
                    />
                  </AdminField>
                </div>
                <AdminField label="Body" className="mt-3">
                  <textarea
                    className="field resize-y"
                    rows={2}
                    value={role.body}
                    onChange={(event) =>
                      setList(
                        'teamRoles',
                        teamRoles.map((r, i) => (i === index ? { ...r, body: event.target.value } : r)),
                      )
                    }
                  />
                </AdminField>
              </div>
            ))}
          </div>
        </AdminPanel>
      )}

      {tab === 'milestones' && (
        <AdminPanel
          title="Milestones"
          description="Studio timeline on the Atelier page."
          actions={
            <SmallButton onClick={() => setList('milestones', [...milestones, { year: '', title: '', body: '' }])}>
              <Plus size={14} /> Add milestone
            </SmallButton>
          }
        >
          <div className="space-y-4">
            {milestones.map((milestone, index) => (
              <div key={index} className="rounded-2xl border border-ink/10 bg-cream/60 p-4">
                <div className="mb-3 flex items-center justify-between">
                  <p className="font-mono text-[0.64rem] tracking-[0.14em] text-ink/50 uppercase">Milestone {index + 1}</p>
                  <button
                    type="button"
                    className={removeRowButton}
                    aria-label={`Remove milestone ${index + 1}`}
                    onClick={() => setList('milestones', milestones.filter((_, i) => i !== index))}
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
                <div className="grid gap-3 sm:grid-cols-[0.4fr_1.6fr]">
                  <AdminField label="Year">
                    <input
                      className={inputClass}
                      value={milestone.year}
                      onChange={(event) =>
                        setList(
                          'milestones',
                          milestones.map((m, i) => (i === index ? { ...m, year: event.target.value } : m)),
                        )
                      }
                    />
                  </AdminField>
                  <AdminField label="Title">
                    <input
                      className={inputClass}
                      value={milestone.title}
                      onChange={(event) =>
                        setList(
                          'milestones',
                          milestones.map((m, i) => (i === index ? { ...m, title: event.target.value } : m)),
                        )
                      }
                    />
                  </AdminField>
                </div>
                <AdminField label="Body" className="mt-3">
                  <textarea
                    className="field resize-y"
                    rows={2}
                    value={milestone.body}
                    onChange={(event) =>
                      setList(
                        'milestones',
                        milestones.map((m, i) => (i === index ? { ...m, body: event.target.value } : m)),
                      )
                    }
                  />
                </AdminField>
              </div>
            ))}
          </div>
        </AdminPanel>
      )}

      {tab === 'logos' && (
        <AdminPanel title="Trust logos" description="Client and partner names shown on the Atelier page.">
          <LinesField
            label="Names"
            hint="One name per line."
            value={trustLogos}
            onChange={(next) => setList('trustLogos', next)}
            rows={6}
          />
        </AdminPanel>
      )}
    </div>
  );
}
