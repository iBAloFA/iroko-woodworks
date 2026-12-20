import { useState } from 'react';
import { ArrowLeft, ExternalLink, Plus, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useContent } from '../../context/ContentContext';
import { projectCategories, type Project, type ProjectCategory } from '../../data/projects';
import { newProject, uniqueSlug } from '../../lib/content';
import { asset } from '../../lib/utils';
import { AdminField, AdminPanel, ImageField, LinesField, SmallButton, inputClass } from './AdminKit';

const categories = projectCategories.filter((c): c is ProjectCategory => c !== 'All');

export function AdminProjects() {
  const { content, updateContent } = useContent();
  const { projects, products } = content;
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const selected = projects.find((project) => project.slug === selectedSlug) ?? null;

  const addProject = () => {
    const project = newProject(projects.map((p) => p.slug));
    updateContent((current) => ({ ...current, projects: [...current.projects, project] }));
    setSelectedSlug(project.slug);
  };

  if (!selected) {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-[2rem] leading-tight">Spaces & case studies</h2>
            <p className="mt-1 text-[0.88rem] text-ink/60">
              {projects.length} completed projects · update stories, galleries and facts.
            </p>
          </div>
          <SmallButton tone="primary" onClick={addProject} testId="add-project">
            <Plus size={15} /> Add a space
          </SmallButton>
        </div>

        <div className="grid gap-3">
          {projects.map((project) => (
            <button
              key={project.slug}
              type="button"
              onClick={() => setSelectedSlug(project.slug)}
              className="flex items-center gap-4 rounded-2xl border border-ink/10 bg-[#fbf8f2] p-3 text-left transition hover:border-clay/40 hover:bg-white"
              data-testid={`project-row-${project.slug}`}
            >
              <img src={asset(project.image)} alt="" className="h-16 w-24 flex-none rounded-xl object-cover" />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-display text-[1.2rem] leading-tight text-ink">{project.title}</span>
                <span className="mt-1 block truncate text-[0.8rem] text-ink/55">
                  {project.location} · {project.category} · {project.year}
                  {project.featured ? ' · featured' : ''}
                </span>
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const project = selected;

  const update = (patch: Partial<Project>) => {
    updateContent((current) => ({
      ...current,
      projects: current.projects.map((p) => (p.slug === selectedSlug ? { ...p, ...patch } : p)),
    }));
    if (patch.slug !== undefined) setSelectedSlug(patch.slug);
  };

  const finaliseSlug = () => {
    const clean = uniqueSlug(
      project.slug || project.title,
      projects.filter((p) => p.slug !== project.slug).map((p) => p.slug),
    );
    if (clean !== project.slug) update({ slug: clean });
  };

  const setQuote = (text: string, author: string) => {
    updateContent((current) => ({
      ...current,
      projects: current.projects.map((p) => {
        if (p.slug !== selectedSlug) return p;
        const next = { ...p };
        if (text.trim()) next.quote = { text, author };
        else delete next.quote;
        return next;
      }),
    }));
  };

  const removeProject = () => {
    if (!window.confirm(`Delete “${project.title}”? It will be removed from the site.`)) return;
    updateContent((current) => ({
      ...current,
      projects: current.projects.filter((p) => p.slug !== project.slug),
    }));
    setSelectedSlug(null);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => setSelectedSlug(null)}
          className="inline-flex items-center gap-2 text-[0.84rem] font-semibold text-clay hover:text-clay-dark"
          data-testid="back-to-projects"
        >
          <ArrowLeft size={15} /> All spaces
        </button>
        <div className="flex flex-wrap items-center gap-2">
          <Link to={`/spaces/${project.slug}`} className="btn btn-outline btn-sm" target="_blank" rel="noreferrer">
            View on site <ExternalLink size={14} />
          </Link>
          <SmallButton tone="danger" onClick={removeProject}>
            <Trash2 size={14} /> Delete space
          </SmallButton>
        </div>
      </div>

      <AdminPanel title={project.title || 'Untitled space'}>
        <div className="grid gap-4 sm:grid-cols-2">
          <AdminField label="Title" required>
            <input
              className={inputClass}
              value={project.title}
              onChange={(event) => update({ title: event.target.value })}
              data-testid="project-title"
            />
          </AdminField>
          <AdminField label="URL slug">
            <input
              className={inputClass}
              value={project.slug}
              onChange={(event) => update({ slug: event.target.value })}
              onBlur={finaliseSlug}
            />
          </AdminField>
          <AdminField label="Subtitle" className="sm:col-span-2">
            <input className={inputClass} value={project.subtitle} onChange={(event) => update({ subtitle: event.target.value })} />
          </AdminField>
          <AdminField label="Category">
            <select
              className={inputClass}
              value={project.category}
              onChange={(event) => update({ category: event.target.value as ProjectCategory })}
            >
              {categories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </AdminField>
          <AdminField label="Location">
            <input className={inputClass} value={project.location} onChange={(event) => update({ location: event.target.value })} />
          </AdminField>
          <AdminField label="Year">
            <input className={inputClass} value={project.year} onChange={(event) => update({ year: event.target.value })} />
          </AdminField>
          <AdminField label="Duration">
            <input className={inputClass} value={project.duration} onChange={(event) => update({ duration: event.target.value })} />
          </AdminField>
          <AdminField label="Scope" className="sm:col-span-2">
            <input className={inputClass} value={project.scope} onChange={(event) => update({ scope: event.target.value })} />
          </AdminField>
          <AdminField label="Summary" className="sm:col-span-2">
            <textarea className="field resize-y" rows={3} value={project.summary} onChange={(event) => update({ summary: event.target.value })} />
          </AdminField>
          <label className="flex items-center gap-2 text-[0.86rem] font-medium text-ink/75">
            <input
              type="checkbox"
              className="h-4 w-4 accent-[var(--color-clay)]"
              checked={Boolean(project.featured)}
              onChange={(event) => update({ featured: event.target.checked })}
              data-testid="project-featured"
            />
            Feature on the homepage
          </label>
        </div>
      </AdminPanel>

      <AdminPanel title="Imagery">
        <div className="space-y-5">
          <ImageField
            label="Cover image"
            value={project.image}
            onChange={(image) => update({ image })}
            alt={project.imageAlt}
            onAltChange={(imageAlt) => update({ imageAlt })}
            testIdPrefix="project-image"
          />
          <div className="space-y-4 border-t border-ink/10 pt-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-[1.2rem]">Gallery</h3>
              <SmallButton
                onClick={() =>
                  update({
                    gallery: [...project.gallery, { src: project.image, alt: project.imageAlt, caption: '' }],
                  })
                }
              >
                <Plus size={14} /> Add gallery image
              </SmallButton>
            </div>
            {project.gallery.map((item, index) => (
              <div key={index} className="rounded-2xl border border-ink/10 bg-cream/60 p-4">
                <div className="mb-2 flex items-center justify-between">
                  <p className="font-mono text-[0.66rem] tracking-[0.14em] text-ink/50 uppercase">
                    Gallery image {index + 1}
                  </p>
                  <SmallButton
                    tone="danger"
                    ariaLabel={`Remove gallery image ${index + 1}`}
                    onClick={() => update({ gallery: project.gallery.filter((_, i) => i !== index) })}
                  >
                    <Trash2 size={13} /> Remove
                  </SmallButton>
                </div>
                <ImageField
                  label="Image"
                  value={item.src}
                  onChange={(src) =>
                    update({ gallery: project.gallery.map((g, i) => (i === index ? { ...g, src } : g)) })
                  }
                  alt={item.alt}
                  onAltChange={(alt) =>
                    update({ gallery: project.gallery.map((g, i) => (i === index ? { ...g, alt } : g)) })
                  }
                  testIdPrefix={`project-gallery-${index}`}
                />
                <AdminField label="Caption" className="mt-3">
                  <input
                    className={inputClass}
                    value={item.caption}
                    onChange={(event) =>
                      update({
                        gallery: project.gallery.map((g, i) =>
                          i === index ? { ...g, caption: event.target.value } : g,
                        ),
                      })
                    }
                  />
                </AdminField>
              </div>
            ))}
          </div>
        </div>
      </AdminPanel>

      <AdminPanel title="Facts & metrics">
        <div className="grid gap-6 lg:grid-cols-2">
          <div className="space-y-2">
            <p className="field-label">Facts</p>
            {project.facts.map((fact, index) => (
              <div key={index} className="grid gap-2 sm:grid-cols-[1fr_1.6fr_auto]">
                <input
                  className={inputClass}
                  value={fact.label}
                  aria-label={`Fact ${index + 1} label`}
                  onChange={(event) =>
                    update({ facts: project.facts.map((f, i) => (i === index ? { ...f, label: event.target.value } : f)) })
                  }
                />
                <input
                  className={inputClass}
                  value={fact.value}
                  aria-label={`Fact ${index + 1} value`}
                  onChange={(event) =>
                    update({ facts: project.facts.map((f, i) => (i === index ? { ...f, value: event.target.value } : f)) })
                  }
                />
                <button
                  type="button"
                  onClick={() => update({ facts: project.facts.filter((_, i) => i !== index) })}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/12 text-ink/55 hover:text-red-900"
                  aria-label={`Remove fact ${index + 1}`}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
            <SmallButton onClick={() => update({ facts: [...project.facts, { label: 'Fact', value: '' }] })}>
              <Plus size={14} /> Add fact
            </SmallButton>
          </div>
          <div className="space-y-2">
            <p className="field-label">Metrics</p>
            {project.metrics.map((metric, index) => (
              <div key={index} className="grid gap-2 sm:grid-cols-[0.8fr_1.6fr_auto]">
                <input
                  className={inputClass}
                  value={metric.value}
                  aria-label={`Metric ${index + 1} value`}
                  onChange={(event) =>
                    update({
                      metrics: project.metrics.map((m, i) => (i === index ? { ...m, value: event.target.value } : m)),
                    })
                  }
                />
                <input
                  className={inputClass}
                  value={metric.label}
                  aria-label={`Metric ${index + 1} label`}
                  onChange={(event) =>
                    update({
                      metrics: project.metrics.map((m, i) => (i === index ? { ...m, label: event.target.value } : m)),
                    })
                  }
                />
                <button
                  type="button"
                  onClick={() => update({ metrics: project.metrics.filter((_, i) => i !== index) })}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/12 text-ink/55 hover:text-red-900"
                  aria-label={`Remove metric ${index + 1}`}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
            <SmallButton onClick={() => update({ metrics: [...project.metrics, { value: '', label: '' }] })}>
              <Plus size={14} /> Add metric
            </SmallButton>
          </div>
        </div>
      </AdminPanel>

      <AdminPanel title="Story chapters" description="Each chapter has a small label, a title and one or more paragraphs.">
        <div className="space-y-4">
          {project.story.map((chapter, index) => (
            <div key={index} className="rounded-2xl border border-ink/10 bg-cream/60 p-4">
              <div className="mb-3 flex items-center justify-between">
                <p className="font-mono text-[0.66rem] tracking-[0.14em] text-ink/50 uppercase">Chapter {index + 1}</p>
                <SmallButton
                  tone="danger"
                  ariaLabel={`Remove chapter ${index + 1}`}
                  onClick={() => update({ story: project.story.filter((_, i) => i !== index) })}
                >
                  <Trash2 size={13} /> Remove
                </SmallButton>
              </div>
              <div className="grid gap-3 sm:grid-cols-[0.7fr_1.3fr]">
                <AdminField label="Label">
                  <input
                    className={inputClass}
                    value={chapter.label}
                    onChange={(event) =>
                      update({
                        story: project.story.map((s, i) => (i === index ? { ...s, label: event.target.value } : s)),
                      })
                    }
                  />
                </AdminField>
                <AdminField label="Chapter title">
                  <input
                    className={inputClass}
                    value={chapter.title}
                    onChange={(event) =>
                      update({
                        story: project.story.map((s, i) => (i === index ? { ...s, title: event.target.value } : s)),
                      })
                    }
                  />
                </AdminField>
              </div>
              <LinesField
                label="Paragraphs"
                hint="One paragraph per line."
                value={chapter.paragraphs}
                onChange={(paragraphs) =>
                  update({ story: project.story.map((s, i) => (i === index ? { ...s, paragraphs } : s)) })
                }
                rows={4}
              />
            </div>
          ))}
          <SmallButton
            onClick={() =>
              update({
                story: [...project.story, { label: `0${project.story.length + 1} · Chapter`, title: 'New chapter', paragraphs: [''] }],
              })
            }
          >
            <Plus size={14} /> Add chapter
          </SmallButton>
        </div>
      </AdminPanel>

      <AdminPanel title="Client quote">
        <div className="grid gap-4 sm:grid-cols-[1.5fr_1fr]">
          <AdminField label="Quote text" hint="Leave blank to hide the quote.">
            <textarea
              className="field resize-y"
              rows={3}
              value={project.quote?.text ?? ''}
              onChange={(event) => setQuote(event.target.value, project.quote?.author ?? '')}
            />
          </AdminField>
          <AdminField label="Attribution">
            <input
              className={inputClass}
              value={project.quote?.author ?? ''}
              onChange={(event) => setQuote(project.quote?.text ?? '', event.target.value)}
            />
          </AdminField>
        </div>
      </AdminPanel>

      <AdminPanel title="Featured pieces" description="Collection pieces linked from this space.">
        <div className="grid gap-2 sm:grid-cols-2">
          {products.map((product) => {
            const checked = project.featuredProducts.includes(product.slug);
            return (
              <label key={product.slug} className="flex items-center gap-3 rounded-xl border border-ink/10 bg-cream/60 px-3 py-2.5 text-[0.84rem] text-ink/80">
                <input
                  type="checkbox"
                  className="h-4 w-4 accent-[var(--color-clay)]"
                  checked={checked}
                  onChange={(event) =>
                    update({
                      featuredProducts: event.target.checked
                        ? [...project.featuredProducts, product.slug]
                        : project.featuredProducts.filter((slug) => slug !== product.slug),
                    })
                  }
                />
                {product.name}
              </label>
            );
          })}
        </div>
      </AdminPanel>
    </div>
  );
}
