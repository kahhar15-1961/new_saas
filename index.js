import React, { useState, useEffect } from 'react';
import { 
  Menu, X, Check, ChevronRight, ChevronDown, Star, 
  ArrowRight, Shield, Globe, Users, Activity, 
  CreditCard, LayoutDashboard, Settings, Box, 
  BarChart, MessageSquare, Lock, Mail, Phone, MapPin, 
  Search, Twitter, Linkedin, Facebook, LogIn, Play,
  Sun, Moon, Monitor, Server, Code, Zap, Layers,
  PieChart, Briefcase, Smile
} from 'lucide-react';

/**
 * ZiscoERP - Modern SaaS Frontend
 * Fully responsive, Dark/Light mode supported, Enterprise-grade UI.
 */

/* --- DATA & CONFIG --- */

const NAV_LINKS = [
  { id: 'product', label: 'Product', hasDropdown: false },
  { id: 'features', label: 'Features', hasDropdown: false },
  { id: 'pricing', label: 'Pricing', hasDropdown: false },
  { id: 'about', label: 'About', hasDropdown: false },
  { id: 'blog', label: 'Blog', hasDropdown: false },
  { id: 'contact', label: 'Contact', hasDropdown: false },
];

const METRICS = [
  { label: 'Active Users', value: '25k+', icon: Users },
  { label: 'Uptime Guarantee', value: '99.99%', icon: Activity },
  { label: 'Global Reach', value: '45+ Countries', icon: Globe },
  { label: 'Processed Daily', value: '$12M+', icon: CreditCard },
];

const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    monthlyPrice: 29,
    yearlyPrice: 290,
    desc: 'Perfect for small teams and startups.',
    features: ['5 Team Members', 'Basic Accounting', 'Inventory (1k items)', 'Email Support', 'Basic Analytics'],
    recommended: false,
  },
  {
    id: 'growth',
    name: 'Growth',
    monthlyPrice: 79,
    yearlyPrice: 790,
    desc: 'Scale your operations with advanced tools.',
    features: ['20 Team Members', 'Advanced Financials', 'CRM Suite', 'HR & Payroll', 'Priority 24/7 Support'],
    recommended: true,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    monthlyPrice: 199,
    yearlyPrice: 1990,
    desc: 'Full control for large organizations.',
    features: ['Unlimited Users', 'All Modules Included', 'Custom API Access', 'Dedicated Success Manager', 'SLA Guarantee'],
    recommended: false,
  },
];

const FEATURES_CATEGORIES = {
  Finance: [
    { title: 'General Ledger', desc: 'Double-entry bookkeeping automatically managed.' },
    { title: 'Invoicing', desc: 'Send professional invoices and track payments.' },
    { title: 'Expenses', desc: 'Scan receipts and automate reimbursement flows.' },
    { title: 'Tax Automation', desc: 'Calculate sales tax based on customer location.' }
  ],
  Operations: [
    { title: 'Inventory', desc: 'Real-time stock tracking across multiple warehouses.' },
    { title: 'Procurement', desc: 'Automated PO generation based on stock levels.' },
    { title: 'Manufacturing', desc: 'Bill of materials (BOM) and production scheduling.' },
    { title: 'Supply Chain', desc: 'Vendor management and performance scoring.' }
  ],
  People: [
    { title: 'Payroll', desc: 'One-click payroll processing for 50+ countries.' },
    { title: 'Recruitment', desc: 'ATS pipeline from application to onboarding.' },
    { title: 'Time Tracking', desc: 'Project-based timesheets and approval flows.' },
    { title: 'Performance', desc: '360-degree reviews and goal tracking.' }
  ]
};

const BLOG_POSTS = [
  { id: 1, title: "The Future of AI in ERP Systems", category: "Technology", date: "Oct 12, 2025", author: "Alex Rivera", readTime: "5 min" },
  { id: 2, title: "5 Signs You've Outgrown Spreadsheets", category: "Business", date: "Oct 08, 2025", author: "Sarah Wu", readTime: "4 min" },
  { id: 3, title: "Optimizing Supply Chains for Resilience", category: "Operations", date: "Sep 28, 2025", author: "David Miller", readTime: "7 min" },
];

/* --- SHARED COMPONENTS --- */

