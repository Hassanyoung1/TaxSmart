import Link from 'next/link'
import WhatsAppButton from '@/components/WhatsAppButton'
import { 
  CalculatorIcon, 
  ChatBubbleBottomCenterTextIcon, 
  ChartBarIcon,
  ShieldCheckIcon,
  ClockIcon,
  DevicePhoneMobileIcon,
  SparklesIcon,
  RocketLaunchIcon
} from '@heroicons/react/24/outline'

export default function Home() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      {/* Navigation */}
      <nav className="bg-white/80 backdrop-blur-xl shadow-lg sticky top-0 z-50 border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center group">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-green-600 rounded-lg blur-lg opacity-50 group-hover:opacity-75 transition"></div>
                <CalculatorIcon className="h-10 w-10 text-blue-600 relative" />
              </div>
              <span className="ml-3 text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 text-transparent bg-clip-text">TaxSmart</span>
            </div>
            <div className="hidden md:flex items-center space-x-6">
              <a href="#features" className="text-gray-700 hover:text-blue-600 transition font-medium">Features</a>
              <a href="#how-it-works" className="text-gray-700 hover:text-blue-600 transition font-medium">How It Works</a>
              <a href="#pricing" className="text-gray-700 hover:text-blue-600 transition font-medium">Pricing</a>
              <Link href="/login" className="text-gray-700 hover:text-blue-600 transition font-medium">Login</Link>
              <Link href="/signup" className="px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-full font-semibold hover:shadow-xl hover:scale-105 transition transform">
                Sign Up Free
              </Link>
              <Link href="/calculator" className="px-6 py-2.5 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-full font-semibold hover:shadow-xl hover:scale-105 transition transform">
                Try Calculator
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section with 3D Effects */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-green-600 text-white overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
          <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-4000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-32 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-flex items-center px-4 py-2 bg-white/10 backdrop-blur-lg rounded-full mb-6 border border-white/20">
                <SparklesIcon className="h-5 w-5 mr-2" />
                <span className="text-sm font-semibold">AI-Powered Tax Assistant</span>
              </div>
              
              <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight">
                Nigerian Tax
                <span className="block bg-gradient-to-r from-green-300 to-green-100 text-transparent bg-clip-text">
                  Calculations Made Simple
                </span>
              </h1>
              
              <p className="text-xl mb-8 text-blue-100 leading-relaxed">
                Calculate PAYE, VAT, and get instant tax advice from our AI assistant. 
                Available 24/7 on WhatsApp and Web. Join thousands of satisfied users!
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link href="/signup" className="group relative inline-flex items-center justify-center px-8 py-4 rounded-2xl font-bold text-lg overflow-hidden bg-white text-blue-600 shadow-2xl hover:shadow-green-500/50 transition-all transform hover:scale-105">
                  <span className="relative z-10 flex items-center">
                    Get Started Free
                    <RocketLaunchIcon className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </Link>
                
                <Link href="/calculator" className="group relative inline-flex items-center justify-center px-8 py-4 rounded-2xl font-bold text-lg overflow-hidden bg-white/10 backdrop-blur-lg border-2 border-white/30 text-white shadow-xl hover:bg-white/20 transition-all transform hover:scale-105">
                  Try Calculator
                </Link>
              </div>
              
              <div className="flex flex-wrap items-center gap-6 text-sm">
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-lg px-4 py-2 rounded-full border border-white/20">
                  <DevicePhoneMobileIcon className="h-5 w-5" />
                  <span>WhatsApp Bot</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-lg px-4 py-2 rounded-full border border-white/20">
                  <ShieldCheckIcon className="h-5 w-5" />
                  <span>100% Secure</span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 backdrop-blur-lg px-4 py-2 rounded-full border border-white/20">
                  <ClockIcon className="h-5 w-5" />
                  <span>24/7 Available</span>
                </div>
              </div>
            </div>
            
            {/* 3D Calculator Card */}
            <div className="relative perspective-1000">
              <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-blue-500 rounded-3xl blur-2xl opacity-40 animate-pulse"></div>
              
              <div className="relative bg-white/95 backdrop-blur-xl rounded-3xl shadow-2xl p-8 transform hover:scale-105 transition-all duration-300 border border-white/20">
                <div className="absolute -top-4 -right-4 bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-2 rounded-full text-sm font-bold shadow-lg">
                  ⚡ Instant Results
                </div>
                
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-xl font-bold text-gray-900">Quick PAYE Calculation</h3>
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-green-500 rounded-xl flex items-center justify-center shadow-lg">
                    <CalculatorIcon className="h-6 w-6 text-white" />
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-bold text-gray-700 mb-2">Monthly Income (₦)</label>
                    <input 
                      type="text" 
                      placeholder="100,000" 
                      className="w-full px-4 py-3 bg-gray-50 border-2 border-gray-200 rounded-xl text-gray-900 font-semibold focus:border-blue-500 focus:ring-4 focus:ring-blue-500/20 transition"
                      defaultValue="100,000"
                    />
                  </div>
                  
                  <div className="bg-gradient-to-br from-blue-50 to-green-50 rounded-2xl p-6 border-2 border-blue-100">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-sm font-semibold text-gray-600">Tax Payable</span>
                      <span className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 text-transparent bg-clip-text">₦11,400</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm font-semibold text-gray-600">Net Income</span>
                      <span className="text-xl font-bold text-gray-900">₦88,600</span>
                    </div>
                  </div>
                  
                  <Link href="/calculator" className="block w-full text-center px-6 py-4 bg-gradient-to-r from-blue-600 to-green-600 text-white rounded-xl font-bold hover:shadow-2xl hover:scale-105 transition transform">
                    See Full Breakdown →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
        
        {/* Modern Wave Divider */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
            <path d="M0 120L60 105C120 90 240 60 360 45C480 30 600 30 720 37.5C840 45 960 60 1080 67.5C1200 75 1320 75 1380 75L1440 75V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="#f9fafb"/>
          </svg>
        </div>
      </section>

      {/* Features Section with 3D Cards */}
      <section id="features" className="py-24 bg-gray-50 relative overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-green-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <div className="inline-flex items-center px-4 py-2 bg-blue-100 rounded-full mb-4">
              <SparklesIcon className="h-5 w-5 text-blue-600 mr-2" />
              <span className="text-sm font-bold text-blue-600">POWERFUL FEATURES</span>
            </div>
            <h2 className="text-5xl font-bold text-gray-900 mb-4">
              Everything You Need for
              <span className="block bg-gradient-to-r from-blue-600 to-green-600 text-transparent bg-clip-text">Tax Management</span>
            </h2>
            <p className="text-xl text-gray-600">
              Powerful features designed specifically for Nigerian taxpayers
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature Card 1 */}
            <div className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl p-8 transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-500 to-blue-600 opacity-10 rounded-bl-full"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                  <CalculatorIcon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">Instant Calculations</h3>
                <p className="text-gray-600 leading-relaxed">
                  Calculate PAYE and VAT in seconds with detailed breakdowns showing exactly how your tax is computed.
                </p>
              </div>
            </div>

            {/* Feature Card 2 */}
            <div className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl p-8 transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-500 to-green-600 opacity-10 rounded-bl-full"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                  <ChatBubbleBottomCenterTextIcon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">AI Tax Assistant</h3>
                <p className="text-gray-600 leading-relaxed">
                  Get instant answers about Nigerian tax laws from our AI-powered assistant, available 24/7 on WhatsApp.
                </p>
              </div>
            </div>

            {/* Feature Card 3 */}
            <div className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl p-8 transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-500 to-purple-600 opacity-10 rounded-bl-full"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                  <ChartBarIcon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">History & Analytics</h3>
                <p className="text-gray-600 leading-relaxed">
                  Track all your calculations, view analytics, and download reports for your records.
                </p>
              </div>
            </div>

            {/* Feature Card 4 */}
            <div className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl p-8 transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-red-500 to-red-600 opacity-10 rounded-bl-full"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-red-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                  <ShieldCheckIcon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">100% Secure</h3>
                <p className="text-gray-600 leading-relaxed">
                  Your data is encrypted and protected. We never share your information with third parties.
                </p>
              </div>
            </div>

            {/* Feature Card 5 */}
            <div className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl p-8 transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-yellow-500 to-yellow-600 opacity-10 rounded-bl-full"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-yellow-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                  <DevicePhoneMobileIcon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">WhatsApp Integration</h3>
                <p className="text-gray-600 leading-relaxed">
                  Calculate taxes right from WhatsApp. Just send a message to our bot and get instant results.
                </p>
              </div>
            </div>

            {/* Feature Card 6 */}
            <div className="group relative bg-white rounded-3xl shadow-lg hover:shadow-2xl p-8 transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-indigo-500 to-indigo-600 opacity-10 rounded-bl-full"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform">
                  <ClockIcon className="h-8 w-8 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-3 text-gray-900">Always Available</h3>
                <p className="text-gray-600 leading-relaxed">
                  Access TaxSmart anytime, anywhere. Web dashboard and WhatsApp bot available 24/7.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              How TaxSmart Works
            </h2>
            <p className="text-xl text-gray-600">
              Three simple ways to calculate your taxes
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="bg-primary-600 text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                1
              </div>
              <h3 className="text-xl font-semibold mb-3">Via Web Dashboard</h3>
              <p className="text-gray-600">
                Use our interactive web calculator for detailed breakdowns, history tracking, and downloadable reports.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-secondary-600 text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                2
              </div>
              <h3 className="text-xl font-semibold mb-3">Via WhatsApp Bot</h3>
              <p className="text-gray-600">
                Send "Calculate PAYE for ₦100,000" to our WhatsApp number and get instant results with AI explanations.
              </p>
            </div>

            <div className="text-center">
              <div className="bg-primary-600 text-white rounded-full w-16 h-16 flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                3
              </div>
              <h3 className="text-xl font-semibold mb-3">Ask AI Questions</h3>
              <p className="text-gray-600">
                Have tax questions? Ask our AI assistant anything about Nigerian tax laws and get accurate answers instantly.
              </p>
            </div>
          </div>

          <div className="mt-16 text-center">
            <Link href="/calculator" className="btn-primary text-lg px-10 py-4 inline-block">
              Try It Now - It's Free
            </Link>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Simple, Transparent Pricing
            </h2>
            <p className="text-xl text-gray-600">
              Start for free, upgrade when you need more
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="card border-2 border-gray-200">
              <h3 className="text-2xl font-bold mb-2">Free</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold">₦0</span>
                <span className="text-gray-600">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <span className="text-secondary-600 mr-2">✓</span>
                  <span>10 calculations per day</span>
                </li>
                <li className="flex items-start">
                  <span className="text-secondary-600 mr-2">✓</span>
                  <span>WhatsApp bot access</span>
                </li>
                <li className="flex items-start">
                  <span className="text-secondary-600 mr-2">✓</span>
                  <span>Basic AI tax assistant</span>
                </li>
                <li className="flex items-start">
                  <span className="text-secondary-600 mr-2">✓</span>
                  <span>7-day calculation history</span>
                </li>
              </ul>
              <Link href="/signup" className="btn-secondary w-full text-center block">
                Get Started
              </Link>
            </div>

            <div className="card border-2 border-primary-600 shadow-2xl transform scale-105">
              <div className="bg-primary-600 text-white text-sm font-semibold px-3 py-1 rounded-full inline-block mb-4">
                MOST POPULAR
              </div>
              <h3 className="text-2xl font-bold mb-2">Pro</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold">₦2,500</span>
                <span className="text-gray-600">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <span className="text-secondary-600 mr-2">✓</span>
                  <span>Unlimited calculations</span>
                </li>
                <li className="flex items-start">
                  <span className="text-secondary-600 mr-2">✓</span>
                  <span>Priority WhatsApp support</span>
                </li>
                <li className="flex items-start">
                  <span className="text-secondary-600 mr-2">✓</span>
                  <span>Advanced AI tax assistant</span>
                </li>
                <li className="flex items-start">
                  <span className="text-secondary-600 mr-2">✓</span>
                  <span>Unlimited history & analytics</span>
                </li>
                <li className="flex items-start">
                  <span className="text-secondary-600 mr-2">✓</span>
                  <span>Downloadable PDF reports</span>
                </li>
                <li className="flex items-start">
                  <span className="text-secondary-600 mr-2">✓</span>
                  <span>Tax planning tools</span>
                </li>
              </ul>
              <Link href="/signup?plan=pro" className="btn-primary w-full text-center block">
                Start Free Trial
              </Link>
            </div>

            <div className="card border-2 border-gray-200">
              <h3 className="text-2xl font-bold mb-2">Business</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold">₦10,000</span>
                <span className="text-gray-600">/month</span>
              </div>
              <ul className="space-y-3 mb-8">
                <li className="flex items-start">
                  <span className="text-secondary-600 mr-2">✓</span>
                  <span>Everything in Pro</span>
                </li>
                <li className="flex items-start">
                  <span className="text-secondary-600 mr-2">✓</span>
                  <span>Multi-user accounts</span>
                </li>
                <li className="flex items-start">
                  <span className="text-secondary-600 mr-2">✓</span>
                  <span>API access</span>
                </li>
                <li className="flex items-start">
                  <span className="text-secondary-600 mr-2">✓</span>
                  <span>Custom integrations</span>
                </li>
                <li className="flex items-start">
                  <span className="text-secondary-600 mr-2">✓</span>
                  <span>Dedicated support</span>
                </li>
                <li className="flex items-start">
                  <span className="text-secondary-600 mr-2">✓</span>
                  <span>White-label options</span>
                </li>
              </ul>
              <Link href="/contact" className="btn-secondary w-full text-center block">
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section with 3D Effect */}
      <section className="relative bg-gradient-to-br from-blue-600 via-blue-700 to-green-600 text-white py-24 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-green-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
        </div>
        
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center px-6 py-2 bg-white/20 backdrop-blur-lg rounded-full mb-6 border border-white/30">
            <span className="text-sm font-bold">🎉 Join 10,000+ Happy Users</span>
          </div>
          
          <h2 className="text-5xl font-bold mb-6 leading-tight">
            Ready to Simplify Your
            <span className="block bg-gradient-to-r from-green-300 to-green-100 text-transparent bg-clip-text">Tax Calculations?</span>
          </h2>
          
          <p className="text-2xl mb-10 text-blue-100 leading-relaxed max-w-2xl mx-auto">
            Join thousands of Nigerians who trust TaxSmart for accurate, instant tax calculations.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-8">
            <Link href="/signup" className="group relative inline-flex items-center justify-center px-10 py-5 rounded-2xl font-bold text-xl overflow-hidden bg-white text-blue-600 shadow-2xl hover:shadow-green-500/50 transition-all transform hover:scale-110">
              <span className="relative z-10 flex items-center">
                Start Free Today
                <RocketLaunchIcon className="ml-3 h-6 w-6 group-hover:translate-x-2 transition-transform" />
              </span>
            </Link>
            
            <Link href="/calculator" className="group relative inline-flex items-center justify-center px-10 py-5 rounded-2xl font-bold text-xl overflow-hidden bg-white/10 backdrop-blur-lg border-2 border-white/30 text-white shadow-xl hover:bg-white/20 transition-all transform hover:scale-110">
              Try Demo
            </Link>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-8 text-sm">
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-300" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>No Credit Card Required</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-300" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Free Forever Plan</span>
            </div>
            <div className="flex items-center gap-2">
              <svg className="w-5 h-5 text-green-300" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              <span>Setup in 30 Seconds</span>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-gray-300 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center mb-4">
                <CalculatorIcon className="h-8 w-8 text-primary-400" />
                <span className="ml-2 text-xl font-bold text-white">TaxSmart</span>
              </div>
              <p className="text-sm">
                Nigerian tax calculations made simple with AI-powered assistance.
              </p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Product</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#features" className="hover:text-white">Features</a></li>
                <li><a href="#pricing" className="hover:text-white">Pricing</a></li>
                <li><Link href="/calculator" className="hover:text-white">Calculator</Link></li>
                <li><a href="#" className="hover:text-white">WhatsApp Bot</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Company</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">About Us</a></li>
                <li><a href="#" className="hover:text-white">Contact</a></li>
                <li><a href="#" className="hover:text-white">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-white">Terms of Service</a></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-4">Connect</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#" className="hover:text-white">Twitter</a></li>
                <li><a href="#" className="hover:text-white">LinkedIn</a></li>
                <li><a href="#" className="hover:text-white">Facebook</a></li>
                <li><a href="mailto:support@taxsmart.ng" className="hover:text-white">Email Us</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-center">
            <p>&copy; 2025 TaxSmart. All rights reserved. Built with ❤️ for Nigeria.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
