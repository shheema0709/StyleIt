import React, { createContext, useContext, useEffect, useState } from 'react';
import { OUTFITS } from '../data/outfits';

const StyleContext = createContext(null);

const DEFAULT_PROFILE = {
  name: 'Elena Vance',
  gender: 'All',
  preferredStyles: ['Quiet Luxury', 'Minimalist'],
  favoriteColors: ['Ivory', 'Camel', 'Charcoal', 'Stone'],
  clothingPreferences: ['Tailored Silhouettes', 'Natural Fabrics', 'Layered Looks'],
  defaultOccasion: 'Office',
};

const DEFAULT_FAVORITES = ['look-ivory-atelier', 'look-camel-winter'];

const DEFAULT_HISTORY = [
  {
    id: 'session-initial-1',
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 18).toISOString(),
    preferences: {
      gender: 'Women',
      style: 'Quiet Luxury',
      occasion: 'Office',
      colors: ['Ivory', 'Camel', 'Stone'],
      clothingPreferences: ['Tailored Silhouettes', 'Natural Fabrics'],
    },
    outfitIds: ['look-ivory-atelier', 'look-taupe-executive', 'look-camel-winter'],
    summary: 'Quiet Luxury • Office Edit',
  },
];

function loadStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export function StyleProvider({ children }) {
  const [profile, setProfile] = useState(() =>
    loadStorage('styleit_profile_v1', DEFAULT_PROFILE)
  );
  const [favorites, setFavorites] = useState(() =>
    loadStorage('styleit_favorites_v1', DEFAULT_FAVORITES)
  );
  const [recommendationHistory, setRecommendationHistory] = useState(() =>
    loadStorage('styleit_history_v1', DEFAULT_HISTORY)
  );
  const [activeModalOutfit, setActiveModalOutfit] = useState(null);
  const [toastMessage, setToastMessage] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem('styleit_profile_v1', JSON.stringify(profile));
    } catch {
      // ignore storage quota issues
    }
  }, [profile]);

  useEffect(() => {
    try {
      localStorage.setItem('styleit_favorites_v1', JSON.stringify(favorites));
    } catch {
      // ignore
    }
  }, [favorites]);

  useEffect(() => {
    try {
      localStorage.setItem(
        'styleit_history_v1',
        JSON.stringify(recommendationHistory)
      );
    } catch {
      // ignore
    }
  }, [recommendationHistory]);

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 2800);
  };

  const updateProfile = (nextProfile) => {
    setProfile((prev) => ({ ...prev, ...nextProfile }));
    showToast('Style profile saved to your personal vault.');
  };

  const toggleFavorite = (outfitId) => {
    setFavorites((prev) => {
      const exists = prev.includes(outfitId);
      const updated = exists
        ? prev.filter((id) => id !== outfitId)
        : [outfitId, ...prev];
      showToast(
        exists ? 'Removed from your saved looks.' : 'Saved to My Style Profile.'
      );
      return updated;
    });
  };

  const isFavorite = (outfitId) => favorites.includes(outfitId);

  const addRecommendationSession = (preferences, curatedOutfits) => {
    const entry = {
      id: `session-${Date.now()}`,
      timestamp: new Date().toISOString(),
      preferences,
      outfitIds: curatedOutfits.slice(0, 4).map((o) => o.id),
      summary: `${preferences.style} • ${preferences.occasion} Edit`,
    };
    setRecommendationHistory((prev) => [entry, ...prev].slice(0, 12));
  };

  const clearHistory = () => {
    setRecommendationHistory([]);
    showToast('Recommendation history cleared.');
  };

  const favoriteOutfits = favorites
    .map((id) => OUTFITS.find((o) => o.id === id))
    .filter(Boolean);

  return (
    <StyleContext.Provider
      value={{
        profile,
        updateProfile,
        favorites,
        favoriteOutfits,
        toggleFavorite,
        isFavorite,
        recommendationHistory,
        addRecommendationSession,
        clearHistory,
        activeModalOutfit,
        setActiveModalOutfit,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </StyleContext.Provider>
  );
}

export function useStyle() {
  const ctx = useContext(StyleContext);
  if (!ctx) throw new Error('useStyle must be used within StyleProvider');
  return ctx;
}
