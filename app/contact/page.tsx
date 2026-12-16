"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"

interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export default function ContactPage() {
  const [formData, setFormData] = useState<ContactFormData>({
    name: "",
    email: "",
    phone: "",
    message: ""
  });
  
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Form validation
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        newErrors.email = "Please enter a valid email address";
      }
    }

    if (!formData.message.trim()) {
      newErrors.message = "Tell us a little about your research";
    } else if (formData.message.trim().length < 10) {
      newErrors.message = "A few more words, please (10 characters minimum)";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle input changes
  const handleInputChange = (field: keyof ContactFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error for this field when user starts typing
    if (errors[field as keyof FormErrors]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) {
      return;
    }

    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Failed to submit message');
      }

      // Success
      setIsSubmitted(true);
      setFormData({ name: "", email: "", phone: "", message: "" });
      
    } catch (error) {
      console.error('Error submitting contact form:', error);
      setSubmitError(error instanceof Error ? error.message : 'Failed to submit message');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Reset form to show form again
  const handleNewMessage = () => {
    setIsSubmitted(false);
    setSubmitError(null);
  };

  const STEPS = [
    "Tell us what you're researching.",
    "We reply within 24 hours to book a time.",
    "We run a live session on your question and set up your account.",
  ]

  return (
    <main className="flex-1 pt-16">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 py-16 md:py-24 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        {/* Pitch */}
        <div className="rise">
          <p className="mb-5 text-[12px] font-medium uppercase tracking-[0.16em] text-[var(--ink-3)]">Request a demo</p>
          <h1 className="font-display text-[42px] leading-[1.04] tracking-[-0.025em] md:text-[56px]">
            See it run on <span className="italic text-[var(--accent)]">your</span> research question.
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-[var(--ink-2)]">
            Bring a brief, a discussion guide or just a hunch. We&apos;ll show you what AI participants make of it.
          </p>
          <ol className="mt-10 space-y-5">
            {STEPS.map((step, i) => (
              <li key={step} className="flex gap-4">
                <span className="font-display mt-0.5 text-sm italic text-[var(--ink-3)]">{String(i + 1).padStart(2, "0")}</span>
                <span className="text-[var(--ink-2)]">{step}</span>
              </li>
            ))}
          </ol>
          <p className="mt-10 text-sm text-[var(--ink-3)]">
            Prefer email?{" "}
            <a href="mailto:support@insightsim.com" className="text-[var(--ink-2)] underline decoration-[var(--rule)] underline-offset-4 hover:decoration-[var(--ink)]">
              support@insightsim.com
            </a>
          </p>
        </div>

        {/* Form */}
        <div className="rise" style={{ "--d": "120ms" } as React.CSSProperties}>
          <div className="rounded-3xl bg-white p-8 ring-1 ring-[var(--rule)] shadow-[0_30px_60px_-40px_rgba(23,22,28,.35)] md:p-10">
            {isSubmitted ? (
              <div className="py-10 text-center">
                <div className="mx-auto mb-6 grid h-12 w-12 place-items-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                  <svg width="20" height="20" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    <path d="M2.5 7.5l3 3 6-7" />
                  </svg>
                </div>
                <h2 className="font-display text-3xl tracking-tight">Thanks, we&apos;ve got it.</h2>
                <p className="mx-auto mt-3 max-w-sm text-[var(--ink-2)]">
                  We&apos;ll email you within 24 hours to find a time.
                </p>
                <Button onClick={handleNewMessage} variant="outline" className="mt-8 rounded-full">
                  Send another request
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                {submitError && (
                  <div className="rounded-xl bg-red-50 p-4 text-sm text-red-800 ring-1 ring-red-200">{submitError}</div>
                )}

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      type="text"
                      autoComplete="name"
                      value={formData.name}
                      onChange={(e) => handleInputChange('name', e.target.value)}
                      aria-invalid={!!errors.name}
                      className={`h-11 ${errors.name ? "border-red-500" : ""}`}
                    />
                    {errors.name && <p className="text-sm text-red-600">{errors.name}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Work email</Label>
                    <Input
                      id="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@company.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange('email', e.target.value)}
                      aria-invalid={!!errors.email}
                      className={`h-11 ${errors.email ? "border-red-500" : ""}`}
                    />
                    {errors.email && <p className="text-sm text-red-600">{errors.email}</p>}
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">
                    Phone <span className="font-normal text-[var(--ink-3)]">(optional)</span>
                  </Label>
                  <Input
                    id="phone"
                    type="tel"
                    autoComplete="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    className="h-11"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">What are you researching?</Label>
                  <Textarea
                    id="message"
                    placeholder="e.g. Testing pricing for a new meal-kit subscription with parents in the UK."
                    rows={5}
                    maxLength={500}
                    value={formData.message}
                    onChange={(e) => handleInputChange('message', e.target.value)}
                    aria-invalid={!!errors.message}
                    className={errors.message ? "border-red-500" : ""}
                  />
                  <div className="flex justify-between text-sm">
                    <span className="text-red-600">{errors.message}</span>
                    <span className="tabular-nums text-[var(--ink-3)]">{formData.message.length}/500</span>
                  </div>
                </div>

                <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full justify-center disabled:opacity-60">
                  {isSubmitting ? "Sending…" : "Request a demo"}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
