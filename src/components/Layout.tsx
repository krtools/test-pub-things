import { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import Navbar from './Navbar'
import { BookOpen } from 'lucide-react'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 animate-fade-in">{children}</main>
      <footer className="bg-slate-900 text-slate-400 mt-16">
        <div className="max-w-7xl mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 text-white mb-3">
                <BookOpen className="w-5 h-5 text-indigo-400" />
                <span className="text-lg font-bold">Nexus</span>
              </div>
              <p className="text-sm leading-relaxed max-w-md">
                The centralized platform for organizational research intelligence.
                Discover, publish, and collaborate on cutting-edge research across
                all divisions.
              </p>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-3">Platform</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <Link to="/" className="hover:text-white transition-colors">
                    Home
                  </Link>
                </li>
                <li>
                  <Link to="/explore" className="hover:text-white transition-colors">
                    Explore Research
                  </Link>
                </li>
                <li>
                  <Link to="/publish" className="hover:text-white transition-colors">
                    Publish
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold text-sm mb-3">Resources</h4>
              <ul className="space-y-2 text-sm">
                <li>
                  <span className="cursor-pointer hover:text-white transition-colors">
                    API Documentation
                  </span>
                </li>
                <li>
                  <span className="cursor-pointer hover:text-white transition-colors">
                    Style Guide
                  </span>
                </li>
                <li>
                  <span className="cursor-pointer hover:text-white transition-colors">
                    Contact Support
                  </span>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-slate-800 mt-8 pt-8 flex items-center justify-between text-xs">
            <span>&copy; 2026 Nexus Research Platform. All rights reserved.</span>
            <span className="text-slate-500">Internal Use Only</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
