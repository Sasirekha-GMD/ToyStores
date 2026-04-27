// =============================================================
// frontend/VariantSelector.jsx
// Reusable, toy-store styled variant selector
// Supports: color thumbnails, size pills, pack buttons, any string value
// =============================================================

import React, { useMemo } from 'react';
import { CheckCircle2 } from 'lucide-react';

// ── Toy-brand color map for color variant swatches (fallback) ────────────
const COLOR_MAP = {
  red:    '#EF4444', blue:    '#3B82F6', green:  '#22C55E',
  yellow: '#EAB308', pink:    '#EC4899', purple: '#A855F7',
  orange: '#F97316', black:   '#1F2937', white:  '#F9FAFB',
  brown:  '#92400E', grey:    '#9CA3AF', gray:   '#9CA3AF',
  teal:   '#14B8A6', navy:    '#1E3A5F', maroon: '#7F1D1D',
  gold:   '#D97706', silver:  '#CBD5E1', cyan:   '#06B6D4',
};

function getSwatch(value) {
  if (!value) return null;
  const lower = value.toLowerCase().trim();
  // Direct match
  if (COLOR_MAP[lower]) return COLOR_MAP[lower];
  // Partial match (e.g. "Light Blue")
  for (const [key, hex] of Object.entries(COLOR_MAP)) {
    if (lower.includes(key)) return hex;
  }
  return null;
}

function isColorVariant(variantName) {
  if (!variantName) return false;
  const name = String(variantName).toLowerCase().trim();
  return name.includes('color') || name.includes('colour') || name.includes('shade') || name.includes('variant');
}

// ── Group variants by their variant_name ─────────────────────
function groupVariants(variants) {
  if (!Array.isArray(variants)) return {};
  return variants.reduce((acc, v) => {
    const rawName = v.variant_name || v.variant_type || 'Color';
    const name = isColorVariant(rawName) ? 'Color' : rawName;
    
    if (!acc[name]) acc[name] = [];
    acc[name].push({
      ...v,
      variant_name: name
    });
    return acc;
  }, {});
}

// ── Color Thumbnail button (FirstCry Style) ───────────────────
function ColorThumbnail({ variant, isSelected, onSelect, outOfStock, fallbackImage }) {
  const imageUrl = variant.image_url || fallbackImage;
  
  return (
    <button
      title={`${variant.variant_value}${outOfStock ? ' – Out of Stock' : ''}`}
      onClick={() => !outOfStock && onSelect(variant)}
      className={`
        relative w-20 h-20 rounded-xl border-2 transition-all duration-200 overflow-hidden
        hover:scale-105 active:scale-95
        ${outOfStock ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}
        ${isSelected
          ? 'border-orange-500 ring-2 ring-orange-200 ring-offset-1'
          : 'border-gray-200 hover:border-orange-300'
        }
      `}
      disabled={outOfStock}
    >
      <img 
        src={imageUrl} 
        alt={variant.variant_value} 
        className={`w-full h-full object-cover ${outOfStock ? 'grayscale' : ''}`}
        onError={(e) => { e.target.src = '/images/toy-placeholder.svg'; }}
      />
      
      {isSelected && (
        <div className="absolute top-0 right-0 p-0.5 bg-orange-500 text-white rounded-bl-lg">
          <CheckCircle2 size={10} />
        </div>
      )}

      {outOfStock && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/20">
          <div className="w-full h-0.5 bg-red-400 rotate-45" />
        </div>
      )}
    </button>
  );
}

// ── Pill / text button ────────────────────────────────────────
function VariantPill({ variant, isSelected, onSelect, outOfStock }) {
  return (
    <button
      onClick={() => !outOfStock && onSelect(variant)}
      disabled={outOfStock}
      className={`
        relative px-4 py-2 rounded-xl border-2 text-sm font-bold transition-all duration-200
        hover:scale-105 active:scale-95
        ${outOfStock ? 'opacity-40 cursor-not-allowed line-through' : 'cursor-pointer'}
        ${isSelected
          ? 'border-orange-500 bg-orange-500 text-white shadow-md scale-105'
          : 'border-orange-100 bg-white text-gray-700 hover:border-orange-300 hover:bg-orange-50'
        }
      `}
    >
      {variant.variant_value}
      {variant.price && (
        <span className={`ml-1.5 text-[10px] font-semibold ${isSelected ? 'text-orange-100' : 'text-orange-400'}`}>
          ₹{Number(variant.price)}
        </span>
      )}
    </button>
  );
}

// ── Main VariantSelector ──────────────────────────────────────
export default function VariantSelector({ variants, selectedVariant, onSelect, productImage }) {
  const grouped = useMemo(() => groupVariants(variants), [variants]);

  if (!variants || variants.length === 0) return null;

  return (
    <div className="space-y-4">
      {Object.entries(grouped).map(([groupName, groupVariants]) => {
        const isColor = isColorVariant(groupName);
        const selectedInGroup = selectedVariant?.variant_name === groupName
          ? selectedVariant
          : null;

        return (
          <div key={groupName} className="space-y-3">
            {/* Group label */}
            <div className="flex items-center gap-2">
              <p className="text-sm font-bold text-gray-700">{groupName}</p>
              {selectedInGroup && isColor && (
                <div className="flex items-center gap-2">
                  <div 
                    className="w-4 h-4 rounded-sm border border-gray-300 shadow-sm" 
                    style={{ backgroundColor: getSwatch(selectedInGroup.variant_value) || selectedInGroup.color_hex || '#ccc' }}
                  />
                  <span className="text-sm font-semibold text-orange-600">
                    {selectedInGroup.variant_value}
                  </span>
                </div>
              )}
              {selectedInGroup && !isColor && (
                <span className="text-sm font-semibold text-orange-600">
                  {selectedInGroup.variant_value}
                </span>
              )}
            </div>

            {/* Variant options */}
            <div className="flex flex-wrap gap-3">
              {isColor
                ? groupVariants.map((v) => (
                    <ColorThumbnail
                      key={v.variant_id || v.sku || v.id}
                      variant={v}
                      isSelected={selectedInGroup?.sku === v.sku}
                      onSelect={onSelect}
                      outOfStock={v.stock_quantity === 0}
                      fallbackImage={productImage}
                    />
                  ))
                : groupVariants.map((v) => (
                    <VariantPill
                      key={v.variant_id || v.sku || v.id}
                      variant={v}
                      isSelected={selectedInGroup?.sku === v.sku}
                      onSelect={onSelect}
                      outOfStock={v.stock_quantity === 0}
                    />
                  ))
              }
            </div>
          </div>
        );
      })}

      {/* Clear selection link */}
      {selectedVariant && (
        <button
          onClick={() => onSelect(null)}
          className="text-xs text-gray-400 hover:text-orange-500 font-medium transition-colors underline-offset-2 hover:underline"
        >
          Clear selection
        </button>
      )}
    </div>
  );
}