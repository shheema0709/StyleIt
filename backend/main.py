"""
StyleIt – Python FastAPI Backend Scaffold
Ready for future ML / Vision / LLM fashion recommendation model integration.
"""

from typing import List, Optional
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

app = FastAPI(
    title="StyleIt AI Fashion Stylist API",
    version="1.0.0",
    description="Backend API for personalized AI outfit curation and weather-aware recommendations.",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class StyleRequest(BaseModel):
    gender: str = "All"
    style: str = "Quiet Luxury"
    occasion: str = "Office"
    colors: List[str] = ["Ivory", "Camel"]
    clothing_preferences: List[str] = ["Tailored Silhouettes", "Natural Fabrics"]
    weather: Optional[str] = None


class OutfitRecommendation(BaseModel):
    id: str
    title: str
    match_score: int
    rationale: str


@app.get("/api/health")
def health_check():
    return {
        "status": "ok",
        "service": "styleit-ai-stylist",
        "engine": "hybrid-rule-and-ml-ready",
    }


@app.post("/api/recommend", response_model=List[OutfitRecommendation])
def recommend_outfits(payload: StyleRequest):
    """
    Placeholder recommendation endpoint structured for future ML/LLM styling models
    (e.g., CLIP visual embeddings, wardrobe graph ranking, or Gemini fashion reasoning).
    """
    return [
        OutfitRecommendation(
            id="look-ivory-atelier",
            title="Ivory Atelier Tailoring",
            match_score=97,
            rationale=(
                f"Curated for your {payload.style.lower()} aesthetic and "
                f"{payload.occasion.lower()} occasion using {', '.join(payload.colors[:2])} tones."
            ),
        ),
        OutfitRecommendation(
            id="look-sand-gallery",
            title="Sandstone Gallery Minimalist",
            match_score=93,
            rationale=(
                f"Balances {payload.clothing_preferences[0].lower() if payload.clothing_preferences else 'clean proportions'} "
                f"for effortless {payload.occasion.lower()} versatility."
            ),
        ),
    ]
