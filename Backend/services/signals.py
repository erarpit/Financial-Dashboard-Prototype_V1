from datetime import datetime
from models.schemas import Signal
from typing import List

def generate_signals(ticker: str, stock_data, news: List) -> Signal:
    """Generate trading signals based on technical analysis and news sentiment"""
    
    # Technical analysis signals
    signals = []
    reasoning = []
    
    # RSI-based signal
    if stock_data.rsi > 70:
        signals.append("OVERBOUGHT")
        reasoning.append("RSI indicates overbought conditions")
    elif stock_data.rsi < 30:
        signals.append("OVERSOLD")
        reasoning.append("RSI indicates oversold conditions")
    
    # Trend-based signal
    if stock_data.trend == "BULLISH":
        signals.append("BULLISH_TREND")
        reasoning.append("Price above 20-day EMA indicates bullish trend")
    elif stock_data.trend == "BEARISH":
        signals.append("BEARISH_TREND")
        reasoning.append("Price below 20-day EMA indicates bearish trend")
    
    # MACD signal
    if stock_data.macd > stock_data.macd_signal:
        signals.append("MACD_BULLISH")
        reasoning.append("MACD line above signal line")
    else:
        signals.append("MACD_BEARISH")
        reasoning.append("MACD line below signal line")
    
    # News sentiment analysis
    positive_news = sum(1 for item in news if item.sentiment == "POSITIVE")
    negative_news = sum(1 for item in news if item.sentiment == "NEGATIVE")
    
    if positive_news > negative_news:
        signals.append("POSITIVE_NEWS")
        reasoning.append(f"More positive news ({positive_news} positive vs {negative_news} negative)")
    elif negative_news > positive_news:
        signals.append("NEGATIVE_NEWS")
        reasoning.append(f"More negative news ({negative_news} negative vs {positive_news} positive)")
    
    # Generate final signal
    if "OVERSOLD" in signals and "BULLISH_TREND" in signals and "POSITIVE_NEWS" in signals:
        final_signal = "STRONG_BUY"
    elif "OVERBOUGHT" in signals and "BEARISH_TREND" in signals and "NEGATIVE_NEWS" in signals:
        final_signal = "STRONG_SELL"
    elif "BULLISH_TREND" in signals and "POSITIVE_NEWS" in signals:
        final_signal = "BUY"
    elif "BEARISH_TREND" in signals and "NEGATIVE_NEWS" in signals:
        final_signal = "SELL"
    else:
        final_signal = "HOLD"
        reasoning.append("Mixed signals - recommend holding")
    
    return Signal(
        ticker=ticker,
        signal=final_signal,
        signals=signals,
        reasoning=reasoning,
        generated_at=datetime.now().isoformat()
    )