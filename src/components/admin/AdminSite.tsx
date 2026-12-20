import { Plus, Trash2 } from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import { AdminField, AdminPanel, ImageField, LinesField, SmallButton, inputClass } from './AdminKit';

export function AdminSite() {
  const { content, updateSite, updateHome, updateContent } = useContent();
  const { site, home, categoryCopy } = content;

  const setStat = (index: number, key: 'value' | 'suffix' | 'label', value: string) => {
    updateSite({
      stats: site.stats.map((stat, i) => (i === index ? { ...stat, [key]: value } : stat)),
    });
  };

  const addStat = () => updateSite({ stats: [...site.stats, { value: '', suffix: '', label: 'New stat' }] });
  const removeStat = (index: number) => updateSite({ stats: site.stats.filter((_, i) => i !== index) });

  return (
    <div className="space-y-6">
      <AdminPanel
        title="Brand & contact details"
        description="Shown across the header, footer, contact page, enquiry emails and page titles. Changes apply immediately."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <AdminField label="Studio name">
            <input
              className={inputClass}
              value={site.name}
              onChange={(event) => updateSite({ name: event.target.value })}
              data-testid="site-name"
            />
          </AdminField>
          <AdminField label="Short name" hint="Used in compact labels and metadata.">
            <input
              className={inputClass}
              value={site.shortName}
              onChange={(event) => updateSite({ shortName: event.target.value })}
            />
          </AdminField>
          <AdminField label="Tagline" className="sm:col-span-2">
            <input
              className={inputClass}
              value={site.tagline}
              onChange={(event) => updateSite({ tagline: event.target.value })}
              data-testid="site-tagline"
            />
          </AdminField>
          <AdminField label="Site description" hint="Default meta description for search engines and social previews." className="sm:col-span-2">
            <textarea
              className="field resize-y"
              rows={3}
              value={site.description}
              onChange={(event) => updateSite({ description: event.target.value })}
            />
          </AdminField>
          <AdminField label="Email address">
            <input
              type="email"
              className={inputClass}
              value={site.email}
              onChange={(event) => updateSite({ email: event.target.value })}
              data-testid="site-email"
            />
          </AdminField>
          <AdminField label="Location">
            <input
              className={inputClass}
              value={site.location}
              onChange={(event) => updateSite({ location: event.target.value })}
            />
          </AdminField>
          <AdminField label="Workshop / address line" className="sm:col-span-2">
            <input
              className={inputClass}
              value={site.workshop}
              onChange={(event) => updateSite({ workshop: event.target.value })}
            />
          </AdminField>
          <AdminField label="Base URL" hint="Used in canonical and sharing metadata.">
            <input
              className={inputClass}
              value={site.baseUrl}
              onChange={(event) => updateSite({ baseUrl: event.target.value })}
            />
          </AdminField>
          <LinesField
            label="Workshop hours"
            value={site.hours}
            onChange={(hours) => updateSite({ hours })}
            rows={3}
          />
          <LinesField
            label="Consultation slots"
            hint="24-hour HH:MM, one per line. Saturdays use the first two slots."
            value={site.bookingSlots}
            onChange={(values) =>
              updateSite({ bookingSlots: values.filter((slot) => /^\d{2}:\d{2}$/.test(slot.trim())) })
            }
            rows={4}
          />
        </div>
      </AdminPanel>

      <AdminPanel
        title="Hero statistics"
        description="The three headline numbers shown in the home hero and on the Atelier page."
        actions={
          <SmallButton onClick={addStat} testId="add-stat">
            <Plus size={14} /> Add statistic
          </SmallButton>
        }
      >
        <div className="space-y-3">
          {site.stats.map((stat, index) => (
            <div key={index} className="grid gap-2 rounded-2xl border border-ink/10 bg-cream/70 p-3 sm:grid-cols-[1fr_1fr_2fr_auto]">
              <AdminField label="Value">
                <input className={inputClass} value={stat.value} onChange={(event) => setStat(index, 'value', event.target.value)} />
              </AdminField>
              <AdminField label="Suffix">
                <input className={inputClass} value={stat.suffix} onChange={(event) => setStat(index, 'suffix', event.target.value)} />
              </AdminField>
              <AdminField label="Label">
                <input className={inputClass} value={stat.label} onChange={(event) => setStat(index, 'label', event.target.value)} />
              </AdminField>
              <button
                type="button"
                onClick={() => removeStat(index)}
                className="mt-6 flex h-10 w-10 items-center justify-center self-start rounded-full border border-ink/12 text-ink/55 transition hover:border-red-900/30 hover:text-red-900"
                aria-label={`Remove statistic ${stat.label || index + 1}`}
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))}
        </div>
      </AdminPanel>

      <AdminPanel
        title="Homepage hero"
        description="Words and imagery visitors see first. The headline is split into a top line, a lead-in word and an italic accent phrase."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <AdminField label="Eyebrow line" className="sm:col-span-2">
            <input
              className={inputClass}
              value={home.heroEyebrow}
              onChange={(event) => updateHome({ heroEyebrow: event.target.value })}
              data-testid="home-hero-eyebrow"
            />
          </AdminField>
          <AdminField label="Headline · top line">
            <input
              className={inputClass}
              value={home.heroTitleTop}
              onChange={(event) => updateHome({ heroTitleTop: event.target.value })}
              data-testid="home-hero-top"
            />
          </AdminField>
          <div className="grid grid-cols-2 gap-3">
            <AdminField label="Headline · lead-in">
              <input className={inputClass} value={home.heroTitleLead} onChange={(event) => updateHome({ heroTitleLead: event.target.value })} />
            </AdminField>
            <AdminField label="Headline · accent">
              <input
                className={inputClass}
                value={home.heroTitleAccent}
                onChange={(event) => updateHome({ heroTitleAccent: event.target.value })}
                data-testid="home-hero-accent"
              />
            </AdminField>
          </div>
          <AdminField label="Hero paragraph" className="sm:col-span-2">
            <textarea
              className="field resize-y"
              rows={3}
              value={home.heroSubtitle}
              onChange={(event) => updateHome({ heroSubtitle: event.target.value })}
            />
          </AdminField>
          <div className="sm:col-span-2">
            <ImageField
              label="Hero image"
              hint="Recommended: a wide landscape photograph at least 1600 px across."
              value={home.heroImage}
              onChange={(heroImage) => updateHome({ heroImage })}
              alt={home.heroImageAlt}
              onAltChange={(heroImageAlt) => updateHome({ heroImageAlt })}
              testIdPrefix="hero-image"
            />
          </div>
          <LinesField
            label="Marquee phrases"
            hint="Scrolling strip beneath the hero — one short phrase per line."
            value={home.marqueeWords}
            onChange={(marqueeWords) => updateHome({ marqueeWords })}
            rows={5}
            testId="home-marquee"
          />
        </div>
      </AdminPanel>

      <AdminPanel
        title="Collection category headings"
        description="The title and introduction shown at the top of each filtered collection view."
      >
        <div className="space-y-3">
          {Object.entries(categoryCopy).map(([key, copy]) => (
            <div key={key} className="grid gap-3 rounded-2xl border border-ink/10 bg-cream/70 p-4 sm:grid-cols-[0.6fr_1fr]">
              <div>
                <p className="font-mono text-[0.62rem] tracking-[0.16em] text-clay uppercase">{key}</p>
                <AdminField label="Heading" className="mt-2">
                  <input
                    className={inputClass}
                    value={copy.title}
                    onChange={(event) =>
                      updateContent((current) => ({
                        ...current,
                        categoryCopy: {
                          ...current.categoryCopy,
                          [key]: { ...current.categoryCopy[key], title: event.target.value },
                        },
                      }))
                    }
                  />
                </AdminField>
              </div>
              <AdminField label="Introduction">
                <textarea
                  className="field h-full min-h-[5.2rem] resize-y"
                  rows={3}
                  value={copy.intro}
                  onChange={(event) =>
                    updateContent((current) => ({
                      ...current,
                      categoryCopy: {
                        ...current.categoryCopy,
                        [key]: { ...current.categoryCopy[key], intro: event.target.value },
                      },
                    }))
                  }
                />
              </AdminField>
            </div>
          ))}
        </div>
      </AdminPanel>

    </div>
  );
}
