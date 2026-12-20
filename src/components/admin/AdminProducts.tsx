import { useState } from 'react';
import { ArrowLeft, ExternalLink, Plus, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useContent } from '../../context/ContentContext';
import { categoryOrder, type Product, type ProductCategory } from '../../data/products';
import { newProduct, uniqueSlug } from '../../lib/content';
import { asset, formatNaira } from '../../lib/utils';
import {
  AdminField,
  AdminPanel,
  ImageField,
  LinesField,
  SmallButton,
  inputClass,
} from './AdminKit';

export function AdminProducts() {
  const { content, updateContent } = useContent();
  const { products } = content;
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);
  const selected = products.find((product) => product.slug === selectedSlug) ?? null;

  const addProduct = () => {
    const product = newProduct(products.map((p) => p.slug));
    updateContent((current) => ({ ...current, products: [...current.products, product] }));
    setSelectedSlug(product.slug);
  };

  if (!selected) {
    return (
      <div className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="font-display text-[2rem] leading-tight">Collection pieces</h2>
            <p className="mt-1 text-[0.88rem] text-ink/60">
              {products.length} pieces · add, edit, re-price or retire anything in the collection.
            </p>
          </div>
          <SmallButton tone="primary" onClick={addProduct} testId="add-product">
            <Plus size={15} /> Add a piece
          </SmallButton>
        </div>

        <div className="grid gap-3">
          {products.map((product) => (
            <button
              key={product.slug}
              type="button"
              onClick={() => setSelectedSlug(product.slug)}
              className="flex items-center gap-4 rounded-2xl border border-ink/10 bg-[#fbf8f2] p-3 text-left transition hover:border-clay/40 hover:bg-white"
              data-testid={`product-row-${product.slug}`}
            >
              <img
                src={asset(product.image)}
                alt=""
                className="h-16 w-16 flex-none rounded-xl object-cover sm:h-20 sm:w-20"
              />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-display text-[1.2rem] leading-tight text-ink">{product.name}</span>
                <span className="mt-1 block truncate text-[0.8rem] text-ink/55">
                  {product.category} · {formatNaira(product.price)}
                  {product.featured ? ' · featured on home' : ''}
                  {product.badge ? ` · “${product.badge}”` : ''}
                </span>
              </span>
              <span className="hidden flex-none font-mono text-[0.66rem] tracking-[0.08em] text-ink/40 sm:block">
                /{product.slug}
              </span>
            </button>
          ))}
        </div>
      </div>
    );
  }

  const product = selected;

  const update = (patch: Partial<Product>) => {
    updateContent((current) => ({
      ...current,
      products: current.products.map((p) => (p.slug === selectedSlug ? { ...p, ...patch } : p)),
    }));
    if (patch.slug !== undefined) setSelectedSlug(patch.slug);
  };

  const finaliseSlug = () => {
    const clean = uniqueSlug(
      product.slug || product.name,
      products.filter((p) => p.slug !== product.slug).map((p) => p.slug),
    );
    if (clean !== product.slug) update({ slug: clean });
  };

  const removeProduct = () => {
    if (!window.confirm(`Delete “${product.name}”? It will be removed from the site.`)) return;
    updateContent((current) => ({
      ...current,
      products: current.products.filter((p) => p.slug !== product.slug),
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
          data-testid="back-to-products"
        >
          <ArrowLeft size={15} /> All pieces
        </button>
        <div className="flex flex-wrap items-center gap-2">
          <Link to={`/collection/${product.slug}`} className="btn btn-outline btn-sm" target="_blank" rel="noreferrer">
            View on site <ExternalLink size={14} />
          </Link>
          <SmallButton tone="danger" onClick={removeProduct} testId="delete-product">
            <Trash2 size={14} /> Delete piece
          </SmallButton>
        </div>
      </div>

      <AdminPanel title={product.name || 'Untitled piece'} description="Gallery, finishes, specification and pricing for this made-to-order piece.">
        <div className="grid gap-4 sm:grid-cols-2">
          <AdminField label="Name" required>
            <input
              className={inputClass}
              value={product.name}
              onChange={(event) => update({ name: event.target.value })}
              data-testid="product-name"
            />
          </AdminField>
          <AdminField label="URL slug" hint="Lowercase words joined by hyphens; must be unique.">
            <input
              className={inputClass}
              value={product.slug}
              onChange={(event) => update({ slug: event.target.value })}
              onBlur={finaliseSlug}
              data-testid="product-slug"
            />
          </AdminField>
          <AdminField label="Category">
            <select
              className={inputClass}
              value={product.category}
              onChange={(event) => update({ category: event.target.value as ProductCategory })}
            >
              {categoryOrder.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </AdminField>
          <AdminField label="Price (₦)" hint="Base price before finish multipliers.">
            <input
              type="number"
              min={0}
              step={5000}
              className={inputClass}
              value={product.price}
              onChange={(event) => update({ price: Math.max(0, Number(event.target.value) || 0) })}
              data-testid="product-price"
            />
          </AdminField>
          <AdminField label="Badge" hint="Optional pill such as “Best seller” or “New”.">
            <input className={inputClass} value={product.badge ?? ''} onChange={(event) => update({ badge: event.target.value })} />
          </AdminField>
          <AdminField label="Lead time">
            <input className={inputClass} value={product.leadTime} onChange={(event) => update({ leadTime: event.target.value })} />
          </AdminField>
          <AdminField label="Tagline" className="sm:col-span-2">
            <input className={inputClass} value={product.tagline} onChange={(event) => update({ tagline: event.target.value })} />
          </AdminField>
          <AdminField label="Card blurb" hint="One sentence shown on collection cards." className="sm:col-span-2">
            <textarea className="field resize-y" rows={2} value={product.blurb} onChange={(event) => update({ blurb: event.target.value })} />
          </AdminField>
          <AdminField label="Full description" className="sm:col-span-2">
            <textarea
              className="field resize-y"
              rows={5}
              value={product.description}
              onChange={(event) => update({ description: event.target.value })}
            />
          </AdminField>
          <AdminField label="Room / space" hint="Shown in the specification list.">
            <input className={inputClass} value={product.space} onChange={(event) => update({ space: event.target.value })} />
          </AdminField>
          <div className="flex flex-wrap items-end gap-5 pt-2">
            <label className="flex items-center gap-2 text-[0.86rem] font-medium text-ink/75">
              <input
                type="checkbox"
                className="h-4 w-4 accent-[var(--color-clay)]"
                checked={Boolean(product.featured)}
                onChange={(event) => update({ featured: event.target.checked })}
                data-testid="product-featured"
              />
              Feature on the homepage
            </label>
            <label className="flex items-center gap-2 text-[0.86rem] font-medium text-ink/75">
              <input
                type="checkbox"
                className="h-4 w-4 accent-[var(--color-clay)]"
                checked={Boolean(product.priceFrom)}
                onChange={(event) => update({ priceFrom: event.target.checked })}
              />
              Show price as “from”
            </label>
          </div>
          <AdminField label="Maker’s note" className="sm:col-span-2">
            <textarea
              className="field resize-y"
              rows={3}
              value={product.makerNote}
              onChange={(event) => update({ makerNote: event.target.value })}
            />
          </AdminField>
        </div>
      </AdminPanel>

      <AdminPanel title="Imagery">
        <div className="space-y-5">
          <ImageField
            label="Main image"
            value={product.image}
            onChange={(image) => update({ image })}
            testIdPrefix="product-image"
          />
          <div className="space-y-4 border-t border-ink/10 pt-4">
            <div className="flex items-center justify-between gap-3">
              <h3 className="font-display text-[1.2rem]">Gallery</h3>
              <SmallButton
                onClick={() =>
                  update({
                    gallery: [...product.gallery, { src: product.image, alt: product.name }],
                  })
                }
                testId="add-gallery-image"
              >
                <Plus size={14} /> Add gallery image
              </SmallButton>
            </div>
            {product.gallery.map((item, index) => (
              <div key={index} className="rounded-2xl border border-ink/10 bg-cream/60 p-4">
                <div className="mb-2 flex items-center justify-between">
                  <p className="font-mono text-[0.66rem] tracking-[0.14em] text-ink/50 uppercase">
                    Gallery image {index + 1}
                  </p>
                  <SmallButton
                    tone="danger"
                    ariaLabel={`Remove gallery image ${index + 1}`}
                    onClick={() => update({ gallery: product.gallery.filter((_, i) => i !== index) })}
                    testId={`remove-gallery-${index}`}
                  >
                    <Trash2 size={13} /> Remove
                  </SmallButton>
                </div>
                <ImageField
                  label="Image"
                  value={item.src}
                  onChange={(src) =>
                    update({ gallery: product.gallery.map((g, i) => (i === index ? { ...g, src } : g)) })
                  }
                  alt={item.alt}
                  onAltChange={(alt) =>
                    update({ gallery: product.gallery.map((g, i) => (i === index ? { ...g, alt } : g)) })
                  }
                  testIdPrefix={`product-gallery-${index}`}
                />
              </div>
            ))}
          </div>
        </div>
      </AdminPanel>

      <AdminPanel title="Finishes" description="Each finish adds a percentage to the base price.">
        <div className="space-y-3">
          {product.finishes.map((finish, index) => (
            <div key={index} className="grid gap-2 rounded-2xl border border-ink/10 bg-cream/60 p-3 sm:grid-cols-[1fr_1.4fr_0.6fr_auto]">
              <AdminField label="Finish name">
                <input
                  className={inputClass}
                  value={finish.name}
                  onChange={(event) =>
                    update({
                      finishes: product.finishes.map((f, i) => (i === index ? { ...f, name: event.target.value } : f)),
                    })
                  }
                />
              </AdminField>
              <AdminField label="Note">
                <input
                  className={inputClass}
                  value={finish.note}
                  onChange={(event) =>
                    update({
                      finishes: product.finishes.map((f, i) => (i === index ? { ...f, note: event.target.value } : f)),
                    })
                  }
                />
              </AdminField>
              <AdminField label="Multiplier" hint="0.08 = +8%">
                <input
                  type="number"
                  step={0.01}
                  className={inputClass}
                  value={finish.multiplier}
                  onChange={(event) =>
                    update({
                      finishes: product.finishes.map((f, i) =>
                        i === index ? { ...f, multiplier: Number(event.target.value) || 0 } : f,
                      ),
                    })
                  }
                />
              </AdminField>
              <button
                type="button"
                disabled={product.finishes.length <= 1}
                onClick={() => update({ finishes: product.finishes.filter((_, i) => i !== index) })}
                className="mt-6 flex h-10 w-10 items-center justify-center self-start rounded-full border border-ink/12 text-ink/55 transition hover:border-red-900/30 hover:text-red-900 disabled:opacity-30"
                aria-label={`Remove finish ${finish.name || index + 1}`}
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))}
          <SmallButton
            onClick={() => update({ finishes: [...product.finishes, { name: 'New finish', note: '', multiplier: 0 }] })}
            testId="add-finish"
          >
            <Plus size={14} /> Add finish
          </SmallButton>
        </div>
      </AdminPanel>

      <AdminPanel title="Specifications & materials">
        <div className="space-y-5">
          <div className="space-y-2">
            <p className="field-label">Specification rows</p>
            {product.specs.map((spec, index) => (
              <div key={index} className="grid gap-2 sm:grid-cols-[1fr_1.6fr_auto]">
                <input
                  className={inputClass}
                  value={spec.label}
                  aria-label={`Specification ${index + 1} label`}
                  onChange={(event) =>
                    update({ specs: product.specs.map((s, i) => (i === index ? { ...s, label: event.target.value } : s)) })
                  }
                />
                <input
                  className={inputClass}
                  value={spec.value}
                  aria-label={`Specification ${index + 1} value`}
                  onChange={(event) =>
                    update({ specs: product.specs.map((s, i) => (i === index ? { ...s, value: event.target.value } : s)) })
                  }
                />
                <button
                  type="button"
                  onClick={() => update({ specs: product.specs.filter((_, i) => i !== index) })}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-ink/12 text-ink/55 hover:text-red-900"
                  aria-label={`Remove specification ${index + 1}`}
                >
                  <Trash2 size={15} />
                </button>
              </div>
            ))}
            <SmallButton onClick={() => update({ specs: [...product.specs, { label: 'Spec', value: '' }] })}>
              <Plus size={14} /> Add specification
            </SmallButton>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <LinesField
              label="Materials"
              value={product.materials}
              onChange={(materials) => update({ materials })}
              rows={4}
            />
            <LinesField label="Care instructions" value={product.care} onChange={(care) => update({ care })} rows={4} />
          </div>
        </div>
      </AdminPanel>

      <AdminPanel title="Related pieces" description="Shown at the bottom of this piece’s page.">
        <div className="grid gap-2 sm:grid-cols-2">
          {products
            .filter((p) => p.slug !== product.slug)
            .map((other) => {
              const checked = product.related.includes(other.slug);
              return (
                <label
                  key={other.slug}
                  className="flex items-center gap-3 rounded-xl border border-ink/10 bg-cream/60 px-3 py-2.5 text-[0.84rem] text-ink/80"
                >
                  <input
                    type="checkbox"
                    className="h-4 w-4 accent-[var(--color-clay)]"
                    checked={checked}
                    onChange={(event) =>
                      update({
                        related: event.target.checked
                          ? [...product.related, other.slug]
                          : product.related.filter((slug) => slug !== other.slug),
                      })
                    }
                  />
                  {other.name}
                </label>
              );
            })}
        </div>
      </AdminPanel>

      <div className="flex justify-end pb-4">
        <SmallButton tone="danger" onClick={removeProduct}>
          <Trash2 size={14} /> Delete this piece
        </SmallButton>
      </div>
    </div>
  );
}