const Button = ({ children, variant = 'primary', className = '', onClick, type = 'button', disabled = false }) => {
  const baseStyle = "inline-flex items-center justify-center px-6 py-2.5 rounded-lg font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transform active:scale-95";
  
  const variants = {
    primary: "bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-500/40 focus:ring-indigo-500 border border-transparent",
    secondary: "bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700 focus:ring-indigo-500 shadow-sm",
    ghost: "text-slate-600 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20",
    outline: "border-2 border-indigo-600 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 focus:ring-indigo-500",
    white: "bg-white text-indigo-600 hover:bg-slate-50 focus:ring-white shadow-lg",
  };

  return (
    <button 
      type={type} 
      className={`${baseStyle} ${variants[variant]} ${className}`} 
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

const Badge = ({ children, color = 'indigo' }) => {
  const colors = {
    indigo: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-500/20 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-500/30',
    green: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-500/20 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-500/30',
    blue: 'bg-blue-100 text-blue-700 dark:bg-blue-500/20 dark:text-blue-300 border border-blue-200 dark:border-blue-500/30',
    orange: 'bg-orange-100 text-orange-700 dark:bg-orange-500/20 dark:text-orange-300 border border-orange-200 dark:border-orange-500/30',
  };
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold tracking-wide ${colors[color] || colors.indigo}`}>
      {children}
    </span>
  );
};

const Section = ({ className = '', children, id }) => (
  <section id={id} className={`py-20 md:py-32 ${className}`}>
    {children}
  </section>
);

const Input = ({ label, type = "text", placeholder, error }) => (
  <div className="mb-4">
    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">{label}</label>
    <input 
      type={type} 
      className={`w-full px-4 py-3 rounded-lg bg-white dark:bg-slate-800 border ${error ? 'border-red-500 ring-1 ring-red-500' : 'border-slate-300 dark:border-slate-600 focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 focus:border-indigo-500'} text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-slate-500 outline-none transition-all`}
      placeholder={placeholder}
    />
    {error && <p className="mt-1 text-xs text-red-500">{error}</p>}
  </div>
);

const Card = ({ children, className = "" }) => (
  <div className={`bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 ${className}`}>
    {children}
  </div>
);

/* --- MAIN LAYOUT COMPONENTS --- */

const Navbar = ({ activePage, navigate, theme, setTheme }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const ThemeToggle = () => (
    <div className="flex items-center bg-slate-100 dark:bg-slate-800 rounded-lg p-1 border border-slate-200 dark:border-slate-700">
      <button 
        onClick={() => setTheme('light')}
        className={`p-1.5 rounded-md transition-all ${theme === 'light' ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-300'}`}
        title="Light Mode"
      >
        <Sun className="w-4 h-4" />
      </button>
      <button 
        onClick={() => setTheme('system')}
        className={`p-1.5 rounded-md transition-all ${theme === 'system' ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-300'}`}
        title="System Preference"
      >
        <Monitor className="w-4 h-4" />
      </button>
      <button 
        onClick={() => setTheme('dark')}
        className={`p-1.5 rounded-md transition-all ${theme === 'dark' ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-slate-500 hover:text-slate-900 dark:hover:text-slate-300'}`}
        title="Dark Mode"
      >
        <Moon className="w-4 h-4" />
      </button>
    </div>
  );

  return (
    <header className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <div className="flex items-center cursor-pointer group" onClick={() => navigate('home')}>
            <div className="bg-gradient-to-br from-indigo-600 to-violet-600 p-2 rounded-lg mr-2 group-hover:shadow-lg group-hover:shadow-indigo-500/30 transition-all duration-300">
              <Box className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">ZiscoERP</span>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8 items-center">
            {NAV_LINKS.map((link) => (
              <button 
                key={link.id}
                onClick={() => navigate(link.id)}
                className={`text-sm font-medium transition-colors ${activePage === link.id ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'}`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <ThemeToggle />
            <div className="h-6 w-px bg-slate-200 dark:bg-slate-700 mx-2"></div>
            <Button variant="ghost" onClick={() => navigate('login')}>Log in</Button>
            <Button variant="primary" onClick={() => navigate('pricing')}>Start Free Trial</Button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center gap-4">
            <ThemeToggle />
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-slate-600 dark:text-slate-300 hover:text-slate-900">
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-xl py-4 px-4 flex flex-col space-y-4 animate-in slide-in-from-top-5">
          {NAV_LINKS.map((link) => (
            <button 
              key={link.id}
              onClick={() => { navigate(link.id); setMobileMenuOpen(false); }}
              className="text-left py-2 text-base font-medium text-slate-700 dark:text-slate-200 hover:text-indigo-600 dark:hover:text-indigo-400"
            >
              {link.label}
            </button>
          ))}
          <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex flex-col space-y-3">
            <Button variant="ghost" className="justify-start px-0" onClick={() => { navigate('login'); setMobileMenuOpen(false); }}>Log in</Button>
            <Button variant="primary" className="w-full" onClick={() => { navigate('pricing'); setMobileMenuOpen(false); }}>Start Free Trial</Button>
          </div>
        </div>
      )}
    </header>
  );
};

const Footer = ({ navigate }) => (
  <footer className="bg-slate-950 text-slate-400 pt-20 pb-10 border-t border-slate-900">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-16">
        <div className="col-span-2 lg:col-span-2">
          <div className="flex items-center mb-6 cursor-pointer text-white" onClick={() => navigate('home')}>
            <Box className="w-6 h-6 mr-2 text-indigo-500" />
            <span className="text-xl font-bold">ZiscoERP</span>
          </div>
          <p className="text-slate-400 text-sm mb-6 max-w-xs leading-relaxed">
            The complete operating system for modern businesses. Manage finance, people, and operations in one unified interface.
          </p>
          <div className="flex space-x-4">
            <Twitter className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />
            <Linkedin className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />
            <Facebook className="w-5 h-5 hover:text-white cursor-pointer transition-colors" />
          </div>
        </div>
        
        <div>
          <h3 className="text-white font-semibold mb-6">Product</h3>
          <ul className="space-y-3 text-sm">
            <li><button onClick={() => navigate('features')} className="hover:text-indigo-400 transition-colors">Features</button></li>
            <li><button onClick={() => navigate('pricing')} className="hover:text-indigo-400 transition-colors">Pricing</button></li>
            <li><button onClick={() => navigate('product')} className="hover:text-indigo-400 transition-colors">Integrations</button></li>
            <li><button onClick={() => navigate('product')} className="hover:text-indigo-400 transition-colors">API</button></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-6">Company</h3>
          <ul className="space-y-3 text-sm">
            <li><button onClick={() => navigate('about')} className="hover:text-indigo-400 transition-colors">About Us</button></li>
            <li><button className="hover:text-indigo-400 transition-colors">Careers</button></li>
            <li><button onClick={() => navigate('blog')} className="hover:text-indigo-400 transition-colors">Blog</button></li>
            <li><button onClick={() => navigate('contact')} className="hover:text-indigo-400 transition-colors">Contact</button></li>
          </ul>
        </div>

        <div>
          <h3 className="text-white font-semibold mb-6">Legal</h3>
          <ul className="space-y-3 text-sm">
            <li><button className="hover:text-indigo-400 transition-colors">Privacy Policy</button></li>
            <li><button className="hover:text-indigo-400 transition-colors">Terms of Service</button></li>
            <li><button className="hover:text-indigo-400 transition-colors">Cookie Policy</button></li>
          </ul>
        </div>
      </div>
      
      <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center">
        <p className="text-sm text-slate-500">© 2026 ZiscoERP Inc. All rights reserved.</p>
        <div className="flex items-center mt-4 md:mt-0 space-x-2 bg-slate-900 px-3 py-1 rounded-full border border-slate-800">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
          <span className="text-xs font-medium text-emerald-500">All Systems Operational</span>
        </div>
      </div>
    </div>
  </footer>
);

/* --- COMPONENTS FOR HOME --- */

const HomePricingSection = ({ navigate }) => {
  const [billingCycle, setBillingCycle] = useState('monthly');

  return (
    <Section className="bg-slate-50 dark:bg-slate-900/50 relative overflow-hidden">
      {/* Decorative Gradients */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
        <div className="absolute top-40 right-10 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-10 w-72 h-72 bg-purple-500/10 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <Badge color="blue">Flexible Plans</Badge>
          <h2 className="mt-6 text-3xl md:text-5xl font-bold text-slate-900 dark:text-white">Pricing that scales with you</h2>
          <p className="mt-6 text-xl text-slate-600 dark:text-slate-400">
            Start small and upgrade as you grow. No hidden fees.
          </p>
          
          {/* Toggle */}
          <div className="mt-8 inline-flex bg-white dark:bg-slate-900 p-1.5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <button 
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 ${billingCycle === 'monthly' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
            >
              Monthly
            </button>
            <button 
              onClick={() => setBillingCycle('yearly')}
              className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all duration-300 ${billingCycle === 'yearly' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
            >
              Yearly <span className="text-xs text-emerald-500 ml-1 font-bold">(-20%)</span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {PLANS.map((plan) => (
            <div 
              key={plan.id} 
              className={`relative bg-white dark:bg-slate-900 rounded-2xl p-8 transition-all duration-300 ${
                plan.recommended 
                  ? 'border-2 border-indigo-500 shadow-2xl shadow-indigo-500/10 scale-105 z-10' 
                  : 'border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700 hover:shadow-xl'
              }`}
            >
              {plan.recommended && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-gradient-to-r from-indigo-600 to-violet-600 text-white px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">Most Popular</span>
                </div>
              )}
              
              <div className="mb-6">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{plan.name}</h3>
                <p className="text-slate-500 dark:text-slate-400 text-sm mt-2">{plan.desc}</p>
              </div>

              <div className="mb-8">
                <div className="flex items-baseline">
                  <span className="text-4xl font-extrabold text-slate-900 dark:text-white">${billingCycle === 'monthly' ? plan.monthlyPrice : Math.round(plan.yearlyPrice/12)}</span>
                  <span className="text-slate-500 dark:text-slate-400 ml-2">/mo</span>
                </div>
                {billingCycle === 'yearly' && (
                  <p className="text-xs text-indigo-600 dark:text-indigo-400 mt-2 font-medium">Billed ${plan.yearlyPrice} yearly</p>
                )}
              </div>

              <Button 
                variant={plan.recommended ? 'primary' : 'outline'} 
                className="w-full mb-8"
                onClick={() => navigate('pricing')}
              >
                Choose {plan.name}
              </Button>

              <div className="space-y-4">
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">What's included</p>
                {plan.features.map((feat, i) => (
                  <li key={i} className="flex items-start text-sm text-slate-700 dark:text-slate-300 list-none">
                    <div className="mt-0.5 mr-3 flex-shrink-0 w-5 h-5 rounded-full bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                      <Check className="w-3 h-3" />
                    </div>
                    {feat}
                  </li>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
};

/* --- PAGE VIEWS --- */

const HomeView = ({ navigate }) => (
  <>
    {/* Hero Section */}
    <div className="relative overflow-hidden pt-32 pb-20 lg:pt-48 lg:pb-32 bg-white dark:bg-slate-950">
      {/* Abstract Background */}
      <div className="absolute top-0 left-0 right-0 h-[800px] bg-[radial-gradient(circle_at_50%_0%,rgba(79,70,229,0.1),transparent_70%)] dark:bg-[radial-gradient(circle_at_50%_0%,rgba(99,102,241,0.15),transparent_70%)] pointer-events-none"></div>
      <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-indigo-50/50 to-transparent dark:from-indigo-950/20 dark:to-transparent pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
          <div className="lg:col-span-6 text-center lg:text-left mb-16 lg:mb-0">
            <div className="inline-flex items-center space-x-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-full p-1 pr-4 mb-8 shadow-sm animate-fade-in-up">
              <span className="bg-indigo-600 text-white px-2 py-0.5 rounded-full text-xs font-bold">New</span>
              <span className="text-sm font-medium text-slate-600 dark:text-slate-300">AI-Powered Forecasting 2.0</span>
              <ChevronRight className="w-4 h-4 text-slate-400" />
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-slate-900 dark:text-white tracking-tight leading-tight mb-8">
              The OS for <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 dark:from-indigo-400 dark:via-purple-400 dark:to-indigo-400 bg-300% animate-gradient">modern business</span>.
            </h1>
            <p className="text-xl text-slate-600 dark:text-slate-300 leading-relaxed mb-10 max-w-2xl mx-auto lg:mx-0">
              Unify accounting, CRM, inventory, and HR into one intelligent platform. Stop juggling spreadsheets—start scaling with ZiscoERP.
            </p>
            <div className="flex flex-col sm:flex-row justify-center lg:justify-start space-y-3 sm:space-y-0 sm:space-x-4">
              <Button onClick={() => navigate('pricing')} className="px-8 py-4 text-lg">Start Free Trial</Button>
              <Button variant="secondary" onClick={() => navigate('contact')} className="px-8 py-4 text-lg group">
                <Play className="w-4 h-4 mr-2 fill-slate-600 dark:fill-slate-400 group-hover:text-indigo-600 transition-colors" /> Book a Demo
              </Button>
            </div>
            <div className="mt-8 flex items-center justify-center lg:justify-start space-x-8 text-sm text-slate-500 dark:text-slate-400">
               <div className="flex items-center"><Check className="w-4 h-4 mr-2 text-green-500" /> No credit card required</div>
               <div className="flex items-center"><Check className="w-4 h-4 mr-2 text-green-500" /> 14-day free trial</div>
            </div>
          </div>
          
          <div className="lg:col-span-6 relative perspective-1000">
            <div className="relative rounded-2xl shadow-2xl bg-slate-900 border border-slate-800 p-2 transform rotate-y-3 hover:rotate-y-0 transition-transform duration-700 group">
              {/* Screen Glare */}
              <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-tr from-white/10 to-transparent pointer-events-none rounded-2xl z-20 group-hover:opacity-50 transition-opacity"></div>
              
              {/* Mock Dashboard UI */}
              <div className="bg-slate-950 rounded-xl overflow-hidden border border-slate-800 aspect-[4/3] relative">
                {/* Header */}
                <div className="h-10 bg-slate-900 border-b border-slate-800 flex items-center px-4 justify-between">
                   <div className="flex space-x-2">
                     <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
                     <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
                     <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
                   </div>
                   <div className="flex space-x-4 text-[10px] font-mono text-slate-500">
                      <span>cpu: 12%</span>
                      <span>mem: 430mb</span>
                   </div>
                </div>
                {/* Content */}
                <div className="p-6 grid grid-cols-3 gap-4">
                   <div className="col-span-2 bg-slate-900/50 border border-slate-800 p-4 rounded-lg h-32 flex flex-col justify-between relative overflow-hidden">
                      <div className="absolute inset-0 bg-indigo-500/5"></div>
                      <div className="flex justify-between items-start relative z-10">
                        <div className="h-2 w-20 bg-slate-800 rounded"></div>
                        <div className="h-4 w-4 bg-emerald-500/20 rounded-full animate-pulse"></div>
                      </div>
                      <div className="space-y-2 relative z-10">
                        <div className="h-8 w-32 bg-slate-700 rounded"></div>
                        <div className="h-2 w-full bg-slate-800 rounded"></div>
                      </div>
                   </div>
                   <div className="col-span-1 bg-slate-900/50 border border-slate-800 p-4 rounded-lg h-32 flex items-center justify-center">
                     <div className="w-16 h-16 rounded-full border-4 border-indigo-500/30 border-t-indigo-500 animate-spin-slow"></div>
                   </div>
                   <div className="col-span-1 bg-slate-900/50 border border-slate-800 p-4 rounded-lg h-32"></div>
                   <div className="col-span-2 bg-slate-900/50 border border-slate-800 p-4 rounded-lg h-32 flex items-end justify-between gap-2 px-6 pb-0 pt-6">
                      {[40, 70, 45, 90, 60, 80].map((h, i) => (
                          <div key={i} style={{ height: `${h}%` }} className="w-full bg-gradient-to-t from-indigo-600 to-indigo-400/50 rounded-t-sm opacity-80 hover:opacity-100 transition-opacity"></div>
                      ))}
                   </div>
                </div>
                
                {/* Floating Widget */}
                <div className="absolute bottom-6 right-6 bg-slate-800/90 backdrop-blur-md px-4 py-3 rounded-xl shadow-2xl border border-slate-700 flex items-center gap-4 animate-bounce-slow hover:scale-105 transition-transform cursor-default">
                  <div className="w-10 h-10 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                    <ArrowRight className="w-5 h-5 -rotate-45" />
                  </div>
                  <div>
                    <p className="text-xs text-slate-400 font-medium uppercase">Total Revenue</p>
                    <p className="font-bold text-white text-lg">$84,230.50</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    {/* Logos Section */}
    <div className="bg-white dark:bg-slate-950 py-12 border-y border-slate-100 dark:border-slate-900">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-xs font-bold text-slate-500 dark:text-slate-500 uppercase tracking-widest mb-8">Trusted by 2,000+ fast-moving teams</p>
        <div className="flex flex-wrap justify-center items-center gap-10 md:gap-20 opacity-40 dark:opacity-30 grayscale hover:grayscale-0 transition-all duration-500">
          {[1,2,3,4,5].map(i => (
            <div key={i} className="flex items-center space-x-2 group cursor-default">
              <div className={`h-8 w-8 rounded-lg bg-slate-800 group-hover:bg-indigo-600 transition-colors`}></div>
              <span className="text-xl font-bold text-slate-800 dark:text-slate-200 group-hover:text-indigo-600 dark:group-hover:text-white transition-colors">BRAND</span>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* Features Grid */}
    <Section className="bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <Badge>Features</Badge>
          <h2 className="mt-6 text-3xl md:text-5xl font-bold text-slate-900 dark:text-white">Unified power for every department</h2>
          <p className="mt-6 text-xl text-slate-600 dark:text-slate-400">Break down silos. ZiscoERP connects your data, workflows, and people.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { icon: BarChart, title: "Smart Accounting", desc: "Automate bookkeeping, expenses, and financial reporting with real-time accuracy." },
            { icon: Users, title: "HR & Payroll", desc: "Manage employee lifecycles, benefits, and run payroll in minutes, not days." },
            { icon: Box, title: "Inventory Management", desc: "Track stock levels, manage warehouses, and forecast demand with AI." },
            { icon: MessageSquare, title: "Integrated CRM", desc: "Track leads, manage pipelines, and support customers without leaving the app." },
            { icon: Lock, title: "Bank-Grade Security", desc: "Enterprise-level encryption, role-based access, and automated backups." },
            { icon: LayoutDashboard, title: "Custom Dashboards", desc: "Build reports that matter to you with our drag-and-drop analytics builder." },
          ].map((f, i) => (
            <Card key={i} className="p-8 group hover:-translate-y-1 hover:border-indigo-200 dark:hover:border-indigo-900">
              <div className="w-14 h-14 rounded-2xl bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:rotate-3 transition-transform duration-300">
                <f.icon className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">{f.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 leading-relaxed">{f.desc}</p>
            </Card>
          ))}
        </div>
      </div>
    </Section>

    {/* NEW PRICING SECTION ON HOME */}
    <HomePricingSection navigate={navigate} />

    {/* Metrics Strip */}
    <div className="bg-slate-900 dark:bg-black py-24 text-white border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-x divide-slate-800/50">
          {METRICS.map((m, idx) => (
            <div key={idx} className="p-4">
              <m.icon className="w-8 h-8 mx-auto text-indigo-400 mb-4 opacity-80" />
              <div className="text-4xl font-extrabold mb-2 tracking-tight">{m.value}</div>
              <div className="text-slate-400 text-sm font-medium uppercase tracking-wider">{m.label}</div>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* CTA Banner */}
    <div className="relative py-24 bg-indigo-600 overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-white/10 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-purple-500/30 rounded-full blur-3xl"></div>
      
      <div className="max-w-5xl mx-auto px-4 text-center relative z-10">
        <h2 className="text-3xl md:text-5xl font-bold text-white mb-8">Start managing your business effectively</h2>
        <p className="text-indigo-100 text-xl mb-10 max-w-2xl mx-auto">Join thousands of companies who switched to ZiscoERP for better visibility and control.</p>
        <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button variant="white" onClick={() => navigate('pricing')} className="px-10 py-4 text-lg font-bold hover:scale-105 transform transition-transform">Get Started Free</Button>
            <button onClick={() => navigate('contact')} className="px-10 py-4 text-lg font-bold text-white border border-indigo-400 rounded-lg hover:bg-indigo-700 transition-colors">Talk to Sales</button>
        </div>
      </div>
    </div>
  </>
);

const ProductView = ({ navigate }) => (
    <div className="pt-24 pb-16 bg-white dark:bg-slate-950 min-h-screen">
        <Section className="bg-slate-50 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
            <div className="max-w-7xl mx-auto px-4 text-center">
                <Badge color="blue">Platform Overview</Badge>
                <h1 className="mt-6 text-4xl md:text-6xl font-bold text-slate-900 dark:text-white mb-6">Built for scale, designed for humans.</h1>
                <p className="text-xl text-slate-600 dark:text-slate-300 max-w-3xl mx-auto">
                    ZiscoERP isn't just a database. It's a proactive operating system that helps you find efficiencies you didn't know existed.
                </p>
            </div>
        </Section>

        <div className="max-w-7xl mx-auto px-4 py-20">
            {/* Alternating Feature Blocks */}
            {[
                { 
                    title: "Automated Financials", 
                    desc: "Close your books 5x faster. Our AI reconciliation engine matches transactions automatically, flagging only anomalies for human review.",
                    icon: PieChart,
                    imagePlace: "bg-indigo-100 dark:bg-indigo-900/20"
                },
                { 
                    title: "Supply Chain Intelligence", 
                    desc: "Predict stockouts before they happen. ZiscoERP analyzes seasonal trends and lead times to suggest optimal reorder points.",
                    icon: Layers,
                    imagePlace: "bg-emerald-100 dark:bg-emerald-900/20"
                },
                { 
                    title: "Developer API", 
                    desc: "Extend the platform with our robust GraphQL API. Build custom workflows, connect legacy systems, and automate everything.",
                    icon: Code,
                    imagePlace: "bg-purple-100 dark:bg-purple-900/20"
                }
            ].map((item, i) => (
                <div key={i} className={`flex flex-col md:flex-row items-center gap-12 mb-24 ${i % 2 === 1 ? 'md:flex-row-reverse' : ''}`}>
                    <div className="flex-1">
                        <div className="w-12 h-12 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center mb-6 text-indigo-600 dark:text-indigo-400">
                            <item.icon className="w-6 h-6" />
                        </div>
                        <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">{item.title}</h2>
                        <p className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-6">{item.desc}</p>
                        <Button variant="outline" className="text-sm">Learn more</Button>
                    </div>
                    <div className={`flex-1 h-80 w-full rounded-2xl ${item.imagePlace} border border-slate-200 dark:border-slate-800 flex items-center justify-center relative overflow-hidden group`}>
                         <div className="absolute inset-0 bg-grid-slate-200/50 dark:bg-grid-slate-700/20 [mask-image:linear-gradient(0deg,white,transparent)]"></div>
                         <div className="bg-white dark:bg-slate-900 p-6 rounded-xl shadow-lg border border-slate-200 dark:border-slate-700 w-2/3 h-2/3 flex flex-col gap-3 group-hover:scale-105 transition-transform duration-500">
                             <div className="h-4 w-1/3 bg-slate-200 dark:bg-slate-700 rounded"></div>
                             <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded"></div>
                             <div className="h-2 w-full bg-slate-100 dark:bg-slate-800 rounded"></div>
                             <div className="flex-1 bg-slate-50 dark:bg-slate-800/50 rounded mt-2 border border-dashed border-slate-200 dark:border-slate-700"></div>
                         </div>
                    </div>
                </div>
            ))}
        </div>
    </div>
);

const AboutView = () => (
    <div className="pt-24 pb-16 bg-white dark:bg-slate-950 min-h-screen">
        <div className="text-center max-w-4xl mx-auto px-4 py-16">
            <h1 className="text-5xl font-bold text-slate-900 dark:text-white mb-8">We're building the nervous system of the global economy.</h1>
            <p className="text-xl text-slate-600 dark:text-slate-300">
                Founded in 2024, ZiscoERP started with a simple mission: make enterprise-grade tools accessible to everyone, not just the Fortune 500.
            </p>
        </div>

        <div className="max-w-7xl mx-auto px-4 mb-24">
            <div className="grid md:grid-cols-3 gap-8 text-center">
                 {[
                    { label: "Team Members", val: "120+" },
                    { label: "Headquarters", val: "San Francisco" },
                    { label: "Funding Raised", val: "$45M" },
                 ].map((stat, i) => (
                     <Card key={i} className="p-8 bg-slate-50 dark:bg-slate-900 border-none">
                         <div className="text-4xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">{stat.val}</div>
                         <div className="text-slate-600 dark:text-slate-400 font-medium">{stat.label}</div>
                     </Card>
                 ))}
            </div>
        </div>

        <Section className="bg-slate-50 dark:bg-slate-900/50">
            <div className="max-w-7xl mx-auto px-4">
                <h2 className="text-3xl font-bold text-center text-slate-900 dark:text-white mb-16">Our Leadership</h2>
                <div className="grid md:grid-cols-4 gap-8">
                    {[1,2,3,4].map((member) => (
                        <div key={member} className="text-center group">
                            <div className="w-32 h-32 mx-auto bg-slate-200 dark:bg-slate-700 rounded-full mb-4 overflow-hidden relative">
                                <div className="absolute inset-0 bg-indigo-500/0 group-hover:bg-indigo-500/20 transition-colors"></div>
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Alex Johnson</h3>
                            <p className="text-indigo-600 dark:text-indigo-400 text-sm mb-2">Co-Founder & CEO</p>
                            <p className="text-slate-500 dark:text-slate-400 text-sm">Ex-Google, Ex-Stripe. Passionate about systems design.</p>
                        </div>
                    ))}
                </div>
            </div>
        </Section>
        
        <div className="max-w-4xl mx-auto px-4 py-20 text-center">
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">Our Values</h2>
            <div className="grid md:grid-cols-2 gap-8 text-left">
                {[
                    { title: "Transparency by Default", desc: "We share information freely. We believe that informed people make better decisions." },
                    { title: "Obsess over Customers", desc: "We don't build features for the sake of it. We solve real problems for real people." },
                    { title: "Ship Fast, Fix Faster", desc: "Perfection is the enemy of progress. We iterate rapidly based on feedback." },
                    { title: "Win Together", desc: "ERP is a team sport. We succeed when our customers and partners succeed." }
                ].map((val, i) => (
                    <div key={i} className="flex gap-4">
                        <div className="mt-1 w-2 h-2 rounded-full bg-indigo-500 shrink-0"></div>
                        <div>
                            <h4 className="font-bold text-slate-900 dark:text-white">{val.title}</h4>
                            <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">{val.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </div>
);

const FeaturesView = () => {
  const [activeTab, setActiveTab] = useState('Finance');

  return (
    <div className="pt-24 pb-16 bg-white dark:bg-slate-950 min-h-screen">
      {/* Header */}
      <div className="bg-slate-900 dark:bg-black text-white py-24 mb-16 relative overflow-hidden">
        <div className="absolute inset-0 bg-indigo-600/20 blur-3xl rounded-full scale-150 translate-x-1/2 translate-y-1/2"></div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <Badge color="indigo">Modules</Badge>
          <h1 className="text-4xl md:text-5xl font-bold mt-6 mb-6">Powerful Modules for Every Team</h1>
          <p className="text-xl text-slate-300 max-w-2xl mx-auto">Explore the tools that will drive your business forward.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {Object.keys(FEATURES_CATEGORIES).map(cat => (
            <button
              key={cat}
              onClick={() => setActiveTab(cat)}
              className={`px-8 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${activeTab === cat ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30' : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-700'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="grid md:grid-cols-2 gap-16 items-center mb-24 animate-fade-in">
          <div>
            <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-8">{activeTab} Suite</h2>
            <div className="space-y-6">
              {FEATURES_CATEGORIES[activeTab].map((item, idx) => (
                <div key={idx} className="flex items-start p-4 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-900 transition-colors">
                  <div className="mt-1 min-w-[32px] w-8 h-8 rounded-full bg-emerald-100 dark:bg-emerald-900/30 text-emerald-600 dark:text-emerald-400 flex items-center justify-center mr-4">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900 dark:text-white text-lg">{item.title}</h3>
                    <p className="text-slate-600 dark:text-slate-400 mt-1">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-slate-100 dark:bg-slate-900 rounded-3xl p-8 aspect-square flex items-center justify-center border border-slate-200 dark:border-slate-800 shadow-inner relative overflow-hidden">
             <div className="absolute inset-0 bg-[radial-gradient(circle_at_100%_0%,rgba(99,102,241,0.1),transparent_50%)]"></div>
             <div className="w-full max-w-sm bg-white dark:bg-slate-950 rounded-xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6">
                <div className="flex items-center justify-between mb-6">
                   <h4 className="font-bold text-slate-900 dark:text-white">{activeTab} Overview</h4>
                   <MoreDots />
                </div>
                <div className="space-y-4">
                   <div className="h-24 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg border border-indigo-100 dark:border-indigo-500/10 flex items-center justify-center">
                      <PieChart className="w-8 h-8 text-indigo-500" />
                   </div>
                   <div className="h-4 w-2/3 bg-slate-100 dark:bg-slate-800 rounded"></div>
                   <div className="h-4 w-1/2 bg-slate-100 dark:bg-slate-800 rounded"></div>
                </div>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const PricingView = ({ navigate, setPlan, setBilling }) => {
  const [billingCycle, setLocalBilling] = useState('monthly');
  
  const handleSelectPlan = (plan) => {
    setPlan(plan);
    setBilling(billingCycle);
    navigate('package-preview');
  };

  return (
    <div className="pt-32 pb-24 bg-slate-50 dark:bg-slate-950 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mb-6">Simple, transparent pricing</h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 mb-10">Choose the plan that fits your business size needs.</p>
          
          {/* Toggle */}
          <div className="inline-flex bg-white dark:bg-slate-900 p-1.5 rounded-xl border border-slate-200 dark:border-slate-800 shadow-sm">
            <button 
              onClick={() => setLocalBilling('monthly')}
              className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${billingCycle === 'monthly' ? 'bg-indigo-600 text-white shadow' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
            >
              Monthly
            </button>
            <button 
              onClick={() => setLocalBilling('yearly')}
              className={`px-6 py-2.5 rounded-lg text-sm font-medium transition-all ${billingCycle === 'yearly' ? 'bg-indigo-600 text-white shadow' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'}`}
            >
              Yearly <span className="text-xs text-emerald-400 ml-1 font-bold">(-20%)</span>
            </button>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {PLANS.map((plan) => (
            <Card key={plan.id} className={`relative p-8 ${plan.recommended ? 'border-indigo-500 ring-2 ring-indigo-500/20 scale-105 z-10' : ''}`}>
              {plan.recommended && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <span className="bg-indigo-600 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-lg">Most Popular</span>
                </div>
              )}
              <h3 className="text-xl font-bold text-slate-900 dark:text-white">{plan.name}</h3>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-2 h-10">{plan.desc}</p>
              <div className="my-8">
                <span className="text-4xl font-extrabold text-slate-900 dark:text-white">${billingCycle === 'monthly' ? plan.monthlyPrice : Math.round(plan.yearlyPrice/12)}</span>
                <span className="text-slate-500 dark:text-slate-400">/mo</span>
                {billingCycle === 'yearly' && <p className="text-xs text-indigo-600 dark:text-indigo-400 mt-2 font-medium">Billed ${plan.yearlyPrice} yearly</p>}
              </div>
              <Button 
                variant={plan.recommended ? 'primary' : 'outline'} 
                className="w-full mb-8"
                onClick={() => handleSelectPlan(plan)}
              >
                Choose {plan.name}
              </Button>
              <ul className="space-y-4">
                {plan.features.map((feat, i) => (
                  <li key={i} className="flex items-start text-sm text-slate-700 dark:text-slate-300">
                    <Check className="w-5 h-5 text-emerald-500 mr-3 shrink-0" /> {feat}
                  </li>
                ))}
              </ul>
            </Card>
          ))}
        </div>

        {/* FAQ */}
        <div className="mt-24 max-w-3xl mx-auto">
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white mb-10 text-center">Frequently Asked Questions</h3>
          <div className="space-y-4">
            {[
              { q: "Can I switch plans later?", a: "Yes, you can upgrade or downgrade your plan at any time from the billing settings. Changes take effect immediately." },
              { q: "Is there a long-term contract?", a: "No, ZiscoERP is pay-as-you-go. You can cancel monthly plans anytime without penalty." },
              { q: "How secure is my data?", a: "We use bank-grade AES-256 encryption for data at rest and in transit. We are SOC 2 Type II compliant." },
            ].map((item, i) => (
              <div key={i} className="bg-white dark:bg-slate-900 rounded-xl border border-slate-200 dark:border-slate-800 p-6 hover:border-indigo-300 dark:hover:border-indigo-700 transition-colors">
                <h4 className="font-bold text-slate-900 dark:text-white mb-2">{item.q}</h4>
                <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const PackagePreviewView = ({ plan, billing, navigate }) => {
  if (!plan) return <div className="pt-32 text-center text-slate-600 dark:text-slate-400">Please select a plan first.</div>;

  return (
    <div className="pt-32 pb-16 bg-white dark:bg-slate-950 min-h-screen">
      <div className="max-w-4xl mx-auto px-4">
        <button onClick={() => navigate('pricing')} className="text-slate-500 dark:text-slate-400 hover:text-indigo-600 dark:hover:text-indigo-400 mb-6 flex items-center text-sm font-medium transition-colors">
          <ArrowRight className="w-4 h-4 rotate-180 mr-2" /> Back to pricing
        </button>

        <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 overflow-hidden">
          <div className="bg-slate-50 dark:bg-slate-800/50 p-8 border-b border-slate-200 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center">
            <div>
              <div className="flex items-center gap-3 mb-2">
                 <Badge color="indigo">Selected Package</Badge>
                 <span className="text-slate-400 text-sm">Step 1 of 2</span>
              </div>
              <h1 className="text-3xl font-bold text-slate-900 dark:text-white mt-2">{plan.name} Plan</h1>
              <p className="text-slate-600 dark:text-slate-400 mt-1">{plan.desc}</p>
            </div>
            <div className="mt-6 md:mt-0 text-right bg-white dark:bg-slate-900 px-6 py-4 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm">
              <p className="text-3xl font-bold text-indigo-600 dark:text-indigo-400">
                ${billing === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice}
                <span className="text-lg text-slate-500 dark:text-slate-500 font-normal">/{billing === 'monthly' ? 'mo' : 'yr'}</span>
              </p>
            </div>
          </div>

          <div className="p-8">
            <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-6">What's included in your package:</h3>
            <div className="grid md:grid-cols-2 gap-4 mb-10">
              {plan.features.map((f, i) => (
                <div key={i} className="flex items-center p-3 bg-slate-50 dark:bg-slate-800/50 rounded-lg border border-transparent hover:border-slate-200 dark:hover:border-slate-700 transition-colors">
                  <div className="w-6 h-6 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center text-emerald-600 dark:text-emerald-400 mr-3">
                    <Check className="w-3 h-3" />
                  </div>
                  <span className="text-slate-700 dark:text-slate-300 font-medium">{f}</span>
                </div>
              ))}
            </div>

            <div className="border-t border-slate-100 dark:border-slate-800 pt-8 mb-8">
              <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-4">Recommended Add-ons</h3>
              <div className="space-y-3">
                <label className="flex items-start p-4 border border-slate-200 dark:border-slate-700 rounded-xl cursor-pointer hover:border-indigo-400 dark:hover:border-indigo-500 transition-colors bg-white dark:bg-slate-900">
                  <input type="checkbox" className="mt-1 w-5 h-5 text-indigo-600 rounded focus:ring-indigo-500 border-slate-300 dark:border-slate-600 dark:bg-slate-800" />
                  <div className="ml-4 flex-1">
                    <div className="flex justify-between">
                      <span className="font-bold text-slate-900 dark:text-white">Priority Onboarding</span>
                      <span className="font-bold text-indigo-600 dark:text-indigo-400">+$199</span>
                    </div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">2-hour personal setup call with an implementation specialist to migrate your data.</p>
                  </div>
                </label>
              </div>
            </div>

            <div className="flex justify-end">
              <Button onClick={() => navigate('checkout')} className="w-full md:w-auto px-8 py-3 text-lg">
                Proceed to Checkout <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const CheckoutView = ({ plan, billing, navigate }) => {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  if (!plan) return <div className="pt-32 text-center text-slate-600 dark:text-slate-400">Please select a plan first.</div>;

  const handleNext = () => {
    setLoading(true);
    // Simulate validation/api call
    setTimeout(() => {
      setLoading(false);
      setStep(step + 1);
    }, 800);
  };

  const Steps = () => (
    <div className="flex items-center justify-center mb-12">
      {[1, 2, 3].map((s) => (
        <React.Fragment key={s}>
          <div className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm transition-colors duration-300 ${step >= s ? 'bg-indigo-600 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-500 dark:text-slate-400'}`}>
            {step > s ? <Check className="w-4 h-4" /> : s}
          </div>
          {s < 3 && <div className={`w-16 h-1 mx-2 ${step > s ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-slate-800'}`}></div>}
        </React.Fragment>
      ))}
    </div>
  );

  return (
    <div className="pt-24 pb-20 bg-slate-50 dark:bg-slate-950 min-h-screen">
      <div className="max-w-6xl mx-auto px-4">
        <Steps />
        
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-8">
              {step === 1 && (
                <div className="space-y-6 animate-fade-in">
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-4">Account Information</h2>
                  <div className="grid md:grid-cols-2 gap-4">
                    <Input label="First Name" placeholder="Jane" />
                    <Input label="Last Name" placeholder="Doe" />
                  </div>
                  <Input label="Work Email" type="email" placeholder="jane@company.com" />
                  <Input label="Company Name" placeholder="Acme Inc." />
                  <Input label="Password" type="password" placeholder="Create a secure password" />
                  <Button onClick={handleNext} disabled={loading} className="w-full mt-4">
                    {loading ? 'Validating...' : 'Continue to Billing'}
                  </Button>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6 animate-fade-in">
                  <h2 className="text-2xl font-bold text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-4">Billing Details</h2>
                  <Input label="Cardholder Name" placeholder="Jane Doe" />
                  <div className="relative">
                    <Input label="Card Number" placeholder="0000 0000 0000 0000" />
                    <CreditCard className="absolute right-3 top-9 text-slate-400 w-5 h-5" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <Input label="Expiry Date" placeholder="MM/YY" />
                    <Input label="CVC" placeholder="123" />
                  </div>
                  <div className="bg-slate-50 dark:bg-slate-800 p-4 rounded-lg flex items-start gap-3 border border-slate-200 dark:border-slate-700">
                    <input type="checkbox" className="mt-1 bg-white dark:bg-slate-700 border-slate-300 dark:border-slate-600 rounded" />
                    <p className="text-sm text-slate-600 dark:text-slate-300">I agree to the Terms of Service. I understand my subscription will renew automatically.</p>
                  </div>
                  <div className="flex gap-4">
                    <Button variant="secondary" onClick={() => setStep(1)} className="w-1/2">Back</Button>
                    <Button onClick={handleNext} disabled={loading} className="w-1/2">
                      {loading ? 'Processing...' : `Pay $${billing === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice}`}
                    </Button>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="text-center py-12 animate-fade-in">
                  <div className="w-20 h-20 bg-green-100 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check className="w-10 h-10" />
                  </div>
                  <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Welcome to ZiscoERP!</h2>
                  <p className="text-slate-600 dark:text-slate-400 mb-8">Your account has been created successfully. Check your email for login details.</p>
                  <Button onClick={() => navigate('home')} className="px-8">Go to Dashboard</Button>
                </div>
              )}
            </div>
          </div>

          {/* Sidebar Summary */}
          {step < 3 && (
            <div className="lg:col-span-1">
              <div className="bg-white dark:bg-slate-900 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-800 p-6 sticky top-24">
                <h3 className="font-bold text-lg text-slate-900 dark:text-white mb-4">Order Summary</h3>
                <div className="flex justify-between items-center py-3 border-b border-slate-100 dark:border-slate-800">
                  <div>
                    <p className="font-medium text-slate-900 dark:text-white">{plan.name} Plan</p>
                    <p className="text-xs text-slate-500 dark:text-slate-400 capitalize">{billing} billing</p>
                  </div>
                  <span className="font-medium text-slate-700 dark:text-slate-300">${billing === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-slate-100 dark:border-slate-800">
                  <span className="text-slate-600 dark:text-slate-400">Tax (estimated)</span>
                  <span className="font-medium text-slate-700 dark:text-slate-300">$0.00</span>
                </div>
                <div className="flex justify-between items-center pt-4 mb-6">
                  <span className="font-bold text-lg text-slate-900 dark:text-white">Total</span>
                  <span className="font-bold text-xl text-indigo-600 dark:text-indigo-400">${billing === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice}</span>
                </div>
                
                <div className="bg-slate-50 dark:bg-slate-800 rounded-lg p-4 space-y-3 border border-slate-100 dark:border-slate-700">
                   <div className="flex items-center text-xs text-slate-500 dark:text-slate-400">
                     <Shield className="w-4 h-4 mr-2 text-emerald-500" /> SSL Secure Payment
                   </div>
                   <div className="flex items-center text-xs text-slate-500 dark:text-slate-400">
                     <Star className="w-4 h-4 mr-2 text-amber-500" /> 30-Day Money Back Guarantee
                   </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

const BlogView = ({ navigate }) => (
  <div className="pt-24 pb-16 bg-white dark:bg-slate-950 min-h-screen">
    <div className="bg-slate-50 dark:bg-slate-900 py-16 mb-12 border-b border-slate-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <Badge color="blue">Blog</Badge>
        <h1 className="text-4xl font-bold text-slate-900 dark:text-white mt-4 mb-4">Resources & Insights</h1>
        <p className="text-slate-600 dark:text-slate-400 max-w-xl mx-auto mb-8">Latest news, tips, and best practices for modern management.</p>
        <div className="max-w-xl mx-auto relative">
          <input type="text" placeholder="Search articles..." className="w-full px-6 py-4 pl-12 rounded-full border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white shadow-sm focus:ring-2 focus:ring-indigo-500 outline-none transition-all" />
          <Search className="absolute left-4 top-4.5 text-slate-400 w-5 h-5" />
        </div>
      </div>
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid md:grid-cols-3 gap-8">
        {BLOG_POSTS.map((post) => (
           <Card key={post.id} className="group cursor-pointer overflow-hidden border-0 shadow-md">
             <div className="bg-slate-200 dark:bg-slate-800 h-52 overflow-hidden relative">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent z-10"></div>
                {/* Placeholder pattern */}
                <div className="w-full h-full bg-slate-300 dark:bg-slate-700 group-hover:scale-105 transition-transform duration-700"></div>
                <div className="absolute top-4 left-4 z-20">
                     <Badge color="white">{post.category}</Badge>
                </div>
             </div>
             <div className="p-6">
                <div className="flex items-center gap-2 mb-3 text-xs text-slate-500 dark:text-slate-400">
                    <span>{post.readTime} read</span>
                    <span>•</span>
                    <span>{post.date}</span>
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-2">{post.title}</h3>
                <p className="text-slate-600 dark:text-slate-400 text-sm mb-4 line-clamp-3">Learn how modern ERP systems are evolving to meet the demands of a remote-first workforce with AI and automation...</p>
                <div className="flex items-center pt-4 border-t border-slate-100 dark:border-slate-800">
                    <div className="w-8 h-8 rounded-full bg-slate-200 dark:bg-slate-700 mr-2"></div>
                    <span className="text-sm font-medium text-slate-900 dark:text-white">{post.author}</span>
                </div>
             </div>
           </Card>
        ))}
      </div>
    </div>
  </div>
);

const ContactView = () => (
  <div className="pt-24 pb-16 bg-white dark:bg-slate-950 min-h-screen">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid lg:grid-cols-2 gap-16">
        <div>
          <Badge color="orange">Contact Us</Badge>
          <h1 className="text-4xl md:text-5xl font-bold text-slate-900 dark:text-white mt-4 mb-6">Let's start a conversation</h1>
          <p className="text-lg text-slate-600 dark:text-slate-300 mb-8">Whether you have questions about features, pricing, or need a custom demo, our team is ready to help.</p>
          
          <div className="space-y-8">
            <div className="flex items-start">
              <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 mr-4 shrink-0">
                <Mail className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold text-slate-900 dark:text-white text-lg">Sales & Support</p>
                <p className="text-slate-600 dark:text-slate-400 mb-1">We typically reply within 2 hours.</p>
                <a href="#" className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline">sales@ziscoerp.com</a>
              </div>
            </div>
            <div className="flex items-start">
               <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 mr-4 shrink-0">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold text-slate-900 dark:text-white text-lg">Phone</p>
                <p className="text-slate-600 dark:text-slate-400 mb-1">Mon-Fri from 8am to 5pm.</p>
                <a href="#" className="text-indigo-600 dark:text-indigo-400 font-medium hover:underline">+1 (555) 123-4567</a>
              </div>
            </div>
            <div className="flex items-start">
               <div className="w-12 h-12 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 mr-4 shrink-0">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <p className="font-bold text-slate-900 dark:text-white text-lg">Headquarters</p>
                <p className="text-slate-600 dark:text-slate-400">100 Innovation Dr, Tech City, CA 94000</p>
              </div>
            </div>
          </div>
        </div>
        
        <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-2xl border border-slate-200 dark:border-slate-800 p-8 md:p-10">
          <h3 className="text-2xl font-bold mb-6 text-slate-900 dark:text-white">Send us a message</h3>
          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <Input label="First Name" placeholder="John" />
              <Input label="Last Name" placeholder="Doe" />
            </div>
            <Input label="Email" type="email" placeholder="john@company.com" />
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">Message</label>
              <textarea className="w-full px-4 py-3 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 focus:ring-2 focus:ring-indigo-500 text-slate-900 dark:text-white outline-none h-32 transition-all placeholder-slate-400" placeholder="How can we help?"></textarea>
            </div>
            <Button className="w-full py-4 text-lg">Send Message</Button>
          </form>
        </div>
      </div>
    </div>
  </div>
);

const LoginView = ({ navigate }) => (
  <div className="min-h-screen flex items-center justify-center bg-slate-50 dark:bg-slate-950 px-4">
    <div className="max-w-md w-full bg-white dark:bg-slate-900 rounded-2xl shadow-xl border border-slate-200 dark:border-slate-800 p-8 text-center animate-fade-in-up">
      <div className="bg-indigo-600 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-6 shadow-lg shadow-indigo-500/30">
        <Box className="text-white w-6 h-6" />
      </div>
      <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-2">Welcome Back</h2>
      <p className="text-slate-500 dark:text-slate-400 mb-8">Sign in to your ZiscoERP dashboard</p>
      
      <div className="space-y-4 text-left">
        <Input label="Email" type="email" placeholder="name@company.com" />
        <Input label="Password" type="password" placeholder="••••••••" />
        <Button className="w-full">Sign In</Button>
      </div>

      <p className="mt-6 text-sm text-slate-600 dark:text-slate-400">
        Don't have an account? <button onClick={() => navigate('pricing')} className="text-indigo-600 dark:text-indigo-400 font-semibold hover:underline">Start Free Trial</button>
      </p>
    </div>
  </div>
);

// Helper for UI
const MoreDots = () => (
    <div className="flex space-x-1">
        <div className="w-1 h-1 rounded-full bg-slate-400"></div>
        <div className="w-1 h-1 rounded-full bg-slate-400"></div>
        <div className="w-1 h-1 rounded-full bg-slate-400"></div>
    </div>
);

/* --- MAIN APP --- */

const App = () => {
  const [activePage, setActivePage] = useState('home');
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [billingCycle, setBillingCycle] = useState('monthly');
  const [theme, setTheme] = useState('system'); // 'light', 'dark', 'system'

  // Theme Logic
  useEffect(() => {
    const root = window.document.documentElement;
    const applyTheme = (t) => {
        if (t === 'dark') {
            root.classList.add('dark');
        } else if (t === 'light') {
            root.classList.remove('dark');
        } else {
            // System
            if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
                root.classList.add('dark');
            } else {
                root.classList.remove('dark');
            }
        }
    };
    applyTheme(theme);
    
    // Listener for system changes if mode is system
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = () => {
        if (theme === 'system') applyTheme('system');
    };
    mediaQuery.addEventListener('change', handleChange);
    return () => mediaQuery.removeEventListener('change', handleChange);
  }, [theme]);

  // Simple Router
  const navigate = (page) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActivePage(page);
  };

  const commonProps = { navigate, theme, setTheme };

  if (activePage === 'login') return <div className={theme === 'dark' || (theme === 'system' && typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches) ? 'dark' : ''}><LoginView navigate={navigate} /></div>;

  return (
    <div className={`font-sans text-slate-900 bg-white dark:bg-slate-950 min-h-screen transition-colors duration-300`}>
      <Navbar activePage={activePage} {...commonProps} />
      
      <main className="animate-fade-in">
        {activePage === 'home' && <HomeView navigate={navigate} />}
        {activePage === 'product' && <ProductView navigate={navigate} />}
        {activePage === 'features' && <FeaturesView />}
        {activePage === 'pricing' && <PricingView navigate={navigate} setPlan={setSelectedPlan} setBilling={setBillingCycle} />}
        {activePage === 'package-preview' && <PackagePreviewView plan={selectedPlan} billing={billingCycle} navigate={navigate} />}
        {activePage === 'checkout' && <CheckoutView plan={selectedPlan} billing={billingCycle} navigate={navigate} />}
        {activePage === 'blog' && <BlogView navigate={navigate} />}
        {activePage === 'about' && <AboutView />}
        {activePage === 'contact' && <ContactView />}
      </main>

      <Footer navigate={navigate} />
    </div>
  );
};

export default App;