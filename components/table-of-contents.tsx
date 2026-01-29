"use client"

import { ChevronDown, ChevronRight } from "lucide-react"
import { useState } from "react"

export function SidebarNav() {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({})

  const toggleSection = (section: string) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }))
  }

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <aside className="w-64 fixed left-0 top-0 h-screen bg-gray-50 dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 p-6 overflow-y-auto">
      <h2 className="font-bold text-lg mb-6 text-gray-900 dark:text-gray-100">Contents</h2>

      <nav className="space-y-2">
        <button onClick={() => scrollTo('what-is-keploy')} className="block w-full text-left text-sm text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 py-1">
          What is Keploy?
        </button>

        <button onClick={() => scrollTo('prerequisites')} className="block w-full text-left text-sm text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 py-1">
          Prerequisites
        </button>

        <div>
          <button
            onClick={() => toggleSection('setup')}
            className="flex items-center w-full text-left text-sm font-semibold text-gray-900 dark:text-gray-100 py-1"
          >
            {openSections['setup'] ? <ChevronDown className="h-4 w-4 mr-1" /> : <ChevronRight className="h-4 w-4 mr-1" />}
            Getting Started
          </button>
          {openSections['setup'] && (
            <div className="ml-5 mt-1 space-y-1">
              <button onClick={() => scrollTo('install-tools')} className="block w-full text-left text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 py-1">
                Install Tools
              </button>
              <button onClick={() => scrollTo('start-redis')} className="block w-full text-left text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 py-1">
                Start Redis
              </button>
              <button onClick={() => scrollTo('start-keploy')} className="block w-full text-left text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 py-1">
                Start Keploy
              </button>
              <button onClick={() => scrollTo('test-api')} className="block w-full text-left text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 py-1">
                Test API
              </button>
            </div>
          )}
        </div>

        <button onClick={() => scrollTo('troubleshooting')} className="block w-full text-left text-sm text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 py-1">
          Troubleshooting
        </button>
      </nav>
    </aside>
  )
}