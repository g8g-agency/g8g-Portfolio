'use client'

import React, { useEffect, useRef, useState } from 'react'
import { useSearchParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  RotateCcw,
} from 'lucide-react'
import {
  BUDGET_LABEL_MAP,
  budgetOptionsByCurrency,
  contactFormSchema,
  currencyOptions,
  mapQueryToService,
  SERVICE_LABEL_MAP,
  serviceOptions,
  type AllServiceValue,
  type ContactFormInputs,
  type CurrencyValue,
} from '../../schemas/contact'
import { trackEvent, trackEventOnce } from '../../utils/analytics'
import { CONTACT_EMAIL } from '@/lib/siteConfig'

interface SubmitResponse {
  success: boolean
  referenceId?: string
  status?: 'delivered' | 'accepted'
  emailDelivered?: boolean
  providerNote?: string
  message?: string
  error?: string
  fieldErrors?: Record<string, string>
}

const TOTAL_STEPS = 3

function formatStepCounter(step: number): string {
  return `0${step}/0${TOTAL_STEPS}`
}

function ContactFormInner() {
  const searchParams = useSearchParams()
  const reduced = useReducedMotion()

  const serviceQuery = searchParams ? searchParams.get('service') : null
  const projectQuery = searchParams ? searchParams.get('project') : null
  const mappedQueryService = mapQueryToService(serviceQuery)

  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [direction, setDirection] = useState<1 | -1>(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)
  const [submitResult, setSubmitResult] = useState<SubmitResponse | null>(null)

  // Synchronous lock to prevent duplicate submissions on rapid double-clicks / Enter presses
  const submitLockRef = useRef(false)

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    setError,
    clearErrors,
    trigger,
    watch,
    formState: { errors },
  } = useForm<ContactFormInputs>({
    resolver: zodResolver(contactFormSchema),
    mode: 'onSubmit',
    defaultValues: {
      services: mappedQueryService ? [mappedQueryService] : [],
      projectOverview: projectQuery ? `Enquiring regarding project: ${projectQuery}.\n\n` : '',
      currency: 'INR',
      budget: 'not-decided',
      fullName: '',
      email: '',
      phone: '',
      honeypot: '',
      projectContext: projectQuery || '',
    },
  })

  const selectedServices = watch('services') || []
  const selectedCurrency = (watch('currency') || 'INR') as CurrencyValue
  const selectedBudget = watch('budget') || 'not-decided'

  useEffect(() => {
    if (serviceQuery) {
      const mapped = mapQueryToService(serviceQuery)
      if (mapped) {
        setValue('services', [mapped], { shouldValidate: false })
      }
    }
    if (projectQuery) {
      setValue('projectContext', projectQuery)
    }

    trackEventOnce('contact_form_start_event', 'contact_form_started', {
      service_prefilled: serviceQuery || undefined,
      from_project: projectQuery || undefined,
    })
  }, [serviceQuery, projectQuery, setValue])

  const toggleService = (value: AllServiceValue) => {
    const exists = selectedServices.includes(value)
    const updated = exists
      ? selectedServices.filter((item) => item !== value)
      : [...selectedServices, value]
    setValue('services', updated, { shouldValidate: errors.services ? true : false })
    if (updated.length > 0 && errors.services) {
      clearErrors('services')
    }
  }

  const handleCurrencyChange = (nextCurrency: CurrencyValue) => {
    setValue('currency', nextCurrency)
    // Reset numeric range from previous currency while preserving open/undecided states
    if (
      selectedBudget !== 'not-decided' &&
      selectedBudget !== 'open-to-recommendations'
    ) {
      setValue('budget', 'not-decided')
    }
  }

  const handleNextStep = async () => {
    setSubmitError(null)
    if (step === 1) {
      const valid = await trigger(['services', 'projectOverview'])
      if (!valid) return
      setDirection(1)
      setStep(2)
      return
    }
    if (step === 2) {
      setDirection(1)
      setStep(3)
    }
  }

  const handlePrevStep = () => {
    setSubmitError(null)
    clearErrors(['fullName', 'email', 'phone'])
    if (step === 2) {
      setDirection(-1)
      setStep(1)
    } else if (step === 3) {
      setDirection(-1)
      setStep(2)
    }
  }

  const onSubmit = async (data: ContactFormInputs) => {
    if (submitLockRef.current || isSubmitting) return
    submitLockRef.current = true
    setIsSubmitting(true)
    setSubmitError(null)

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      })

      const result: SubmitResponse = await response.json()

      if (!response.ok || !result.success) {
        trackEvent('contact_form_failed', {
          service: data.services.join(', '),
          error_stage: 'server_rejection',
        })

        if (result.fieldErrors) {
          Object.entries(result.fieldErrors).forEach(([field, msg]) => {
            setError(field as keyof ContactFormInputs, { message: msg })
          })
          if (result.fieldErrors.services || result.fieldErrors.service) {
            setDirection(-1)
            setStep(1)
          }
          setSubmitError(result.error || 'Please check the highlighted fields and try again.')
        } else {
          setSubmitError(
            result.error ||
              `Your enquiry could not be delivered right now. Please try again or email us directly at ${CONTACT_EMAIL}.`,
          )
        }
        return
      }

      trackEvent('contact_form_submitted', {
        service: data.services.join(', '),
        has_company: false,
        has_website: false,
        budget_range: data.budget || 'not-decided',
        timeline_preference: data.currency || 'INR',
        reference_id: result.referenceId || 'N/A',
      })

      setSubmitResult(result)
    } catch (err) {
      console.error('[SUBMISSION ERROR]', err)
      trackEvent('contact_form_failed', {
        service: data.services.join(', '),
        error_stage: 'network_error',
      })
      setSubmitError(
        'A network issue occurred while sending your enquiry. Your answers are preserved — please try again.',
      )
    } finally {
      submitLockRef.current = false
      setIsSubmitting(false)
    }
  }

  const handleReset = () => {
    submitLockRef.current = false
    setSubmitResult(null)
    setSubmitError(null)
    setDirection(-1)
    setStep(1)
    reset({
      services: mappedQueryService ? [mappedQueryService] : [],
      projectOverview: '',
      currency: 'INR',
      budget: 'not-decided',
      fullName: '',
      email: '',
      phone: '',
      honeypot: '',
      projectContext: '',
    })
  }

  const currentBudgetOptions = budgetOptionsByCurrency[selectedCurrency]
  const progressPercent = (step / TOTAL_STEPS) * 100

  const stepVariants = reduced
    ? { initial: { opacity: 1 }, animate: { opacity: 1 }, exit: { opacity: 1 } }
    : {
        initial: (dir: number) => ({ opacity: 0, x: dir > 0 ? 16 : -16 }),
        animate: { opacity: 1, x: 0 },
        exit: (dir: number) => ({ opacity: 0, x: dir > 0 ? -16 : 16 }),
      }

  return (
    <div className="p-6 sm:p-9 rounded-3xl bg-white border border-border-subtle shadow-card relative">
      {submitResult && submitResult.success ? (
        <motion.div
          initial={reduced ? { opacity: 1 } : { opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.25 }}
          className="py-8 sm:py-10 flex flex-col items-center text-center gap-5"
          role="status"
          aria-live="polite"
        >
          <div className="h-14 w-14 rounded-full bg-bg-tint border border-accent/30 text-accent flex items-center justify-center">
            <CheckCircle2 size={28} />
          </div>

          <div className="space-y-2 max-w-md">
            <span className="inline-block font-body text-[11px] font-semibold text-accent uppercase tracking-widest px-3 py-1 rounded-full bg-bg-tint border border-accent/20">
              Enquiry Received
            </span>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-primary tracking-tight">
              Thanks for reaching out.
            </h2>
            <p className="font-body text-sm text-text-muted leading-relaxed">
              Your enquiry has been received by the G8G Media team. We&apos;ll review your notes and follow up via your preferred contact details.
            </p>
          </div>

          {submitResult.referenceId && (
            <div className="p-4 rounded-2xl bg-bg-subtle border border-border-subtle text-left text-xs w-full max-w-md space-y-2">
              <div className="flex items-center justify-between border-b border-border-subtle pb-2">
                <span className="font-body font-medium text-text-muted">Reference ID</span>
                <span className="font-display font-bold text-accent tracking-wide">
                  {submitResult.referenceId}
                </span>
              </div>
              <div className="flex items-center justify-between text-text-muted">
                <span>Selected Services</span>
                <span className="text-text-primary font-medium text-right">
                  {selectedServices.map((s) => SERVICE_LABEL_MAP[s] || s).join(', ')}
                </span>
              </div>
              <div className="flex items-center justify-between text-text-muted">
                <span>Approximate Budget</span>
                <span className="text-text-primary font-medium">
                  {BUDGET_LABEL_MAP[selectedBudget] || selectedBudget} ({selectedCurrency})
                </span>
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-white hover:bg-bg-subtle text-text-primary font-display text-xs sm:text-sm font-semibold px-5 py-2.5 transition-colors mt-2"
          >
            <RotateCcw size={14} />
            <span>Start Another Enquiry</span>
          </button>
        </motion.div>
      ) : (
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          aria-label="Three-step project enquiry form"
          className="flex flex-col"
        >
          {/* Honeypot Bot Trap */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="contact-honeypot">Leave this field blank</label>
            <input
              id="contact-honeypot"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              {...register('honeypot')}
            />
          </div>

          {/* Progress Bar & Step Counter */}
          <div className="mb-7">
            <div className="flex items-center justify-between mb-2.5">
              <span
                className="font-display text-xs font-bold uppercase tracking-widest text-accent"
                aria-live="polite"
              >
                Step {formatStepCounter(step)}
              </span>
              <span className="font-body text-xs text-text-muted">
                {step === 1 && 'Project Requirements'}
                {step === 2 && 'Approximate Budget'}
                {step === 3 && 'Contact Details'}
              </span>
            </div>

            <div
              className="h-1.5 w-full rounded-full bg-bg-subtle overflow-hidden border border-border-subtle/60"
              role="progressbar"
              aria-valuenow={step}
              aria-valuemin={1}
              aria-valuemax={TOTAL_STEPS}
              aria-label={`Enquiry step ${step} of ${TOTAL_STEPS}`}
            >
              <div
                className="h-full rounded-full transition-all duration-300 ease-out"
                style={{
                  width: `${progressPercent}%`,
                  background: 'linear-gradient(90deg, #FF2E79 0%, #EE82FB 100%)',
                }}
              />
            </div>
          </div>

          {/* Global Server Error Banner */}
          {submitError && (
            <div
              role="alert"
              className="mb-6 p-4 rounded-xl bg-red-50 border border-red-200 flex items-start gap-3 text-xs text-red-700"
            >
              <AlertTriangle size={16} className="text-red-500 shrink-0 mt-0.5" />
              <div>
                <strong className="block font-semibold">Could not send enquiry</strong>
                <span>{submitError}</span>
              </div>
            </div>
          )}

          {/* Step Content Area (Only 1 step rendered at a time) */}
          <AnimatePresence mode="wait" custom={direction}>
            {step === 1 && (
              <motion.div
                key="step-1"
                custom={direction}
                variants={stepVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="flex flex-col gap-6"
              >
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-primary tracking-tight">
                    What are you looking to build?
                  </h2>
                  <p className="mt-1.5 font-body text-sm text-text-muted leading-relaxed">
                    Tell us what you have in mind. Select the services you&apos;re interested in.
                  </p>
                </div>

                {/* Multi-Select Service Options */}
                <div>
                  <div
                    role="group"
                    aria-label="Services you are interested in"
                    className="flex flex-wrap gap-2.5"
                  >
                    {serviceOptions.map((opt) => {
                      const isSelected = selectedServices.includes(opt.value)
                      return (
                        <button
                          type="button"
                          key={opt.value}
                          aria-pressed={isSelected}
                          onClick={() => toggleService(opt.value)}
                          className={`inline-flex items-center gap-2 font-body text-xs sm:text-[13px] font-medium px-4 py-2.5 rounded-full transition-all border ${
                            isSelected
                              ? 'bg-dark-pill text-white border-dark-pill shadow-sm'
                              : 'bg-bg-subtle text-text-primary border-border-subtle hover:border-text-primary/40 hover:bg-white'
                          }`}
                        >
                          {isSelected && <Check size={13} className="text-accent shrink-0" aria-hidden="true" />}
                          <span>{opt.label}</span>
                        </button>
                      )
                    })}
                  </div>

                  {errors.services && (
                    <p role="alert" className="mt-2.5 text-xs text-red-500 font-medium">
                      {errors.services.message}
                    </p>
                  )}
                </div>

                {/* Optional Short Project Textarea */}
                <div>
                  <label
                    htmlFor="projectOverview"
                    className="block font-body text-xs sm:text-[13px] font-medium text-text-primary mb-2"
                  >
                    Tell us a little more about your project (optional).
                  </label>
                  <textarea
                    id="projectOverview"
                    rows={3}
                    aria-invalid={!!errors.projectOverview}
                    aria-describedby={errors.projectOverview ? 'projectOverview-error' : undefined}
                    placeholder="Share your idea, goals, or anything else we should know..."
                    className={`w-full px-4 py-3 rounded-xl bg-bg-subtle border text-text-primary placeholder:text-text-muted/60 text-sm focus:outline-none focus:bg-white focus:ring-1 focus:ring-accent resize-y transition-colors ${
                      errors.projectOverview ? 'border-red-500' : 'border-border-subtle focus:border-accent'
                    }`}
                    {...register('projectOverview')}
                  />
                  {errors.projectOverview && (
                    <p id="projectOverview-error" className="mt-1.5 text-xs text-red-500 font-medium">
                      {errors.projectOverview.message}
                    </p>
                  )}
                </div>

                <div className="pt-2 flex justify-end">
                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-dark-pill hover:bg-[#242429] text-white font-display text-sm font-semibold px-7 py-3 transition-colors shadow-sm w-full sm:w-auto"
                  >
                    <span>Continue</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div
                key="step-2"
                custom={direction}
                variants={stepVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="flex flex-col gap-6"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-primary tracking-tight">
                      What&apos;s your approximate budget?
                    </h2>
                    <p className="mt-1.5 font-body text-sm text-text-muted leading-relaxed">
                      This helps us understand your requirements and recommend the right approach.
                    </p>
                  </div>

                  {/* Currency Selector */}
                  <div
                    role="group"
                    aria-label="Budget currency"
                    className="inline-flex items-center rounded-full bg-bg-subtle border border-border-subtle p-1 shrink-0 self-start"
                  >
                    {currencyOptions.map((curr) => {
                      const active = selectedCurrency === curr.value
                      return (
                        <button
                          type="button"
                          key={curr.value}
                          aria-pressed={active}
                          onClick={() => handleCurrencyChange(curr.value)}
                          className={`px-3.5 py-1.5 rounded-full text-xs font-display font-semibold transition-all ${
                            active
                              ? 'bg-dark-pill text-white shadow-sm'
                              : 'text-text-muted hover:text-text-primary'
                          }`}
                        >
                          {curr.label}
                        </button>
                      )
                    })}
                  </div>
                </div>

                {/* Budget Range & Flexible Options */}
                <div
                  role="radiogroup"
                  aria-label="Approximate budget range"
                  className="grid grid-cols-1 sm:grid-cols-2 gap-3"
                >
                  {currentBudgetOptions.map((opt) => {
                    const isSelected = selectedBudget === opt.value
                    return (
                      <button
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        key={opt.value}
                        onClick={() => setValue('budget', opt.value as ContactFormInputs['budget'])}
                        className={`flex items-center justify-between px-4 py-3.5 rounded-2xl border text-left transition-all ${
                          isSelected
                            ? 'bg-bg-tint border-accent text-text-primary shadow-sm'
                            : 'bg-bg-subtle border-border-subtle text-text-primary hover:bg-white hover:border-text-primary/30'
                        }`}
                      >
                        <span className="font-body text-sm font-medium">{opt.label}</span>
                        <span
                          className={`w-4 h-4 rounded-full border flex items-center justify-center shrink-0 ${
                            isSelected ? 'border-accent bg-accent' : 'border-text-muted/40 bg-white'
                          }`}
                          aria-hidden="true"
                        >
                          {isSelected && <span className="w-1.5 h-1.5 rounded-full bg-white" />}
                        </span>
                      </button>
                    )
                  })}
                </div>

                <div className="pt-2 flex flex-col-reverse sm:flex-row items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-border-subtle bg-white hover:bg-bg-subtle text-text-primary font-display text-sm font-semibold px-6 py-3 transition-colors w-full sm:w-auto"
                  >
                    <ArrowLeft size={15} />
                    <span>Back</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleNextStep}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-dark-pill hover:bg-[#242429] text-white font-display text-sm font-semibold px-7 py-3 transition-colors shadow-sm w-full sm:w-auto"
                  >
                    <span>Continue</span>
                    <ArrowRight size={15} />
                  </button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div
                key="step-3"
                custom={direction}
                variants={stepVariants}
                initial="initial"
                animate="animate"
                exit="exit"
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="flex flex-col gap-5"
              >
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold text-text-primary tracking-tight">
                    Where can we reach you?
                  </h2>
                  <p className="mt-1.5 font-body text-sm text-text-muted leading-relaxed">
                    Just a few details so our team can get back to you.
                  </p>
                </div>

                {/* Name (Required) */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="block font-body text-xs font-semibold uppercase tracking-wider text-text-muted mb-1.5"
                  >
                    Name <span className="text-accent">*</span>
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    autoComplete="name"
                    disabled={isSubmitting}
                    aria-invalid={!!errors.fullName}
                    aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                    placeholder="e.g. Alex Mercer"
                    className={`w-full px-4 py-3 rounded-xl bg-bg-subtle border text-text-primary placeholder:text-text-muted/60 text-sm focus:outline-none focus:bg-white focus:ring-1 focus:ring-accent transition-colors ${
                      errors.fullName ? 'border-red-500' : 'border-border-subtle focus:border-accent'
                    }`}
                    {...register('fullName')}
                  />
                  {errors.fullName && (
                    <p id="fullName-error" className="mt-1.5 text-xs text-red-500 font-medium">
                      {errors.fullName.message}
                    </p>
                  )}
                </div>

                {/* Email & Phone / WhatsApp (At least one required) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="email"
                      className="block font-body text-xs font-semibold uppercase tracking-wider text-text-muted mb-1.5"
                    >
                      Email address
                    </label>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      disabled={isSubmitting}
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      placeholder="alex@company.com"
                      className={`w-full px-4 py-3 rounded-xl bg-bg-subtle border text-text-primary placeholder:text-text-muted/60 text-sm focus:outline-none focus:bg-white focus:ring-1 focus:ring-accent transition-colors ${
                        errors.email ? 'border-red-500' : 'border-border-subtle focus:border-accent'
                      }`}
                      {...register('email')}
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-1.5 text-xs text-red-500 font-medium">
                        {errors.email.message}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="phone"
                      className="block font-body text-xs font-semibold uppercase tracking-wider text-text-muted mb-1.5"
                    >
                      Phone / WhatsApp number
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      autoComplete="tel"
                      disabled={isSubmitting}
                      aria-invalid={!!errors.phone}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                      placeholder="e.g. +91 98765 43210"
                      className={`w-full px-4 py-3 rounded-xl bg-bg-subtle border text-text-primary placeholder:text-text-muted/60 text-sm focus:outline-none focus:bg-white focus:ring-1 focus:ring-accent transition-colors ${
                        errors.phone ? 'border-red-500' : 'border-border-subtle focus:border-accent'
                      }`}
                      {...register('phone')}
                    />
                    {errors.phone && (
                      <p id="phone-error" className="mt-1.5 text-xs text-red-500 font-medium">
                        {errors.phone.message}
                      </p>
                    )}
                  </div>
                </div>

                <p className="font-body text-xs text-text-muted">
                  Please provide at least an email address or a phone / WhatsApp number.
                </p>

                <div className="pt-2 flex flex-col-reverse sm:flex-row items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={handlePrevStep}
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 rounded-full border border-border-subtle bg-white hover:bg-bg-subtle disabled:opacity-50 text-text-primary font-display text-sm font-semibold px-6 py-3 transition-colors w-full sm:w-auto"
                  >
                    <ArrowLeft size={15} />
                    <span>Back</span>
                  </button>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-dark-pill hover:bg-[#242429] disabled:opacity-60 text-white font-display text-sm font-semibold px-7 py-3.5 transition-colors shadow-sm w-full sm:w-auto"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="h-4 w-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        <span>Sending Enquiry...</span>
                      </span>
                    ) : (
                      <>
                        <span>Send My Enquiry</span>
                        <ArrowRight size={15} />
                      </>
                    )}
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </form>
      )}
    </div>
  )
}

export function ContactForm() {
  return (
    <React.Suspense
      fallback={
        <div className="p-8 rounded-3xl bg-white border border-border-subtle text-center text-text-muted font-body text-sm">
          Loading enquiry form...
        </div>
      }
    >
      <ContactFormInner />
    </React.Suspense>
  )
}
