from pydantic import BaseModel
from typing import List, Optional
from datetime import datetime

class StockData(BaseModel):
    ticker: str
    price: float
    price_change_1d: float
    price_change_5d: float
    rsi: float
    rsi_status: str
    macd: float
    macd_signal: float
    ema20: float
    bollinger_high: float
    bollinger_low: float
    atr: float
    trend: str
    volume: int
    last_updated: str

class NewsItem(BaseModel):
    title: str
    url: str
    source: str
    published_at: str
    content: str
    sentiment: str
    confidence: float

class Signal(BaseModel):
    ticker: str
    signal: str
    signals: List[str]
    reasoning: List[str]
    generated_at: str

class DashboardResponse(BaseModel):
    stocks: List[StockData]
    news: List[NewsItem]
    signals: List[Signal]
    timestamp: str