'use client'

import { useState } from 'react'

interface TextInputProps {
  onTextSubmit: (text: string) => void
  loading: boolean
}

export default function TextInput({ onTextSubmit, loading }: TextInputProps) {
  const [text, setText] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (text.trim()) {
      onTextSubmit(text.trim())
      setText('') // Clear after submit
    }
  }

  const wordCount = text.trim().split(/\s+/).filter(Boolean).length

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <div className="mb-6">
        <label htmlFor="transcript-text" className="block text-sm font-semibold text-gray-700 mb-3 flex items-center gap-2">
          <svg className="w-5 h-5 text-indigo-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
          Paste your meeting transcript or text here
        </label>
        <div className="relative">
          <textarea
            id="transcript-text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Paste your meeting transcript here...&#10;&#10;Example:&#10;John: I'll prepare the report by Friday.&#10;Sarah: I can review the design mockups this week."
            className="w-full text-black px-4 py-4 border-2 border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-y min-h-[250px] text-sm leading-relaxed transition-all duration-200"
            rows={12}
            disabled={loading}
          />
          {text.trim() && (
            <div className="absolute bottom-4 right-4 bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-medium">
              {wordCount} {wordCount === 1 ? 'word' : 'words'}
            </div>
          )}
        </div>
        <div className="mt-3 flex items-center justify-between">
          <p className="text-xs text-gray-500 flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            You can paste plain text, copied from PDFs, Word documents, or any text source.
          </p>
        </div>
      </div>
      <button
        type="submit"
        disabled={loading || !text.trim()}
        className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-6 py-4 rounded-xl font-semibold hover:from-indigo-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transform hover:scale-[1.02] disabled:transform-none"
      >
        {loading ? (
          <>
            <div className="animate-spin rounded-full h-5 w-5 border-2 border-white border-t-transparent"></div>
            <span>Processing transcript...</span>
          </>
        ) : (
          <>
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span>Extract Action Items</span>
          </>
        )}
      </button>
    </form>
  )
}

