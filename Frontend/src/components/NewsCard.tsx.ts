import React from 'react'
import { NewsItem } from '../types'

interface NewsCardProps {
  news: NewsItem
}

const NewsCard: React.FC<NewsCardProps> = ({ news }) => {
  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'POSITIVE':
        return 'bg-green-100 text-green-800 border-green-200'
      case 'NEGATIVE':
        return 'bg-red-100 text-red-800 border-red-200'
      default:
        return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString)
      return date.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      })
    } catch {
      return dateString
    }
  }

  return (
    <div className="border rounded-lg p-3 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start mb-2">
        <span className="text-xs font-medium text-gray-500 bg-gray-100 px-2 py-1 rounded">
          {news.source}
        </span>
        <span className={`text-xs font-medium px-2 py-1 rounded border ${getSentimentColor(news.sentiment)}`}>
          {news.sentiment} ({(news.confidence * 100).toFixed(0)}%)
        </span>
      </div>
      
      <h3 className="font-semibold text-sm mb-2 line-clamp-2">
        {news.title}
      </h3>
      
      <div className="flex justify-between items-center">
        <span className="text-xs text-gray-500">
          {formatDate(news.published_at)}
        </span>
        <a
          href={news.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-600 hover:text-blue-800 text-xs font-medium"
        >
          Read more →
        </a>
      </div>
    </div>
  )
}

export default NewsCard