import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  defaultPortfolioConfig,
  type BorderRadiusPreset,
  type ButtonStylePreset,
  type ColorMode,
  type DesignSettings,
  type FontPairingId,
  type FontSizeScale,
  type PortfolioConfig,
  type SectionId,
  type SectionMeta,
  type ThemePresetId,
} from '../config/portfolio';

export interface ThemeTokens {
  bgPrimary: string;
  bgSecondary: string;
  bgElevated: string;
  bgAccentSoft: string;
  bgLavenderSoft: string;
  textPrimary: string;
  textSecondary: string;
  textMuted: string;
  accentPrimary: string;
  accentSecondary: string;
  accentStrong: string;
  borderSubtle: string;
  borderStrong: string;
  shadowSoft: string;
  shadowCard: string;
}

export const THEME_PRESETS: Record<
  ThemePresetId,
  {
    name: string;
    subtitle: string;
    swatches: [string, string, string];
    light: ThemeTokens;
    dark: ThemeTokens;
  }
> = {
  'blush-elegance': {
    name: 'Blush Elegance',
    subtitle: 'Soft pink, cream & rose',
    swatches: ['#FFF9F5', '#F4C7D5', '#493642'],
    light: {
      bgPrimary: '#FFF9F5',
      bgSecondary: '#FFFFFF',
      bgElevated: '#FDF2F5',
      bgAccentSoft: '#F4C7D5',
      bgLavenderSoft: '#E8DFF5',
      textPrimary: '#493642',
      textSecondary: '#6F5866',
      textMuted: '#98808E',
      accentPrimary: '#E8A9BD',
      accentSecondary: '#B88A9A',
      accentStrong: '#493642',
      borderSubtle: 'rgba(184, 138, 154, 0.22)',
      borderStrong: 'rgba(73, 54, 66, 0.16)',
      shadowSoft: '0 20px 45px -20px rgba(73, 54, 66, 0.14)',
      shadowCard: '0 10px 30px -15px rgba(73, 54, 66, 0.09)',
    },
    dark: {
      bgPrimary: '#1D1419',
      bgSecondary: '#271B22',
      bgElevated: '#31222B',
      bgAccentSoft: 'rgba(244, 199, 213, 0.18)',
      bgLavenderSoft: 'rgba(232, 223, 245, 0.14)',
      textPrimary: '#FFF9F5',
      textSecondary: '#E4CED7',
      textMuted: '#B89AA8',
      accentPrimary: '#E8A9BD',
      accentSecondary: '#F4C7D5',
      accentStrong: '#FFF9F5',
      borderSubtle: 'rgba(244, 199, 213, 0.16)',
      borderStrong: 'rgba(244, 199, 213, 0.28)',
      shadowSoft: '0 20px 50px -20px rgba(0, 0, 0, 0.55)',
      shadowCard: '0 12px 30px -15px rgba(0, 0, 0, 0.45)',
    },
  },
  'lavender-dream': {
    name: 'Lavender Dream',
    subtitle: 'Lavender, white & muted purple',
    swatches: ['#FAF8FF', '#E8DFF5', '#5C4770'],
    light: {
      bgPrimary: '#FAF8FF',
      bgSecondary: '#FFFFFF',
      bgElevated: '#F2ECFA',
      bgAccentSoft: '#E8DFF5',
      bgLavenderSoft: '#F4C7D5',
      textPrimary: '#362944',
      textSecondary: '#5F4E73',
      textMuted: '#8B79A0',
      accentPrimary: '#B8A1D9',
      accentSecondary: '#866CA8',
      accentStrong: '#362944',
      borderSubtle: 'rgba(134, 108, 168, 0.2)',
      borderStrong: 'rgba(54, 41, 68, 0.16)',
      shadowSoft: '0 20px 45px -20px rgba(54, 41, 68, 0.14)',
      shadowCard: '0 10px 30px -15px rgba(54, 41, 68, 0.09)',
    },
    dark: {
      bgPrimary: '#16121E',
      bgSecondary: '#201A2B',
      bgElevated: '#2A2238',
      bgAccentSoft: 'rgba(232, 223, 245, 0.16)',
      bgLavenderSoft: 'rgba(244, 199, 213, 0.12)',
      textPrimary: '#FAF8FF',
      textSecondary: '#D8CEE8',
      textMuted: '#A799BE',
      accentPrimary: '#CBB7EA',
      accentSecondary: '#E8DFF5',
      accentStrong: '#FAF8FF',
      borderSubtle: 'rgba(232, 223, 245, 0.16)',
      borderStrong: 'rgba(232, 223, 245, 0.28)',
      shadowSoft: '0 20px 50px -20px rgba(0, 0, 0, 0.6)',
      shadowCard: '0 12px 30px -15px rgba(0, 0, 0, 0.45)',
    },
  },
  'minimal-luxe': {
    name: 'Minimal Luxe',
    subtitle: 'Warm white, beige & deep plum',
    swatches: ['#FBF8F3', '#E8DDD0', '#493642'],
    light: {
      bgPrimary: '#FBF8F3',
      bgSecondary: '#FFFFFF',
      bgElevated: '#F4EDE4',
      bgAccentSoft: '#EADBD0',
      bgLavenderSoft: '#F4C7D5',
      textPrimary: '#3D2B35',
      textSecondary: '#66525C',
      textMuted: '#947F89',
      accentPrimary: '#C9A29C',
      accentSecondary: '#8E6B74',
      accentStrong: '#3D2B35',
      borderSubtle: 'rgba(142, 107, 116, 0.2)',
      borderStrong: 'rgba(61, 43, 53, 0.16)',
      shadowSoft: '0 20px 45px -20px rgba(61, 43, 53, 0.14)',
      shadowCard: '0 10px 30px -15px rgba(61, 43, 53, 0.08)',
    },
    dark: {
      bgPrimary: '#191416',
      bgSecondary: '#231C1F',
      bgElevated: '#2D2428',
      bgAccentSoft: 'rgba(234, 219, 208, 0.15)',
      bgLavenderSoft: 'rgba(244, 199, 213, 0.12)',
      textPrimary: '#FBF8F3',
      textSecondary: '#DED2CC',
      textMuted: '#AE9C98',
      accentPrimary: '#D9B6AE',
      accentSecondary: '#EADBD0',
      accentStrong: '#FBF8F3',
      borderSubtle: 'rgba(234, 219, 208, 0.16)',
      borderStrong: 'rgba(234, 219, 208, 0.26)',
      shadowSoft: '0 20px 50px -20px rgba(0, 0, 0, 0.58)',
      shadowCard: '0 12px 30px -15px rgba(0, 0, 0, 0.45)',
    },
  },
};

