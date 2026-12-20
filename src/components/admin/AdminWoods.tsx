import { Plus, Trash2 } from 'lucide-react';
import { useContent } from '../../context/ContentContext';
import { newWood, uniqueSlug } from '../../lib/content';
import { AdminField, AdminPanel, ImageField, SmallButton, inputClass } from './AdminKit';

export function AdminWoods() {
  const { content, updateContent } = useContent();
  const { woods } = content;

  const updateWood = (index: number, patch: Partial<(typeof woods)[number]>) => {
    updateContent((current) => ({
      ...current,
      woods: current.woods.map((w, i) => (i === index ? { ...w, ...patch } : w)),
    }));
  };

  const addWood = () => {
    updateContent((current) => ({
      ...current,
      woods: [...current.woods, newWood(current.woods.map((w) => w.id))],
    }));
  };

  const removeWood = (index: number) => {
    const wood = woods[index];
    if (!window.confirm(`Remove “${wood.name}” from the timber library?`)) return;
    updateContent((current) => ({
      ...current,
      woods: current.woods.filter((_, i) => i !== index),
    }));
  };

  const finaliseId = (index: number) => {
    const wood = woods[index];
    const existing = woods.filter((_, i) => i !== index).map((w) => w.id);
    const clean = uniqueSlug(wood.id || wood.name, existing);
    if (clean !== wood.id) updateWood(index, { id: clean });
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="font-display text-[2rem] leading-tight">Timber library</h2>
          <p className="mt-1 text-[0.88rem] text-ink/60">
            {woods.length} timbers · powers the wood library and the Design Studio pricing.
          </p>
        </div>
        <SmallButton tone="primary" onClick={addWood} testId="add-wood">
          <Plus size={15} /> Add timber
        </SmallButton>
      </div>

      {woods.map((wood, index) => (
        <AdminPanel
          key={index}
          title={wood.name || 'Untitled timber'}
          description={`URL key: /${wood.id || 'untitled'}`}
          actions={
            <SmallButton
              tone="danger"
              ariaLabel={`Remove ${wood.name || `timber ${index + 1}`}`}
              onClick={() => removeWood(index)}
              testId={`remove-wood-${index}`}
            >
              <Trash2 size={13} /> Remove
            </SmallButton>
          }
        >
          <div className="grid gap-4 sm:grid-cols-2">
            <AdminField label="ID" hint="Lowercase, hyphenated; used in Design Studio links." required>
              <input
                className={inputClass}
                value={wood.id}
                onChange={(event) => updateWood(index, { id: event.target.value })}
                onBlur={() => finaliseId(index)}
                data-testid={`wood-id-${index}`}
              />
            </AdminField>
            <AdminField label="Name" required>
              <input
                className={inputClass}
                value={wood.name}
                onChange={(event) => updateWood(index, { name: event.target.value })}
                data-testid={`wood-name-${index}`}
              />
            </AdminField>
            <AdminField label="Botanical name">
              <input
                className={inputClass}
                value={wood.botanical}
                onChange={(event) => updateWood(index, { botanical: event.target.value })}
              />
            </AdminField>
            <AdminField label="Origin">
              <input
                className={inputClass}
                value={wood.origin}
                onChange={(event) => updateWood(index, { origin: event.target.value })}
              />
            </AdminField>
            <AdminField label="Janka hardness">
              <input
                className={inputClass}
                value={wood.janka}
                onChange={(event) => updateWood(index, { janka: event.target.value })}
              />
            </AdminField>
            <AdminField label="Price multiplier" hint="1.00 = base price, 1.20 = +20%.">
              <input
                type="number"
                step={0.01}
                min={0}
                className={inputClass}
                value={wood.priceMultiplier}
                onChange={(event) =>
                  updateWood(index, { priceMultiplier: Math.max(0, Number(event.target.value) || 0) })
                }
              />
            </AdminField>
            <AdminField label="Tone swatches" hint="Light, mid and dark shading used in previews." className="sm:col-span-2">
              <div className="grid grid-cols-3 gap-3">
                {(['light', 'mid', 'dark'] as const).map((tone, toneIndex) => (
                  <div key={tone} className="flex items-center gap-2">
                    <input
                      type="color"
                      className="h-10 w-12 flex-none cursor-pointer rounded-lg border border-ink/12 bg-white p-1"
                      value={wood.tone[toneIndex]}
                      aria-label={`${wood.name || `Timber ${index + 1}`} ${tone} tone`}
                      onChange={(event) => {
                        const tone = [...wood.tone] as [string, string, string];
                        tone[toneIndex] = event.target.value;
                        updateWood(index, { tone });
                      }}
                    />
                    <input
                      className={inputClass}
                      value={wood.tone[toneIndex]}
                      aria-label={`${wood.name || `Timber ${index + 1}`} ${tone} hex`}
                      onChange={(event) => {
                        const tone = [...wood.tone] as [string, string, string];
                        tone[toneIndex] = event.target.value;
                        updateWood(index, { tone });
                      }}
                    />
                  </div>
                ))}
              </div>
            </AdminField>
            <AdminField label="Character" className="sm:col-span-2">
              <input
                className={inputClass}
                value={wood.character}
                onChange={(event) => updateWood(index, { character: event.target.value })}
              />
            </AdminField>
            <AdminField label="Description" className="sm:col-span-2">
              <textarea
                className="field resize-y"
                rows={3}
                value={wood.description}
                onChange={(event) => updateWood(index, { description: event.target.value })}
              />
            </AdminField>
            <AdminField label="Best for">
              <input
                className={inputClass}
                value={wood.bestFor}
                onChange={(event) => updateWood(index, { bestFor: event.target.value })}
              />
            </AdminField>
            <AdminField label="Standard finish">
              <input
                className={inputClass}
                value={wood.finish}
                onChange={(event) => updateWood(index, { finish: event.target.value })}
              />
            </AdminField>
            <label className="flex items-center gap-2 text-[0.86rem] font-medium text-ink/75 sm:col-span-2">
              <input
                type="checkbox"
                className="h-4 w-4 accent-[var(--color-clay)]"
                checked={wood.configurator}
                onChange={(event) => updateWood(index, { configurator: event.target.checked })}
              />
              Selectable in the Design Studio configurator
            </label>
          </div>
          <div className="mt-4 border-t border-ink/10 pt-4">
            <ImageField
              label="Timber image"
              hint="Optional. Shown in the wood library if set."
              value={wood.image ?? ''}
              onChange={(image) => updateWood(index, { image })}
              testIdPrefix={`wood-image-${index}`}
            />
          </div>
        </AdminPanel>
      ))}
    </div>
  );
}
