'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { CalculatorIcon, ArrowLeftIcon } from '@heroicons/react/24/outline'
import { calculatePAYE as apiCalculatePAYE, calculateVAT as apiCalculateVAT, PAYEResult as APIPAYEResult, VATResult as APIVATResult } from '@/lib/api'
import WhatsAppButton from '@/components/WhatsAppButton'
import { getUser, isAuthenticated } from '@/lib/auth'

interface PAYEResult {
  income: number
  tax: number
  net_income: number
  breakdown: {
    [key: string]: number
  }
  effective_rate?: number
}

interface VATResult {
  amount: number
  vat: number
  total: number
  rate: number
}

export default function Calculator() {
  // No auth protection - calculator is public
  // But we check if user is logged in to show personalized content
  const [user, setUser] = useState<any>(null)
  
  useEffect(() => {
    if (isAuthenticated()) {
      const userData = getUser()
      setUser(userData)
    }
  }, [])
  
  const [activeTab, setActiveTab] = useState<'paye' | 'vat'>('paye')
  const [income, setIncome] = useState('')
  const [amount, setAmount] = useState('')
  const [payeResult, setPayeResult] = useState<PAYEResult | null>(null)
  const [vatResult, setVATResult] = useState<VATResult | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  // Clear error when switching tabs
  const handleTabChange = (tab: 'paye' | 'vat') => {
    setActiveTab(tab)
    setError(null)
  }

  const calculatePAYE = async () => {
    const monthlyIncome = parseFloat(income.replace(/,/g, ''))
    if (isNaN(monthlyIncome) || monthlyIncome <= 0) {
      alert('Please enter a valid income amount')
      return
    }

    setLoading(true)
    setError(null)

    try {
      // Get user phone for saving calculation
      const userPhone = user?.phone || 'web_user';
      const response = await apiCalculatePAYE(monthlyIncome, userPhone)
      
      if (response.error) {
        setError(response.error)
        return
      }

      if (response.data) {
        const backendResult = response.data.result
        
        // Parse tax from formatted string "₦11,400.00" to number
        const taxString = (backendResult as any).tax
        const tax = parseFloat(taxString.replace(/[₦,]/g, ''))
        
        setPayeResult({
          income: monthlyIncome,
          tax: tax,
          net_income: monthlyIncome - tax,
          breakdown: (backendResult as any).breakdown,
          effective_rate: (tax / monthlyIncome) * 100
        })
      } else {
        setError('Failed to calculate PAYE tax')
      }
    } catch (err) {
      setError('Network error. Please check if backend is running at http://localhost:8000')
      console.error('PAYE calculation error:', err)
    } finally {
      setLoading(false)
    }
  }

  const calculateVAT = async () => {
    const baseAmount = parseFloat(amount.replace(/,/g, ''))
    if (isNaN(baseAmount) || baseAmount <= 0) {
      alert('Please enter a valid amount')
      return
    }

    setLoading(true)
    setError(null)

    try {
      // Get user phone for saving calculation
      const userPhone = user?.phone || 'web_user';
      const response = await apiCalculateVAT(baseAmount, userPhone)
      
      if (response.error) {
        setError(response.error)
        return
      }

      if (response.data) {
        const backendResult = response.data.result
        
        // Parse VAT from formatted string
        const vatString = (backendResult as any).tax
        const vat = parseFloat(vatString.replace(/[₦,]/g, ''))
        const rate = (backendResult as any).rate || 7.5
        
        setVATResult({
          amount: baseAmount,
          vat: vat,
          total: baseAmount + vat,
          rate: rate
        })
      } else {
        setError('Failed to calculate VAT')
      }
    } catch (err) {
      setError('Network error. Please check if backend is running at http://localhost:8000')
      console.error('VAT calculation error:', err)
    } finally {
      setLoading(false)
    }
  }

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-NG', {
      style: 'currency',
      currency: 'NGN',
      minimumFractionDigits: 2
    }).format(value)
  }

  const formatNumber = (value: string) => {
    // Remove all non-digit characters except the decimal point
    const num = value.replace(/[^\d.]/g, '')
    if (num === '' || num === '.') return ''
    
    // Check if it's a valid number
    const parsed = parseFloat(num)
    if (isNaN(parsed)) return ''
    
    // Format with thousand separators
    return parsed.toLocaleString('en-US', { maximumFractionDigits: 2 })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <nav className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link href="/dashboard" className="flex items-center text-gray-600 hover:text-primary-600 transition">
              <ArrowLeftIcon className="h-5 w-5 mr-2" />
              Back to Dashboard
            </Link>
            <div className="flex items-center">
              <CalculatorIcon className="h-8 w-8 text-primary-600" />
              <span className="ml-2 text-2xl font-bold text-gray-900">TaxSmart</span>
            </div>
            <div className="text-gray-700">
              Welcome, <span className="font-semibold">{user?.name || 'User'}</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Tax Calculator
          </h1>
          <p className="text-xl text-gray-600">
            Calculate your PAYE tax or VAT instantly
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-4 mb-8">
          <button
            onClick={() => handleTabChange('paye')}
            className={`flex-1 py-4 px-6 rounded-lg font-semibold transition-all ${
              activeTab === 'paye'
                ? 'bg-primary-600 text-white shadow-lg'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            PAYE Calculator
          </button>
          <button
            onClick={() => handleTabChange('vat')}
            className={`flex-1 py-4 px-6 rounded-lg font-semibold transition-all ${
              activeTab === 'vat'
                ? 'bg-primary-600 text-white shadow-lg'
                : 'bg-white text-gray-600 hover:bg-gray-50'
            }`}
          >
            VAT Calculator
          </button>
        </div>

        {/* PAYE Calculator */}
        {activeTab === 'paye' && (
          <div className="grid md:grid-cols-2 gap-8">
            <div className="card">
              <h2 className="text-2xl font-bold mb-6">Calculate PAYE Tax</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Monthly Gross Income (₦)
                  </label>
                  <input
                    type="text"
                    value={income}
                    onChange={(e) => setIncome(formatNumber(e.target.value))}
                    placeholder="100,000"
                    className="input-field"
                  />
                  <p className="text-sm text-gray-500 mt-2">
                    Enter your monthly salary before tax deductions
                  </p>
                </div>

                <button
                  onClick={calculatePAYE}
                  disabled={loading}
                  className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Calculating...' : 'Calculate PAYE'}
                </button>

                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <p className="text-sm text-red-900">
                      <strong>Error:</strong> {error}
                    </p>
                  </div>
                )}

                <div className="bg-primary-50 rounded-lg p-4 border border-primary-200">
                  <p className="text-sm text-primary-900">
                    <strong>Note:</strong> PAYE calculation uses Nigeria's current tax bands and rates for 2025.
                  </p>
                </div>
              </div>
            </div>

            <div className="card bg-gradient-to-br from-primary-50 to-white">
              {payeResult ? (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-700 mb-4">Tax Breakdown</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Gross Income</span>
                        <span className="font-semibold text-lg">{formatCurrency(payeResult.income)}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Total Tax</span>
                        <span className="font-semibold text-lg text-red-600">-{formatCurrency(payeResult.tax)}</span>
                      </div>
                      <div className="border-t border-primary-200 pt-3">
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-900">Net Income</span>
                          <span className="font-bold text-2xl text-primary-600">{formatCurrency(payeResult.net_income)}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold text-gray-700 mb-3">Tax by Band</h4>
                    <div className="space-y-2">
                      {Object.entries(payeResult.breakdown).map(([band, amount]) => (
                        <div key={band} className="flex justify-between items-center text-sm">
                          <span className="text-gray-600">{band}</span>
                          <span className="font-medium">{formatCurrency(amount)}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-4 border border-primary-200">
                    <p className="text-sm text-gray-600">
                      <strong>Effective Tax Rate:</strong>{' '}
                      {((payeResult.tax / payeResult.income) * 100).toFixed(2)}%
                    </p>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <CalculatorIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">
                    Enter your monthly income and click calculate to see your PAYE breakdown
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* VAT Calculator */}
        {activeTab === 'vat' && (
          <div className="grid md:grid-cols-2 gap-8">
            <div className="card">
              <h2 className="text-2xl font-bold mb-6">Calculate VAT</h2>
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Amount (₦)
                  </label>
                  <input
                    type="text"
                    value={amount}
                    onChange={(e) => setAmount(formatNumber(e.target.value))}
                    placeholder="50,000"
                    className="input-field"
                  />
                  <p className="text-sm text-gray-500 mt-2">
                    Enter the base amount before VAT
                  </p>
                </div>

                <button
                  onClick={calculateVAT}
                  disabled={loading}
                  className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? 'Calculating...' : 'Calculate VAT'}
                </button>

                {error && (
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                    <p className="text-sm text-red-900">
                      <strong>Error:</strong> {error}
                    </p>
                  </div>
                )}

                <div className="bg-secondary-50 rounded-lg p-4 border border-secondary-200">
                  <p className="text-sm text-secondary-900">
                    <strong>VAT Rate:</strong> Nigeria's current VAT rate is 7.5%
                  </p>
                </div>
              </div>
            </div>

            <div className="card bg-gradient-to-br from-secondary-50 to-white">
              {vatResult ? (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-lg font-semibold text-gray-700 mb-4">VAT Breakdown</h3>
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">Base Amount</span>
                        <span className="font-semibold text-lg">{formatCurrency(vatResult.amount)}</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-gray-600">VAT ({vatResult.rate}%)</span>
                        <span className="font-semibold text-lg text-secondary-600">+{formatCurrency(vatResult.vat)}</span>
                      </div>
                      <div className="border-t border-secondary-200 pt-3">
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-900">Total Amount</span>
                          <span className="font-bold text-2xl text-secondary-600">{formatCurrency(vatResult.total)}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white rounded-lg p-4 border border-secondary-200">
                    <h4 className="font-semibold mb-3">Quick Reference</h4>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-600">VAT on ₦10,000:</span>
                        <span className="font-medium">₦750</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">VAT on ₦50,000:</span>
                        <span className="font-medium">₦3,750</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">VAT on ₦100,000:</span>
                        <span className="font-medium">₦7,500</span>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <CalculatorIcon className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">
                    Enter an amount and click calculate to see VAT breakdown
                  </p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Additional Info */}
        <div className="mt-12 grid md:grid-cols-2 gap-8">
          <div className="card bg-primary-50 border border-primary-200">
            <h3 className="font-semibold text-lg mb-3 text-primary-900">💡 Use WhatsApp Bot</h3>
            <p className="text-sm text-primary-800 mb-4">
              Calculate taxes on the go! Send messages like "Calculate PAYE for ₦100,000" to our WhatsApp bot.
            </p>
            <WhatsAppButton 
              text="Open WhatsApp" 
              message="Hi TaxSmart! Calculate PAYE for ₦100,000"
              className="w-full"
            />
          </div>

          <div className="card bg-secondary-50 border border-secondary-200">
            <h3 className="font-semibold text-lg mb-3 text-secondary-900">📊 Want more features?</h3>
            <p className="text-sm text-secondary-800 mb-3">
              Sign up for a free account to save your calculations, view history, and download reports!
            </p>
            <Link href="/signup" className="text-secondary-700 font-semibold hover:text-secondary-800">
              Create Account →
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
