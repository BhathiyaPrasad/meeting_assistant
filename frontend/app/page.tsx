'use client'

import { useState } from 'react'
import FileUpload from '@/components/FileUpload'
import TextInput from '@/components/TextInput'
import ActionItemsTable from '@/components/ActionItemsTable'
import EmailSender from '@/components/EmailSender'

export interface ActionItem {
  owner: string
  task: string
}

type InputMode = 'file' | 'text'

export default function Home() {
  const [actionItems, setActionItems] = useState<ActionItem[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [inputMode, setInputMode] = useState<InputMode>('file')
  const [fileName, setFileName] = useState<string | null>(null)

  const handleExtractFromFile = async (file: File) => {
    setLoading(true)
    setError(null)
    setActionItems([])
    setFileName(file.name)

    try {
      const formData = new FormData()
      formData.append('file', file)

      const response = await fetch('http://localhost:8000/extract', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.detail || 'Failed to extract action items')
      }

      const data = await response.json()
      setActionItems(data.actions || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
      console.error('Error extracting actions:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleExtractFromText = async (text: string) => {
    setLoading(true)
    setError(null)
    setActionItems([])

    try {
      const response = await fetch('http://localhost:8000/extract-text', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ text }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.detail || 'Failed to extract action items')
      }

      const data = await response.json()
      setActionItems(data.actions || [])
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred')
      console.error('Error extracting actions:', err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Header with gradient */}
      <div className="gradient-bg text-white py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto text-center animate-fade-in">
          <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 rounded-full mb-6 backdrop-blur-sm">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-4 tracking-tight">
            Meeting Note Assistant
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto">
            Transform your meeting transcripts and audio into structured, actionable items using AI.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3 text-sm">
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">📄 Documents</span>
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">🎤 Audio Files</span>
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">✍️ Plain Text</span>
            <span className="bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full">🤖 AI-Powered</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8">
        {/* Main Input Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8 animate-slide-up glass-effect">
          {/* Mode Toggle */}
          <div className="flex space-x-2 mb-8 bg-gradient-to-r from-indigo-50 to-purple-50 p-1.5 rounded-xl">
            <button
              onClick={() => {
                setInputMode('file')
                setError(null)
              }}
              className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                inputMode === 'file'
                  ? 'bg-white text-indigo-600 shadow-lg transform scale-105'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              Upload File
            </button>
            <button
              onClick={() => {
                setInputMode('text')
                setError(null)
              }}
              className={`flex-1 py-3 px-6 rounded-lg font-semibold transition-all duration-300 flex items-center justify-center gap-2 ${
                inputMode === 'text'
                  ? 'bg-white text-indigo-600 shadow-lg transform scale-105'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
              Paste Text
            </button>
          </div>

          {/* File Upload Mode */}
          {inputMode === 'file' && (
            <div className="animate-fade-in">
              <FileUpload onFileSelect={handleExtractFromFile} loading={loading} />
            </div>
          )}

          {/* Text Input Mode */}
          {inputMode === 'text' && (
            <div className="animate-fade-in">
              <TextInput onTextSubmit={handleExtractFromText} loading={loading} />
            </div>
          )}

          {error && (
            <div className="mt-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-lg animate-fade-in">
              <div className="flex items-center">
                <svg className="w-5 h-5 text-red-500 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <p className="text-red-800 font-medium">{error}</p>
              </div>
            </div>
          )}

          {fileName && !loading && (
            <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-lg animate-fade-in">
              <div className="flex items-center text-green-800">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <span className="text-sm font-medium">Processing: {fileName}</span>
              </div>
            </div>
          )}
        </div>

        {/* Results Section */}
        {actionItems.length > 0 && (
          <div className="space-y-6 animate-slide-up">
            <div className="bg-white rounded-2xl shadow-2xl p-8 glass-effect">
              <ActionItemsTable actionItems={actionItems} />
            </div>
            <div className="bg-white rounded-2xl shadow-2xl p-8 glass-effect">
              <EmailSender actionItems={actionItems} />
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="mt-16 py-8 text-center text-gray-600 text-sm">
        <p>Powered by AI • Transform meetings into action</p>
      </footer>
    </main>
  )
}