const FONT_PAIRINGS: Record<
  FontPairingId,
  { label: string; display: string; body: string }
> = {
  'playfair-manrope': {
    label: 'Playfair Display & Manrope',
    display: '"Playfair Display", Georgia, serif',
    body: '"Manrope", -apple-system, BlinkMacSystemFont, sans-serif',
  },
  'cormorant-poppins': {
    label: 'Cormorant Garamond & Poppins',
    display: '"Cormorant Garamond", Georgia, serif',
    body: '"Poppins", -apple-system, BlinkMacSystemFont, sans-serif',
  },
  'dmserif-inter': {
    label: 'DM Serif Display & Inter',
    display: '"DM Serif Display", Georgia, serif',
    body: '"Inter", -apple-system, BlinkMacSystemFont, sans-serif',
  },
};

const FONT_SCALES: Record<FontSizeScale, string> = {
  compact: '0.94',
  comfortable: '1',
  editorial: '1.07',
};

const RADIUS_VALUES: Record<BorderRadiusPreset, string> = {
  sharp: '0.625rem',
  soft: '1.5rem',
  pill: '2.25rem',
};

const BUTTON_RADIUS_VALUES: Record<ButtonStylePreset, string> = {
  pill: '9999px',
  rounded: '0.75rem',
  minimal: '0.25rem',
};

