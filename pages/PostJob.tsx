import React, { useState } from 'react';
import { IndianRupee, Briefcase, Loader2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const JOB_CATEGORIES = ['Development', 'Design', 'Writing', 'Marketing', 'Data Entry'];

export default function PostJob() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  
  // Form state
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('');
  const [budgetType, setBudgetType] = useState('fixed');
  const [budget, setBudget] = useState('');
  const [skills, setSkills] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
        setLoading(false);
        // Redirect to dashboard or job listing
        navigate('/dashboard/client');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-blue-600 px-6 py-4">
            <h1 className="text-xl font-bold text-white flex items-center gap-2">
                <Briefcase className="w-6 h-6" /> Post a New Job
            </h1>
        </div>
        
        <form onSubmit={handleSubmit} className="p-6 space-y-6">
            {/* Title */}
            <div>
                <label htmlFor="title" className="block text-sm font-medium text-gray-700 mb-1">Job Title</label>
                <input 
                    type="text" 
                    id="title"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    placeholder="e.g. React Developer for SaaS Project"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />
            </div>

            {/* Category Dropdown */}
            <div>
                <label htmlFor="category" className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                <select
                    id="category"
                    required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none bg-white"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    <option value="" disabled>Select a category</option>
                    {JOB_CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                    ))}
                </select>
            </div>

            {/* Description */}
            <div>
                <label htmlFor="description" className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                <textarea 
                    id="description"
                    required
                    rows={6}
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    placeholder="Describe the project details, requirements, and deliverables..."
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
            </div>

            {/* Budget */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Budget Type</label>
                    <div className="flex bg-gray-100 p-1 rounded-lg">
                        <button
                            type="button"
                            className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${budgetType === 'fixed' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
                            onClick={() => setBudgetType('fixed')}
                        >
                            Fixed Price
                        </button>
                        <button
                            type="button"
                            className={`flex-1 py-2 text-sm font-medium rounded-md transition-colors ${budgetType === 'hourly' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-900'}`}
                            onClick={() => setBudgetType('hourly')}
                        >
                            Hourly Rate
                        </button>
                    </div>
                </div>

                <div>
                    <label htmlFor="budget" className="block text-sm font-medium text-gray-700 mb-1">
                        {budgetType === 'fixed' ? 'Total Budget' : 'Hourly Rate'} (INR)
                    </label>
                    <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <IndianRupee className="h-4 w-4 text-gray-400" />
                        </div>
                        <input 
                            type="number" 
                            id="budget"
                            required
                            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                            placeholder="e.g. 50000"
                            value={budget}
                            onChange={(e) => setBudget(e.target.value)}
                        />
                    </div>
                </div>
            </div>

            {/* Skills */}
            <div>
                <label htmlFor="skills" className="block text-sm font-medium text-gray-700 mb-1">Required Skills (Comma separated)</label>
                <input 
                    type="text" 
                    id="skills"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                    placeholder="e.g. React, Node.js, TypeScript"
                    value={skills}
                    onChange={(e) => setSkills(e.target.value)}
                />
            </div>

            <div className="pt-4 flex justify-end gap-4">
                <button
                    type="button"
                    className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 font-medium hover:bg-gray-50 transition-colors"
                    onClick={() => navigate(-1)}
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    disabled={loading}
                    className="px-6 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2 disabled:opacity-50"
                >
                    {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Post Job'}
                </button>
            </div>
        </form>
      </div>
    </div>
  );
}