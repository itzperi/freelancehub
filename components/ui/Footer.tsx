import React, { useState, type FC, type ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { Input } from './input';
import { Button } from './button';
import { Facebook, Twitter, Instagram, Linkedin, Send } from 'lucide-react';
import { Link } from 'react-router-dom';

// The Hub Logo Component
export const HubLogo = ({ className }: { className?: string }) => (
  <svg 
    viewBox="0 0 100 100" 
    fill="none" 
    xmlns="http://www.w3.org/2000/svg" 
    className={cn("w-full h-full", className)}
  >
    {/* Central Hub */}
    <circle cx="50" cy="50" r="15" fill="url(#grad1)" />
    
    {/* Connecting Spokes and Nodes */}
    <g stroke="currentColor" strokeWidth="3" strokeLinecap="round">
      <line x1="50" y1="35" x2="50" y2="15" />
      <circle cx="50" cy="12" r="5" fill="#F97316" stroke="none" />
      
      <line x1="61" y1="39" x2="78" y2="22" />
      <circle cx="82" cy="18" r="5" fill="#F97316" stroke="none" />
      
      <line x1="65" y1="50" x2="85" y2="50" />
      <circle cx="89" cy="50" r="5" fill="#F97316" stroke="none" />
      
      <line x1="61" y1="61" x2="78" y2="78" />
      <circle cx="82" cy="82" r="5" fill="#F97316" stroke="none" />
      
      <line x1="50" y1="65" x2="50" y2="85" />
      <circle cx="50" cy="88" r="5" fill="#F97316" stroke="none" />
      
      <line x1="39" y1="61" x2="22" y2="78" />
      <circle cx="18" cy="82" r="5" fill="#F97316" stroke="none" />
      
      <line x1="35" y1="50" x2="15" y2="50" />
      <circle cx="11" cy="50" r="5" fill="#F97316" stroke="none" />
      
      <line x1="39" y1="39" x2="22" y2="22" />
      <circle cx="18" cy="18" r="5" fill="#F97316" stroke="none" />
    </g>
    
    <defs>
      <linearGradient id="grad1" x1="20" y1="20" x2="80" y2="80" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0EA5E9" />
        <stop offset="100%" stopColor="#2563EB" />
      </linearGradient>
    </defs>
  </svg>
);

/**
 * Props for the Footer component.
 */
interface FooterProps extends React.HTMLAttributes<HTMLElement> {
  /** The source URL for the company logo. Optional if using HubLogo default. */
  logoSrc?: string;
  /** The name of the company, displayed next to the logo. */
  companyName?: string;
  /** A short description of the company. */
  description?: string;
  /** An array of objects for generating useful links. */
  usefulLinks?: { label: string; href: string }[];
  /** An array of objects for generating social media links. */
  socialLinks?: { label: string; href: string; icon: ReactNode }[];
  /** The title for the newsletter subscription section. */
  newsletterTitle?: string;
  /** Async function to handle email subscription. Should return `true` for success and `false` for failure. */
  onSubscribe?: (email: string) => Promise<boolean>;
}

/**
 * A responsive and theme-adaptive footer component with a newsletter subscription form.
 */
export const Footer: FC<FooterProps> = ({
  logoSrc,
  companyName = 'FreelanceHub',
  description = 'Empowering businesses with intelligent financial solutions, designed for the future of finance.',
  usefulLinks = [
    { label: 'Find Work', href: '/jobs' },
    { label: 'Hire Talent', href: '/post-job' },
    { label: 'About Us', href: '/about' },
    { label: 'Privacy Policy', href: '/privacy' },
  ],
  socialLinks = [
    { label: 'Facebook', href: '#', icon: <Facebook className="h-5 w-5" /> },
    { label: 'Instagram', href: '#', icon: <Instagram className="h-5 w-5" /> },
    { label: 'Twitter (X)', href: '#', icon: <Twitter className="h-5 w-5" /> },
  ],
  newsletterTitle = 'Subscribe our newsletter',
  onSubscribe,
  className,
  ...props
}) => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [subscriptionStatus, setSubscriptionStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubscribe = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!email || !onSubscribe || isSubmitting) return;

    setIsSubmitting(true);
    const success = await onSubscribe(email);

    setSubscriptionStatus(success ? 'success' : 'error');
    setIsSubmitting(false);

    if (success) {
      setEmail('');
    }

    // Reset the status message after 3 seconds
    setTimeout(() => {
      setSubscriptionStatus('idle');
    }, 3000);
  };

  return (
    <footer className={cn('bg-muted/50 text-foreground border-t border-border', className)} {...props}>
      <div className="container mx-auto grid grid-cols-1 gap-8 px-4 py-16 md:grid-cols-2 lg:grid-cols-4 lg:gap-12">
        {/* Company Info */}
        <div className="flex flex-col items-start gap-4">
          <div className="flex items-center gap-3">
             <div className="h-10 w-10">
                {logoSrc ? (
                    <img src={logoSrc} alt={`${companyName} Logo`} className="h-10 w-10 rounded-full" />
                ) : (
                    <HubLogo />
                )}
             </div>
            <span className="text-xl font-bold">{companyName}</span>
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
        </div>

        {/* Useful Links */}
        <div className="md:justify-self-center">
          <h3 className="mb-4 text-base font-semibold">Useful Links</h3>
          <ul className="space-y-2">
            {usefulLinks.map((link) => (
              <li key={link.label}>
                <Link
                  to={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Follow Us */}
        <div className="md:justify-self-center">
          <h3 className="mb-4 text-base font-semibold">Follow Us</h3>
          <ul className="space-y-2">
            {socialLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  aria-label={link.label}
                  className="flex items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-primary"
                >
                  {link.icon}
                  <span>{link.label}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="mb-4 text-base font-semibold">{newsletterTitle}</h3>
          <form onSubmit={handleSubscribe} className="relative w-full max-w-sm">
            <div className="relative">
              <Input
                type="email"
                placeholder="Your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={isSubmitting || subscriptionStatus !== 'idle'}
                required
                aria-label="Email for newsletter"
                className="pr-28"
              />
              <Button
                type="submit"
                disabled={isSubmitting || subscriptionStatus !== 'idle'}
                className="absolute right-0 top-0 h-full rounded-l-none px-4"
              >
                {isSubmitting ? 'Subscribing...' : 'Subscribe'}
              </Button>
            </div>
            {/* Advanced Animation Overlay */}
            {(subscriptionStatus === 'success' || subscriptionStatus === 'error') && (
              <div
                key={subscriptionStatus} // Re-trigger animation on status change
                className="animate-in fade-in absolute inset-0 flex items-center justify-center rounded-lg bg-background/80 text-center backdrop-blur-sm"
              >
                {subscriptionStatus === 'success' ? (
                  <span className="font-semibold text-green-500">Subscribed! 🎉</span>
                ) : (
                  <span className="font-semibold text-destructive">Failed. Try again.</span>
                )}
              </div>
            )}
          </form>
        </div>
      </div>
      <div className="container mx-auto px-4 py-6 border-t border-border mt-8 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} {companyName}. All rights reserved.
      </div>
    </footer>
  );
};