const STORAGE_KEY = 'portfolio_customizer_v1';

interface PersistedState {
  design: DesignSettings;
  sections: SectionMeta[];
  personalOverrides: {
    name: string;
    brandName: string;
    title: string;
    shortBio: string;
  };
}

interface PortfolioContextValue {
  config: PortfolioConfig;
  design: DesignSettings;
  sections: SectionMeta[];
  isCustomizerOpen: boolean;
  setCustomizerOpen: (open: boolean) => void;
  updateDesign: (patch: Partial<DesignSettings>) => void;
  toggleMode: () => void;
  setThemePreset: (theme: ThemePresetId) => void;
  updatePersonalOverride: (
    patch: Partial<PersistedState['personalOverrides']>
  ) => void;
  toggleSectionVisibility: (id: SectionId) => void;
  moveSection: (id: SectionId, direction: 'up' | 'down') => void;
  updateSectionMeta: (id: SectionId, patch: Partial<SectionMeta>) => void;
  resetAllCustomizations: () => void;
  fontPairings: typeof FONT_PAIRINGS;
}

const PortfolioContext = createContext<PortfolioContextValue | null>(null);

function loadPersistedState(): PersistedState {
  const fallback: PersistedState = {
    design: defaultPortfolioConfig.design,
    sections: defaultPortfolioConfig.sections,
    personalOverrides: {
      name: defaultPortfolioConfig.personal.name,
      brandName: defaultPortfolioConfig.personal.brandName,
      title: defaultPortfolioConfig.personal.title,
      shortBio: defaultPortfolioConfig.personal.shortBio,
    },
  };

  if (typeof window === 'undefined') return fallback;

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      design: { ...fallback.design, ...(parsed.design ?? {}) },
      sections:
        Array.isArray(parsed.sections) && parsed.sections.length === fallback.sections.length
          ? parsed.sections
          : fallback.sections,
      personalOverrides: {
        ...fallback.personalOverrides,
        ...(parsed.personalOverrides ?? {}),
      },
    };
  } catch {
    return fallback;
  }
}

