'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Calculator, MessageSquare, History, User, LogOut, TrendingUp, FileText } from 'lucide-react';
import { requireAuth, getUser, logout as authLogout } from '@/lib/auth';
import WhatsAppButton from '@/components/WhatsAppButton';
import { getUserHistory } from '@/lib/api';

export default function DashboardPage() {
  const router = useRouter();
  const [userName, setUserName] = useState('User');
  const [recentCalculations, setRecentCalculations] = useState<any[]>([]);
  const [totalCalculations, setTotalCalculations] = useState(0);
  const [totalAIQueries, setTotalAIQueries] = useState(0);

  useEffect(() => {
    // Check if user is logged in
    if (!requireAuth()) {
      return;
    }

    // Get user data from auth
    const user = getUser();
    if (user) {
      setUserName(user.name || 'User');
    }

    // Fetch real calculation history from API
    loadRecentCalculations();
  }, []);

  const loadRecentCalculations = async () => {
    try {
      const user = getUser();
      if (!user || !user.phone) {
        console.error('No user phone found');
        setRecentCalculations([]);
        return;
      }

      // Fetch real data from backend
      const response = await getUserHistory(user.phone);
      
      if (response.error) {
        console.error('Failed to load calculations:', response.error);
        setRecentCalculations([]);
        return;
      }

      if (response.data && response.data.calculations) {
        // Set total counts
        setTotalCalculations(response.data.calculations.length);
        setTotalAIQueries(response.data.queries?.length || 0);

        // Transform backend data to dashboard format (show only last 3)
        const transformed = response.data.calculations
          .slice(0, 3) // Get only the 3 most recent
          .map((calc: any) => {
            const timestamp = new Date(calc.timestamp);
            const date = timestamp.toISOString().split('T')[0];

            if (calc.type === 'PAYE') {
              return {
                id: calc.id,
                type: 'PAYE',
                income: calc.input?.income || 0,
                tax: calc.result?.tax || 0,
                date,
              };
            } else if (calc.type === 'VAT') {
              return {
                id: calc.id,
                type: 'VAT',
                amount: calc.input?.income || calc.input?.amount || 0,
                vat: calc.result?.vat || 0,
                date,
              };
            }
            return null;
          })
          .filter((calc: any) => calc !== null);

        setRecentCalculations(transformed);
      } else {
        setRecentCalculations([]);
      }
    } catch (error) {
      console.error('Error loading calculations:', error);
      setRecentCalculations([]);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="container mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <Link href="/dashboard" className="text-2xl font-bold text-blue-600 hover:text-blue-700 transition cursor-pointer">
              TaxSmart
            </Link>
            <nav className="hidden md:flex items-center gap-6">
              <Link href="/calculator" className="text-gray-600 hover:text-blue-600 transition font-medium">
                Calculator
              </Link>
              <Link href="/chat" className="text-gray-600 hover:text-blue-600 transition font-medium">
                AI Assistant
              </Link>
              <Link href="/history" className="text-gray-600 hover:text-blue-600 transition font-medium">
                History
              </Link>
              <Link href="/profile" className="text-gray-600 hover:text-blue-600 transition font-medium">
                Profile
              </Link>
            </nav>
            <div className="flex items-center gap-4">
              <span className="text-gray-700 hidden sm:block">Welcome, {userName}</span>
              <button
                onClick={() => {
                  authLogout();
                  router.push('/');
                }}
                className="flex items-center gap-2 text-gray-600 hover:text-red-600 transition"
              >
                <LogOut className="w-5 h-5" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Dashboard
          </h1>
          <p className="text-gray-600">
            Manage your tax calculations and get AI-powered tax assistance
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Calculator Card */}
          <Link
            href="/calculator"
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition group"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-blue-600 transition">
              <Calculator className="w-6 h-6 text-blue-600 group-hover:text-white transition" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Tax Calculator</h3>
            <p className="text-sm text-gray-600">Calculate PAYE, VAT, and more</p>
          </Link>

          {/* AI Assistant Card */}
          <Link
            href="/chat"
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition group"
          >
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-green-600 transition">
              <MessageSquare className="w-6 h-6 text-green-600 group-hover:text-white transition" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">AI Assistant</h3>
            <p className="text-sm text-gray-600">Ask tax questions</p>
          </Link>

          {/* History Card */}
          <Link
            href="/history"
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition group"
          >
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-purple-600 transition">
              <History className="w-6 h-6 text-purple-600 group-hover:text-white transition" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">History</h3>
            <p className="text-sm text-gray-600">View past calculations</p>
          </Link>

          {/* Profile Card */}
          <Link
            href="/profile"
            className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition group"
          >
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mb-4 group-hover:bg-orange-600 transition">
              <User className="w-6 h-6 text-orange-600 group-hover:text-white transition" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Profile</h3>
            <p className="text-sm text-gray-600">Manage your account</p>
          </Link>
        </div>

        {/* Recent Activity */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Recent Calculations */}
          <div className="lg:col-span-2 bg-white rounded-xl shadow-md p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Recent Calculations</h2>
              <Link href="/history" className="text-blue-600 hover:underline text-sm">
                View All
              </Link>
            </div>

            {recentCalculations.length === 0 ? (
              <div className="text-center py-12">
                <FileText className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                <p className="text-gray-500 mb-4">No calculations yet</p>
                <Link
                  href="/calculator"
                  className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  <Calculator className="w-5 h-5" />
                  Start Calculating
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {recentCalculations.map((calc) => (
                  <div
                    key={calc.id}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition"
                  >
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                        calc.type === 'PAYE' ? 'bg-blue-100' : 'bg-green-100'
                      }`}>
                        {calc.type === 'PAYE' ? (
                          <Calculator className="w-5 h-5 text-blue-600" />
                        ) : (
                          <TrendingUp className="w-5 h-5 text-green-600" />
                        )}
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900">{calc.type} Calculation</p>
                        <p className="text-sm text-gray-500">
                          {calc.type === 'PAYE' 
                            ? `Income: ₦${calc.income.toLocaleString()} → Tax: ₦${calc.tax.toLocaleString()}`
                            : `Amount: ₦${calc.amount.toLocaleString()} → VAT: ₦${calc.vat.toLocaleString()}`
                          }
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">{calc.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Quick Stats */}
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Quick Stats</h2>
            
            <div className="space-y-6">
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">Total Calculations</span>
                  <span className="font-bold text-2xl text-blue-600">
                    {totalCalculations}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-blue-600 h-2 rounded-full" style={{ width: totalCalculations > 0 ? '40%' : '0%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-gray-600">AI Queries</span>
                  <span className="font-bold text-2xl text-green-600">{totalAIQueries}</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div className="bg-green-600 h-2 rounded-full" style={{ width: totalAIQueries > 0 ? '40%' : '0%' }}></div>
                </div>
              </div>

              <div className="pt-4 border-t">
                <p className="text-sm text-gray-600 mb-4">
                  Get personalized tax insights by using our AI assistant
                </p>
                <Link
                  href="/chat"
                  className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-green-600 text-white py-2 rounded-lg hover:opacity-90 transition"
                >
                  <MessageSquare className="w-5 h-5" />
                  Ask AI Now
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating WhatsApp Button */}
      <WhatsAppButton 
        variant="floating" 
        message="Hi TaxSmart! I have a tax question"
      />
    </div>
  );
}
