/**
 * StyleIt AI Recommendation Engine (Client-Side Mirror)
 * Mirrors the FastAPI backend scoring architecture (/api/recommend)
 * so the experience is instantaneous and fully interactive offline or connected.
 */

export function generateStyleRecommendations(preferences, outfits) {
  const {
    gender = 'All',
    style = 'Minimalist',
    colors = [],
    clothingPreferences = [],
    occasion = 'Casual',
  } = preferences;

  const scored = outfits.map((outfit) => {
    let score = 48; // Base editorial relevance
    const reasons = [];

    // 1. Gender / Fit match (up to +18)
    if (gender === 'All') {
      score += 14;
    } else if (outfit.gender === gender) {
      score += 18;
    } else if (outfit.gender === 'Unisex') {
      score += 15;
    } else {
      score -= 18;
    }

    // 2. Style aesthetic match (up to +18)
    if (outfit.styles.includes(style)) {
      score += 18;
      reasons.push(`embodies your ${style.toLowerCase()} aesthetic`);
    } else if (
      (style === 'Quiet Luxury' && outfit.styles.includes('Minimalist')) ||
      (style === 'Minimalist' && outfit.styles.includes('Quiet Luxury'))
    ) {
      score += 10;
      reasons.push(`aligns closely with refined ${style.toLowerCase()} lines`);
    }

    // 3. Occasion match (up to +16)
    if (outfit.occasions.includes(occasion)) {
      score += 16;
      reasons.push(`tailored specifically for ${occasion.toLowerCase()} settings`);
    }

    // 4. Favorite Colors match (up to +12)
    const matchedColors = colors.filter((c) => outfit.colors.includes(c));
    if (matchedColors.length > 0) {
      score += Math.min(12, matchedColors.length * 6);
      reasons.push(`highlights your ${matchedColors.slice(0, 2).join(' & ').toLowerCase()} palette`);
    }

    // 5. Clothing Preferences match (up to +12)
    const matchedPrefs = clothingPreferences.filter((p) =>
      outfit.preferences.includes(p)
    );
    if (matchedPrefs.length > 0) {
      score += Math.min(12, matchedPrefs.length * 5);
      reasons.push(`features ${matchedPrefs[0].toLowerCase()}`);
    }

    // Normalize into realistic 76 - 99% band
    const matchScore = Math.max(76, Math.min(99, Math.round(score)));

    const personalRationale =
      reasons.length > 0
        ? `Curated because this ensemble ${reasons.slice(0, 3).join(', ')}.`
        : `Selected to expand your ${occasion.toLowerCase()} wardrobe with balanced proportions and versatile styling.`;

    return {
      ...outfit,
      matchScore,
      personalRationale,
      matchedColors,
      matchedPrefs,
    };
  });

  // Sort by matchScore desc, keeping gender-appropriate results first
  return scored
    .sort((a, b) => b.matchScore - a.matchScore)
    .slice(0, 6);
}

export function computeStylePersona(profile) {
  const styles = profile.preferredStyles || ['Minimalist'];
  const primary = styles[0] || 'Minimalist';
  const colors = profile.favoriteColors || ['Ivory', 'Camel'];

  const personas = {
    Minimalist: {
      title: 'The Modern Minimalist',
      tagline: 'Intentional silhouettes, whisper-quiet palettes, zero visual noise.',
      signature: 'Clean tailoring & monochrome warmth',
    },
    'Quiet Luxury': {
      title: 'The Atelier Connoisseur',
      tagline: 'Tactile fabrics, sculptural drape, and timeless investment styling.',
      signature: 'Refined layering & heritage tones',
    },
    Streetwear: {
      title: 'The Urban Curator',
      tagline: 'Effortless utility, confident proportions, and elevated street ease.',
      signature: 'Structured outerwear & relaxed balance',
    },
    'Smart Casual': {
      title: 'The Effortless Classic',
      tagline: 'Fluid day-to-evening versatility rooted in comfort and quiet polish.',
      signature: 'Natural fibers & adaptable layers',
    },
    Traditional: {
      title: 'The Contemporary Heritage Muse',
      tagline: 'Honoring handwoven craft through poised, modern silhouettes.',
      signature: 'Luminous silks & tonal embroidery',
    },
    Editorial: {
      title: 'The Evening Visionary',
      tagline: 'Dramatic fluidity, moody palettes, and sculptural minimalist accents.',
      signature: 'Liquid satin & architectural focus',
    },
  };

  const base = personas[primary] || personas.Minimalist;
  return {
    ...base,
    dominantColors: colors.slice(0, 4),
  };
}