export function PortfolioProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<PersistedState>(() => loadPersistedState());
  const [isCustomizerOpen, setCustomizerOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  // Apply CSS custom properties to :root whenever design changes
  useEffect(() => {
    const { design } = state;
    const preset = THEME_PRESETS[design.theme][design.mode];
    const root = document.documentElement;

    const bgPrimary = design.customColors.enabled
      ? design.customColors.background
      : preset.bgPrimary;
    const accentPrimary = design.customColors.enabled
      ? design.customColors.primary
      : preset.accentPrimary;
    const accentSecondary = design.customColors.enabled
      ? design.customColors.secondary
      : preset.accentSecondary;

    root.style.setProperty('--bg-primary', bgPrimary);
    root.style.setProperty('--bg-secondary', preset.bgSecondary);
    root.style.setProperty('--bg-elevated', preset.bgElevated);
    root.style.setProperty('--bg-accent-soft', preset.bgAccentSoft);
    root.style.setProperty('--bg-lavender-soft', preset.bgLavenderSoft);
    root.style.setProperty('--text-primary', preset.textPrimary);
    root.style.setProperty('--text-secondary', preset.textSecondary);
    root.style.setProperty('--text-muted', preset.textMuted);
    root.style.setProperty('--accent-primary', accentPrimary);
    root.style.setProperty('--accent-secondary', accentSecondary);
    root.style.setProperty('--accent-strong', preset.accentStrong);
    root.style.setProperty('--border-subtle', preset.borderSubtle);
    root.style.setProperty('--border-strong', preset.borderStrong);
    root.style.setProperty('--shadow-soft', preset.shadowSoft);
    root.style.setProperty('--shadow-card', preset.shadowCard);

    const fonts = FONT_PAIRINGS[design.fontPairing];
    root.style.setProperty('--font-display', fonts.display);
    root.style.setProperty('--font-body', fonts.body);
    root.style.setProperty('--font-scale', FONT_SCALES[design.fontSize]);
    root.style.setProperty('--radius-card', RADIUS_VALUES[design.borderRadius]);
    root.style.setProperty('--radius-button', BUTTON_RADIUS_VALUES[design.buttonStyle]);

    if (design.mode === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [state]);

  const config = useMemo<PortfolioConfig>(() => {
    return {
      ...defaultPortfolioConfig,
      personal: {
        ...defaultPortfolioConfig.personal,
        ...state.personalOverrides,
      },
      sections: state.sections,
      design: state.design,
    };
  }, [state]);

  const updateDesign = (patch: Partial<DesignSettings>) => {
    setState((prev) => ({
      ...prev,
      design: { ...prev.design, ...patch },
    }));
  };

  const toggleMode = () => {
    setState((prev) => ({
      ...prev,
      design: {
        ...prev.design,
        mode: prev.design.mode === 'light' ? 'dark' : ('light' as ColorMode),
      },
    }));
  };

  const setThemePreset = (theme: ThemePresetId) => {
    setState((prev) => ({
      ...prev,
      design: {
        ...prev.design,
        theme,
        customColors: { ...prev.design.customColors, enabled: false },
      },
    }));
  };

  const updatePersonalOverride = (
    patch: Partial<PersistedState['personalOverrides']>
  ) => {
    setState((prev) => ({
      ...prev,
      personalOverrides: { ...prev.personalOverrides, ...patch },
    }));
  };

  const toggleSectionVisibility = (id: SectionId) => {
    setState((prev) => ({
      ...prev,
      sections: prev.sections.map((s) =>
        s.id === id ? { ...s, visible: !s.visible } : s
      ),
    }));
  };

  const moveSection = (id: SectionId, direction: 'up' | 'down') => {
    setState((prev) => {
      const idx = prev.sections.findIndex((s) => s.id === id);
      if (idx === -1) return prev;
      const targetIdx = direction === 'up' ? idx - 1 : idx + 1;
      if (targetIdx < 0 || targetIdx >= prev.sections.length) return prev;
      const next = [...prev.sections];
      const [item] = next.splice(idx, 1);
      next.splice(targetIdx, 0, item);
      return { ...prev, sections: next };
    });
  };

  const updateSectionMeta = (id: SectionId, patch: Partial<SectionMeta>) => {
    setState((prev) => ({
      ...prev,
      sections: prev.sections.map((s) => (s.id === id ? { ...s, ...patch } : s)),
    }));
  };

  const resetAllCustomizations = () => {
    window.localStorage.removeItem(STORAGE_KEY);
    setState({
      design: defaultPortfolioConfig.design,
      sections: defaultPortfolioConfig.sections,
      personalOverrides: {
        name: defaultPortfolioConfig.personal.name,
        brandName: defaultPortfolioConfig.personal.brandName,
        title: defaultPortfolioConfig.personal.title,
        shortBio: defaultPortfolioConfig.personal.shortBio,
      },
    });
  };

  return (
    <PortfolioContext.Provider
      value={{
        config,
        design: state.design,
        sections: state.sections,
        isCustomizerOpen,
        setCustomizerOpen,
        updateDesign,
        toggleMode,
        setThemePreset,
        updatePersonalOverride,
        toggleSectionVisibility,
        moveSection,
        updateSectionMeta,
        resetAllCustomizations,
        fontPairings: FONT_PAIRINGS,
      }}
    >
      {children}
    </PortfolioContext.Provider>
  );
}

export function usePortfolio() {
  const ctx = useContext(PortfolioContext);
  if (!ctx) {
    throw new Error('usePortfolio must be used within a PortfolioProvider');
  }
  return ctx;
}
