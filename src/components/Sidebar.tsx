import React from 'react';
import { PlusIcon } from 'lucide-react';
import { SidebarSection } from './SidebarSection';
import { UserProfile } from './UserProfile';
export const Sidebar = () => {
  return <aside className="w-[260px] flex-shrink-0 bg-[#1f1f1f] flex flex-col border-r border-[#444444]">
      <div className="p-4 flex items-center gap-2 flex-shrink-0">
        <span className="w-6 h-6 bg-[#4a90e2] rounded flex items-center justify-center font-bold text-white">
          AI
        </span>
        <span className="text-base font-semibold">AI Assistant</span>
      </div>
      <button className="flex items-center gap-2 bg-[#4a90e2] text-white py-2 px-3 mx-4 mb-4 rounded-md font-medium text-left transition-colors hover:bg-[#3a7bc2]">
        <PlusIcon size={16} />
        New Chat
      </button>
      <nav className="flex-grow overflow-y-auto px-2 pb-4">
        <SidebarSection title="Projects" defaultOpen={true}>
          <ul>
            <li>
              <a href="#" className="block p-2 mb-1 rounded text-sm truncate hover:bg-[#333333]">
                Product Launch Strategy
              </a>
            </li>
            <li>
              <a href="#" className="block p-2 mb-1 rounded text-sm truncate hover:bg-[#333333]">
                Q4 Marketing Campaign
              </a>
            </li>
            <li>
              <a href="#" className="block p-2 mb-1 rounded text-sm truncate hover:bg-[#333333]">
                Website Redesign Planning
              </a>
            </li>
          </ul>
        </SidebarSection>
        <SidebarSection title="Chat History" defaultOpen={true}>
          <ul>
            <li>
              <a href="#" className="block p-2 mb-1 rounded text-sm truncate hover:bg-[#333333]">
                Content Strategy Analysis
              </a>
            </li>
            <li>
              <a href="#" className="block p-2 mb-1 rounded text-sm truncate bg-[#333333] font-medium">
                User Research Insights
              </a>
            </li>
            <li>
              <a href="#" className="block p-2 mb-1 rounded text-sm truncate hover:bg-[#333333]">
                API Documentation Review
              </a>
            </li>
            <li>
              <a href="#" className="block p-2 mb-1 rounded text-sm truncate hover:bg-[#333333]">
                Performance Optimization
              </a>
            </li>
            <li>
              <a href="#" className="block p-2 mb-1 rounded text-sm truncate hover:bg-[#333333]">
                Design System Guidelines
              </a>
            </li>
            <li>
              <a href="#" className="block p-2 mb-1 rounded text-sm truncate hover:bg-[#333333]">
                Customer Feedback Analysis
              </a>
            </li>
            <li>
              <a href="#" className="block p-2 mb-1 rounded text-sm truncate hover:bg-[#333333]">
                Team Workflow Planning
              </a>
            </li>
          </ul>
        </SidebarSection>
        <SidebarSection title="Archived" defaultOpen={false}>
          <ul>
            <li>
              <a href="#" className="block p-2 mb-1 rounded text-sm truncate hover:bg-[#333333]">
                Legacy Code Migration
              </a>
            </li>
            <li>
              <a href="#" className="block p-2 mb-1 rounded text-sm truncate hover:bg-[#333333]">
                2023 Q3 Review
              </a>
            </li>
          </ul>
        </SidebarSection>
      </nav>
      <UserProfile />
    </aside>;
};