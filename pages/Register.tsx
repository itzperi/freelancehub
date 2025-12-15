import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Briefcase, ChevronRight, Loader2 } from 'lucide-react';

type UserType = 'freelancer' | 'client' | null;

export default function Register() {
  const [step, setStep] = useState<number>(1);
  const [selectedType, setSelectedType] = useState<UserType>(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleTypeSelect = (type: 'freelancer' | 'client') => {
    setSelectedType(type);
    setStep(2);
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
        localStorage.setItem('auth_token', 'true');
        localStorage.setItem('user_type', selectedType || 'freelancer');
        setLoading(false);
        navigate(selectedType === 'client' ? '/dashboard/client' : '/dashboard/freelancer');
    }, 1500);
  };

  return (
    <div className="min-h-[calc(100vh-64px)] bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900">
          Create your account
        </h2>
        {step === 2 && (
            <button 
                onClick={() => setStep(1)}
                className="mt-2 text-center text-sm text-blue-600 hover:text-blue-500 w-full"
            >
                Change account type
            </button>
        )}
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          
          {step === 1 && (
            <div className="space-y-4">
              <p className="text-center text-gray-600 mb-6">How do you want to use FreelanceHub?</p>
              
              <button
                onClick={() => handleTypeSelect('freelancer')}
                className="w-full flex items-center justify-between p-4 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all group"
              >
                <div className="flex items-center gap-4">
                    <div className="bg-blue-100 p-3 rounded-lg text-blue-600 group-hover:bg-blue-200">
                        <User className="w-6 h-6" />
                    </div>
                    <div className="text-left">
                        <div className="font-semibold text-gray-900">I am a Freelancer</div>
                        <div className="text-sm text-gray-500">Looking for work</div>
                    </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-500" />
              </button>

              <button
                onClick={() => handleTypeSelect('client')}
                className="w-full flex items-center justify-between p-4 border-2 border-gray-200 rounded-xl hover:border-blue-500 hover:bg-blue-50 transition-all group"
              >
                <div className="flex items-center gap-4">
                    <div className="bg-purple-100 p-3 rounded-lg text-purple-600 group-hover:bg-purple-200">
                        <Briefcase className="w-6 h-6" />
                    </div>
                    <div className="text-left">
                        <div className="font-semibold text-gray-900">I am a Client</div>
                        <div className="text-sm text-gray-500">Hiring talent</div>
                    </div>
                </div>
                <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-blue-500" />
              </button>
            </div>
          )}

          {step === 2 && (
            <form className="space-y-6" onSubmit={handleRegister}>
              <div className="grid grid-cols-2 gap-4">
                <div>
                    <label htmlFor="firstName" className="block text-sm font-medium text-gray-700">First Name</label>
                    <input type="text" id="firstName" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border px-3 py-2" />
                </div>
                <div>
                    <label htmlFor="lastName" className="block text-sm font-medium text-gray-700">Last Name</label>
                    <input type="text" id="lastName" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border px-3 py-2" />
                </div>
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email address</label>
                <input id="email" type="email" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border px-3 py-2" />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700">Mobile Number (+91)</label>
                <input id="phone" type="tel" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border px-3 py-2" />
              </div>

              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
                <input id="password" type="password" required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm border px-3 py-2" />
              </div>

              <div className="flex items-center">
                <input id="terms" type="checkbox" required className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500" />
                <label htmlFor="terms" className="ml-2 block text-sm text-gray-900">
                  I agree to the Terms and Conditions
                </label>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full justify-center rounded-md border border-transparent bg-blue-600 py-2 px-4 text-sm font-medium text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
              >
                {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : 'Create Account'}
              </button>
            </form>
          )}

        </div>
      </div>
    </div>
  );
}
