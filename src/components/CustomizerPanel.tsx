import { useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Eye,
  EyeOff,
  Moon,
  Palette,
  RotateCcw,
  Sun,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'framer-motion';
import type {
  AnimationIntensity,
  BorderRadiusPreset,
  ButtonStylePreset,
  CardStylePreset,
  FontPairingId,
  FontSizeScale,
  ThemePresetId,
} from '../config/portfolio';
import { THEME_PRESETS, usePortfolio } from '../context/ThemeContext';

type TabId = 'design' | 'sections' | 'identity';

export function CustomizerPanel() {
  const {
    config,
    design,
    sections,
    isCustomizerOpen,
    setCustomizerOpen,
    updateDesign,
    toggleMode,
    setThemePreset,
    updatePersonalOverride,
    toggleSectionVisibility,
    moveSection,
    resetAllCustomizations,
    fontPairings,
  } = usePortfolio();

  const [tab, setTab] = useState<TabId>('design');

  return (
    <AnimatePresence>
      {isCustomizerOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCustomizerOpen(false)}
            className="fixed inset-0 z-50"
            style={{ backgroundColor: 'rgba(29, 20, 25, 0.45)', backdropFilter: 'blur(4px)' }}
          />

          {/* Slide-over Studio Drawer */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            aria-label="Portfolio Customizer"
            className="fixed top-0 right-0 bottom-0 z-50 w-full max-w-md flex flex-col border-l shadow-2xl"
            style={{
              backgroundColor: 'var(--bg-primary)',
              color: 'var(--text-primary)',
              borderColor: 'var(--border-strong)',
            }}
          >
            {/* Header */}
            <div
              className="px-6 py-5 border-b flex items-center justify-between"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <div className="flex items-center gap-2.5">
                <Palette size={18} style={{ color: 'var(--accent-secondary)' }} />
                <div>
                  <h2 className="font-display text-lg font-medium leading-none">
                    Studio Customizer
                  </h2>
                  <p className="text-[11px] mt-1" style={{ color: 'var(--text-muted)' }}>
                    Preview themes, layout &amp; identity live
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setCustomizerOpen(false)}
                aria-label="Close customizer"
                className="w-8 h-8 rounded-full flex items-center justify-center cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-secondary)',
                  border: '1px solid var(--border-subtle)',
                }}
              >
                <X size={16} />
              </button>
            </div>

            {/* Tabs */}
            <div
              className="px-6 py-3 border-b flex gap-2"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              {(['design', 'sections', 'identity'] as TabId[]).map((t) => {
                const active = tab === t;
                return (
                  <button
                    key={t}
                    type="button"
                    onClick={() => setTab(t)}
                    className="px-3.5 py-1.5 rounded-full text-xs font-medium capitalize cursor-pointer transition-colors"
                    style={{
                      backgroundColor: active ? 'var(--accent-strong)' : 'var(--bg-secondary)',
                      color: active ? 'var(--bg-primary)' : 'var(--text-secondary)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    {t}
                  </button>
                );
              })}
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {tab === 'design' && (
                <>
                  {/* Light / Dark Mode */}
                  <div className="flex items-center justify-between">
                    <span className="text-xs uppercase tracking-[0.16em] font-medium" style={{ color: 'var(--text-muted)' }}>
                      Appearance Mode
                    </span>
                    <button
                      type="button"
                      onClick={toggleMode}
                      className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-medium cursor-pointer"
                      style={{
                        backgroundColor: 'var(--bg-secondary)',
                        border: '1px solid var(--border-strong)',
                      }}
                    >
                      {design.mode === 'light' ? <Sun size={14} /> : <Moon size={14} />}
                      <span>{design.mode === 'light' ? 'Light Mode' : 'Dark Mode'}</span>
                    </button>
                  </div>

                  {/* Theme Presets */}
                  <div className="space-y-2.5">
                    <span className="text-xs uppercase tracking-[0.16em] font-medium block" style={{ color: 'var(--text-muted)' }}>
                      Curated Themes
                    </span>
                    <div className="space-y-2.5">
                      {(Object.keys(THEME_PRESETS) as ThemePresetId[]).map((id) => {
                        const preset = THEME_PRESETS[id];
                        const isSelected = design.theme === id && !design.customColors.enabled;
                        return (
                          <button
                            key={id}
                            type="button"
                            onClick={() => setThemePreset(id)}
                            className="w-full p-3.5 rounded-2xl flex items-center justify-between text-left transition-all cursor-pointer"
                            style={{
                              backgroundColor: 'var(--bg-secondary)',
                              border: isSelected
                                ? '2px solid var(--accent-strong)'
                                : '1px solid var(--border-subtle)',
                            }}
                          >
                            <div>
                              <p className="text-sm font-medium">{preset.name}</p>
                              <p className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                                {preset.subtitle}
                              </p>
                            </div>
                            <div className="flex items-center gap-1.5">
                              {preset.swatches.map((hex) => (
                                <span
                                  key={hex}
                                  className="w-4 h-4 rounded-full border border-black/10"
                                  style={{ backgroundColor: hex }}
                                />
                              ))}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Custom Colors */}
                  <div
                    className="p-4 rounded-2xl space-y-3"
                    style={{
                      backgroundColor: 'var(--bg-secondary)',
                      border: '1px solid var(--border-subtle)',
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-medium">Custom Palette Override</span>
                      <input
                        type="checkbox"
                        checked={design.customColors.enabled}
                        onChange={(e) =>
                          updateDesign({
                            customColors: {
                              ...design.customColors,
                              enabled: e.target.checked,
                            },
                          })
                        }
                        aria-label="Enable custom palette colors"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-3">
                      {(
                        [
                          ['primary', 'Primary'],
                          ['secondary', 'Secondary'],
                          ['background', 'Canvas'],
                        ] as const
                      ).map(([key, label]) => (
                        <label key={key} className="text-[11px] space-y-1 block">
                          <span style={{ color: 'var(--text-muted)' }}>{label}</span>
                          <input
                            type="color"
                            value={design.customColors[key]}
                            onChange={(e) =>
                              updateDesign({
                                customColors: {
                                  ...design.customColors,
                                  enabled: true,
                                  [key]: e.target.value,
                                },
                              })
                            }
                            className="w-full h-8 rounded-lg cursor-pointer bg-transparent"
                          />
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Typography */}
                  <div className="space-y-2.5">
                    <label className="text-xs uppercase tracking-[0.16em] font-medium block" style={{ color: 'var(--text-muted)' }}>
                      Font Pairing
                    </label>
                    <select
                      value={design.fontPairing}
                      onChange={(e) =>
                        updateDesign({ fontPairing: e.target.value as FontPairingId })
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm"
                      style={{
                        backgroundColor: 'var(--bg-secondary)',
                        color: 'var(--text-primary)',
                        border: '1px solid var(--border-strong)',
                      }}
                    >
                      {(Object.keys(fontPairings) as FontPairingId[]).map((key) => (
                        <option key={key} value={key}>
                          {fontPairings[key].label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Font Size & Border Radius */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <span className="text-xs uppercase tracking-[0.14em] font-medium block" style={{ color: 'var(--text-muted)' }}>
                        Text Scale
                      </span>
                      <select
                        value={design.fontSize}
                        onChange={(e) =>
                          updateDesign({ fontSize: e.target.value as FontSizeScale })
                        }
                        className="w-full px-3 py-2 rounded-xl text-xs"
                        style={{
                          backgroundColor: 'var(--bg-secondary)',
                          color: 'var(--text-primary)',
                          border: '1px solid var(--border-strong)',
                        }}
                      >
                        <option value="compact">Compact</option>
                        <option value="comfortable">Comfortable</option>
                        <option value="editorial">Editorial Large</option>
                      </select>
                    </div>

                    <div className="space-y-2">
                      <span className="text-xs uppercase tracking-[0.14em] font-medium block" style={{ color: 'var(--text-muted)' }}>
                        Corners
                      </span>
                      <select
                        value={design.borderRadius}
                        onChange={(e) =>
                          updateDesign({
                            borderRadius: e.target.value as BorderRadiusPreset,
                          })
                        }
                        className="w-full px-3 py-2 rounded-xl text-xs"
                        style={{
                          backgroundColor: 'var(--bg-secondary)',
                          color: 'var(--text-primary)',
                          border: '1px solid var(--border-strong)',
                        }}
                      >
                        <option value="sharp">Sharp</option>
                        <option value="soft">Soft</option>
                        <option value="pill">Extra Soft</option>
                      </select>
                    </div>
                  </div>

                  {/* Card, Button, Animation */}
                  <div className="grid grid-cols-3 gap-3">
                    <div className="space-y-1.5">
                      <span className="text-[11px] font-medium block" style={{ color: 'var(--text-muted)' }}>
                        Cards
                      </span>
                      <select
                        value={design.cardStyle}
                        onChange={(e) =>
                          updateDesign({ cardStyle: e.target.value as CardStylePreset })
                        }
                        className="w-full px-2.5 py-2 rounded-xl text-xs"
                        style={{
                          backgroundColor: 'var(--bg-secondary)',
                          color: 'var(--text-primary)',
                          border: '1px solid var(--border-strong)',
                        }}
                      >
                        <option value="editorial">Editorial</option>
                        <option value="elevated">Elevated</option>
                        <option value="glass">Glass</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-[11px] font-medium block" style={{ color: 'var(--text-muted)' }}>
                        Buttons
                      </span>
                      <select
                        value={design.buttonStyle}
                        onChange={(e) =>
                          updateDesign({
                            buttonStyle: e.target.value as ButtonStylePreset,
                          })
                        }
                        className="w-full px-2.5 py-2 rounded-xl text-xs"
                        style={{
                          backgroundColor: 'var(--bg-secondary)',
                          color: 'var(--text-primary)',
                          border: '1px solid var(--border-strong)',
                        }}
                      >
                        <option value="pill">Pill</option>
                        <option value="rounded">Rounded</option>
                        <option value="minimal">Minimal</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <span className="text-[11px] font-medium block" style={{ color: 'var(--text-muted)' }}>
                        Motion
                      </span>
                      <select
                        value={design.animationIntensity}
                        onChange={(e) =>
                          updateDesign({
                            animationIntensity: e.target.value as AnimationIntensity,
                          })
                        }
                        className="w-full px-2.5 py-2 rounded-xl text-xs"
                        style={{
                          backgroundColor: 'var(--bg-secondary)',
                          color: 'var(--text-primary)',
                          border: '1px solid var(--border-strong)',
                        }}
                      >
                        <option value="subtle">Subtle</option>
                        <option value="expressive">Expressive</option>
                        <option value="reduced">Reduced</option>
                      </select>
                    </div>
                  </div>
                </>
              )}

              {tab === 'sections' && (
                <div className="space-y-3">
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    Toggle section visibility or reorder how sections appear on your page. Note: Experience &amp; Achievements stays hidden automatically while its list is empty.
                  </p>

                  {sections.map((sec, idx) => (
                    <div
                      key={sec.id}
                      className="p-3.5 rounded-2xl flex items-center justify-between gap-3"
                      style={{
                        backgroundColor: 'var(--bg-secondary)',
                        border: '1px solid var(--border-subtle)',
                      }}
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium truncate">{sec.label}</p>
                        <p className="text-[11px] truncate" style={{ color: 'var(--text-muted)' }}>
                          {sec.heading} {sec.accentWord ?? ''}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() => moveSection(sec.id, 'up')}
                          disabled={idx === 0}
                          aria-label={`Move ${sec.label} up`}
                          className="w-7 h-7 rounded-full flex items-center justify-center disabled:opacity-30 cursor-pointer"
                          style={{ backgroundColor: 'var(--bg-elevated)' }}
                        >
                          <ArrowUp size={13} />
                        </button>
                        <button
                          type="button"
                          onClick={() => moveSection(sec.id, 'down')}
                          disabled={idx === sections.length - 1}
                          aria-label={`Move ${sec.label} down`}
                          className="w-7 h-7 rounded-full flex items-center justify-center disabled:opacity-30 cursor-pointer"
                          style={{ backgroundColor: 'var(--bg-elevated)' }}
                        >
                          <ArrowDown size={13} />
                        </button>
                        <button
                          type="button"
                          onClick={() => toggleSectionVisibility(sec.id)}
                          aria-label={`Toggle ${sec.label} visibility`}
                          className="w-7 h-7 rounded-full flex items-center justify-center cursor-pointer"
                          style={{
                            backgroundColor: sec.visible
                              ? 'var(--bg-accent-soft)'
                              : 'var(--bg-elevated)',
                          }}
                        >
                          {sec.visible ? <Eye size={13} /> : <EyeOff size={13} />}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {tab === 'identity' && (
                <div className="space-y-4">
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    Preview your own name, brand, and intro right here. For permanent updates, edit{' '}
                    <code>src/config/portfolio.ts</code>.
                  </p>

                  <div>
                    <label className="block text-xs font-medium mb-1.5">Display Name</label>
                    <input
                      type="text"
                      value={config.personal.name}
                      onChange={(e) => updatePersonalOverride({ name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm"
                      style={{
                        backgroundColor: 'var(--bg-secondary)',
                        border: '1px solid var(--border-strong)',
                      }}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium mb-1.5">Brand / Handle</label>
                    <input
                      type="text"
                      value={config.personal.brandName}
                      onChange={(e) => updatePersonalOverride({ brandName: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm"
                      style={{
                        backgroundColor: 'var(--bg-secondary)',
                        border: '1px solid var(--border-strong)',
                      }}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium mb-1.5">Professional Title</label>
                    <input
                      type="text"
                      value={config.personal.title}
                      onChange={(e) => updatePersonalOverride({ title: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm"
                      style={{
                        backgroundColor: 'var(--bg-secondary)',
                        border: '1px solid var(--border-strong)',
                      }}
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium mb-1.5">Hero Introduction</label>
                    <textarea
                      rows={3}
                      value={config.personal.shortBio}
                      onChange={(e) => updatePersonalOverride({ shortBio: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl text-sm"
                      style={{
                        backgroundColor: 'var(--bg-secondary)',
                        border: '1px solid var(--border-strong)',
                      }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div
              className="px-6 py-4 border-t flex items-center justify-between"
              style={{ borderColor: 'var(--border-subtle)' }}
            >
              <button
                type="button"
                onClick={resetAllCustomizations}
                className="inline-flex items-center gap-1.5 text-xs font-medium hover:underline cursor-pointer"
                style={{ color: 'var(--text-secondary)' }}
              >
                <RotateCcw size={13} />
                <span>Reset Defaults</span>
              </button>

              <button
                type="button"
                onClick={() => setCustomizerOpen(false)}
                className="px-5 py-2 rounded-full text-xs font-medium cursor-pointer"
                style={{
                  backgroundColor: 'var(--accent-strong)',
                  color: 'var(--bg-primary)',
                }}
              >
                Done
              </button>
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
