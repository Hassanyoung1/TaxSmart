// API Connection Status Component
'use client'

import { useEffect, useState } from 'react'
import { checkHealth } from '@/lib/api'

export default function ConnectionStatus() {
  const [status, setStatus] = useState<'checking' | 'connected' | 'disconnected'>('checking')

  useEffect(() => {
    async function checkConnection() {
      try {
        const response = await checkHealth()
        if (response.data?.status === 'healthy') {
          setStatus('connected')
        } else {
          setStatus('disconnected')
        }
      } catch (error) {
        setStatus('disconnected')
      }
    }

    checkConnection()
    const interval = setInterval(checkConnection, 30000) // Check every 30s

    return () => clearInterval(interval)
  }, [])

  if (status === 'checking') {
    return (
      <div className="fixed bottom-4 right-4 bg-yellow-100 border border-yellow-300 rounded-lg px-4 py-2 shadow-lg">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-yellow-500 rounded-full animate-pulse"></div>
          <span className="text-sm text-yellow-800">Checking backend...</span>
        </div>
      </div>
    )
  }

  if (status === 'disconnected') {
    return (
      <div className="fixed bottom-4 right-4 bg-red-100 border border-red-300 rounded-lg px-4 py-2 shadow-lg">
        <div className="flex items-center gap-2">
          <div className="w-2 h-2 bg-red-500 rounded-full"></div>
          <span className="text-sm text-red-800">Backend offline</span>
        </div>
        <p className="text-xs text-red-600 mt-1">Start: python3 manage.py runserver</p>
      </div>
    )
  }

  return (
    <div className="fixed bottom-4 right-4 bg-green-100 border border-green-300 rounded-lg px-4 py-2 shadow-lg">
      <div className="flex items-center gap-2">
        <div className="w-2 h-2 bg-green-500 rounded-full"></div>
        <span className="text-sm text-green-800">Backend connected</span>
      </div>
    </div>
  )
}
