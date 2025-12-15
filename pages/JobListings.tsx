import React, { useState } from 'react';
import { Search, MapPin, DollarSign, Clock, Filter, Briefcase, IndianRupee, ShieldCheck } from 'lucide-react';
import { Job } from '../types';

const MOCK_JOBS: Job[] = [
    {
        id: '1',
        title: 'Full Stack React & Node.js Developer',
        description: 'Need an experienced developer to build a SaaS dashboard. Must be proficient in Tailwind and TypeScript.',
        budget: 50000,
        budgetType: 'fixed',
        skills: ['React', 'Node.js', 'PostgreSQL'],
        postedBy: 'TechStart India',
        postedAt: '2h ago',
        type: 'Remote',
        location: 'Bangalore'
    },
    {
        id: '2',
        title: 'UI/UX Designer for Mobile App',
        description: 'Looking for a creative designer to redesign our e-commerce app. Figma expertise required.',
        budget: 800,
        budgetType: 'hourly',
        skills: ['Figma', 'Mobile Design', 'Prototyping'],
        postedBy: 'ShopEase',
        postedAt: '5h ago',
        type: 'Remote',
        location: 'Mumbai'
    },
    {
        id: '3',
        title: 'Content Writer for Tech Blog',
        description: 'Technical writer needed for a series of articles on Cloud Computing and AWS.',
        budget: 5000,
        budgetType: 'fixed',
        skills: ['Writing', 'SEO', 'AWS'],
        postedBy: 'CloudPro',
        postedAt: '1d ago',
        type: 'Remote',
        location: 'Delhi'
    },
    {
        id: '4',
        title: 'Digital Marketing Specialist',
        description: 'Manage Google Ads and Facebook campaigns for a real estate client.',
        budget: 25000,
        budgetType: 'fixed',
        skills: ['Google Ads', 'Facebook Ads', 'Marketing'],
        postedBy: 'EstateGrowth',
        postedAt: '1d ago',
        type: 'Hybrid',
        location: 'Pune'
    }
];

export default function JobListings() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Search Header */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Find Work</h1>
            <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <input 
                        type="text" 
                        placeholder="Search for skills, keywords, or company..."
                        className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="w-full md:w-64 relative">
                    <MapPin className="absolute left-3 top-3 h-5 w-5 text-gray-400" />
                    <input 
                        type="text" 
                        placeholder="Location"
                        className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    />
                </div>
                <button className="bg-blue-600 text-white px-8 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors">
                    Search
                </button>
            </div>
            
            <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-gray-600">
                <span className="font-medium">Popular:</span>
                <span className="bg-gray-100 px-3 py-1 rounded-full cursor-pointer hover:bg-gray-200">React Native</span>
                <span className="bg-gray-100 px-3 py-1 rounded-full cursor-pointer hover:bg-gray-200">Graphic Design</span>
                <span className="bg-gray-100 px-3 py-1 rounded-full cursor-pointer hover:bg-gray-200">Python</span>
                <span className="bg-gray-100 px-3 py-1 rounded-full cursor-pointer hover:bg-gray-200">Video Editing</span>
            </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar Filters */}
            <div className="lg:col-span-1">
                <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 sticky top-24">
                    <div className="flex items-center justify-between mb-4">
                        <h3 className="font-bold text-gray-900">Filters</h3>
                        <Filter className="w-4 h-4 text-gray-500" />
                    </div>
                    
                    <div className="space-y-6">
                        <div>
                            <label className="text-sm font-semibold text-gray-700 mb-2 block">Job Type</label>
                            <div className="space-y-2">
                                <label className="flex items-center gap-2">
                                    <input type="checkbox" className="rounded text-blue-600" /> <span className="text-sm text-gray-600">Fixed Price</span>
                                </label>
                                <label className="flex items-center gap-2">
                                    <input type="checkbox" className="rounded text-blue-600" /> <span className="text-sm text-gray-600">Hourly</span>
                                </label>
                            </div>
                        </div>

                        <div>
                            <label className="text-sm font-semibold text-gray-700 mb-2 block">Experience Level</label>
                            <div className="space-y-2">
                                <label className="flex items-center gap-2">
                                    <input type="checkbox" className="rounded text-blue-600" /> <span className="text-sm text-gray-600">Entry Level</span>
                                </label>
                                <label className="flex items-center gap-2">
                                    <input type="checkbox" className="rounded text-blue-600" /> <span className="text-sm text-gray-600">Intermediate</span>
                                </label>
                                <label className="flex items-center gap-2">
                                    <input type="checkbox" className="rounded text-blue-600" /> <span className="text-sm text-gray-600">Expert</span>
                                </label>
                            </div>
                        </div>

                        <div>
                            <label className="text-sm font-semibold text-gray-700 mb-2 block">Budget Range</label>
                            <input type="range" className="w-full" />
                            <div className="flex justify-between text-xs text-gray-500 mt-1">
                                <span>₹500</span>
                                <span>₹1L+</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Job List */}
            <div className="lg:col-span-3 space-y-4">
                {MOCK_JOBS.map((job) => (
                    <div key={job.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow cursor-pointer">
                        <div className="flex justify-between items-start mb-2">
                            <h2 className="text-lg font-bold text-gray-900 hover:text-blue-600 transition-colors">{job.title}</h2>
                            <div className="flex items-center gap-1 text-gray-900 font-medium bg-gray-100 px-3 py-1 rounded-full text-sm">
                                {job.budgetType === 'fixed' ? <IndianRupee className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                                {job.budgetType === 'fixed' ? job.budget.toLocaleString('en-IN') : `${job.budget}/hr`}
                            </div>
                        </div>
                        
                        <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
                            <span className="flex items-center gap-1"><Briefcase className="w-3 h-3" /> {job.budgetType === 'fixed' ? 'Fixed Price' : 'Hourly'}</span>
                            <span className="flex items-center gap-1"><MapPin className="w-3 h-3" /> {job.location}, {job.type}</span>
                            <span>Posted {job.postedAt}</span>
                        </div>

                        <p className="text-gray-600 mb-4 line-clamp-2">
                            {job.description}
                        </p>

                        <div className="flex flex-wrap gap-2 mb-4">
                            {job.skills.map(skill => (
                                <span key={skill} className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-medium">
                                    {skill}
                                </span>
                            ))}
                        </div>

                        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                            <div className="flex items-center gap-2">
                                <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold text-xs">
                                    {job.postedBy[0]}
                                </div>
                                <span className="text-sm font-medium text-gray-700">{job.postedBy}</span>
                                <span className="text-green-600 text-xs flex items-center gap-0.5">
                                    <ShieldCheck className="w-3 h-3" /> Verified
                                </span>
                            </div>
                            <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                                View Details &rarr;
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
}