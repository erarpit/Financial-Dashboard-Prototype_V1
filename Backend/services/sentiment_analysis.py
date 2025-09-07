from textblob import TextBlob
import logging

logger = logging.getLogger(__name__)

def analyze_sentiment(text: str):
    """Analyze sentiment of text using TextBlob"""
    try:
        if not text or text.strip() == "":
            return "NEUTRAL", 0.0
            
        analysis = TextBlob(text)
        polarity = analysis.sentiment.polarity
        
        if polarity > 0.1:
            return "POSITIVE", min(polarity * 2, 1.0)  # Scale to 0-1
        elif polarity < -0.1:
            return "NEGATIVE", min(abs(polarity) * 2, 1.0)
        else:
            return "NEUTRAL", 0.0
            
    except Exception as e:
        logger.error(f"Error in sentiment analysis: {str(e)}")
        return "NEUTRAL", 0.0