"use client"

import { useId } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import SuccessAnimation from "@/components/success-animation"
import Turnstile from "@/components/turnstile"
import FormError from "@/components/form-error"
import { useEnquiryForm } from "@/hooks/use-enquiry-form"
import { certificationOptions } from "@/lib/enquiry-schema"

interface ContactFormProps {
  variant?: "default" | "sidebar"
  certificationType?: string
  isHomepage?: boolean
  hideDropdown?: boolean
}

export default function ContactForm({
  variant = "default",
  certificationType,
  isHomepage = false,
  hideDropdown = false,
}: ContactFormProps) {
  const { handleSubmit, isSubmitting, isSuccess, error, captchaKey } = useEnquiryForm("home")
  const idPrefix = useId()

  // Dynamic form title based on service / certification type
  const isCmmi = certificationType?.toUpperCase().startsWith("CMMI") ?? false

  const getFormTitle = () => {
    if (certificationType) {
      if (isCmmi) {
        return `Plan Your ${certificationType} Appraisal`
      }
      const article = /^(ISO|OHSAS)\b/i.test(certificationType) ? "an" : "a"
      return `Let's get you ${article} ${certificationType} Certification!`
    }
    return "Need CMMI or ISO Guidance?"
  }

  const renderFormSubtitle = () => {
    const phoneLink = (
      <a href="tel:+919313001773" className="underline hover:text-white">
        +91 9313001773
      </a>
    )
    if (certificationType) {
      if (isCmmi) {
        return <>Fill Below Details For {certificationType} Readiness or Call {phoneLink}</>
      }
      return <>Fill Below Details For {certificationType} Certification or Call {phoneLink}</>
    }
    return <>Get a Callback for CMMI Appraisal Readiness &amp; ISO Certifications or Call {phoneLink}</>
  }

  const isSidebar = variant === "sidebar"

  // Show dropdown when certification type is not specified and not explicitly hidden
  const shouldShowDropdown = !certificationType && !hideDropdown

  return (
    <Card className="min-w-0 overflow-hidden border-2 border-gray-200 shadow-xl bg-white">
      <CardHeader className={`bg-gradient-to-r from-[#033097] to-blue-600 text-white ${isSidebar ? "p-4 sm:p-5" : "p-4 sm:p-6"}`}>
        <CardTitle className="text-xl font-bold text-white">{getFormTitle()}</CardTitle>
        <p className="text-sm text-blue-100">{renderFormSubtitle()}</p>
      </CardHeader>

      <CardContent className={isSidebar ? "p-4 sm:p-5" : "p-4 sm:p-6 space-y-4"}>
        {isSuccess ? (
          <SuccessAnimation message="Your form has been submitted successfully!" />
        ) : (
          <form onSubmit={handleSubmit} className={isSidebar ? "space-y-3" : "space-y-4"}>
            <div className="space-y-1.5">
              <Label htmlFor={`${idPrefix}-name`} className="text-gray-700">
                Full Name <span className="text-red-700" aria-hidden="true">*</span>
              </Label>
              <Input
                id={`${idPrefix}-name`}
                type="text"
                name="name"
                autoComplete="name"
                placeholder="Enter Your Name"
                required
                className="border-gray-300 focus:border-[#033097] focus:ring-[#033097]"
                disabled={isSubmitting}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor={`${idPrefix}-email`} className="text-gray-700">
                Email <span className="text-red-700" aria-hidden="true">*</span>
              </Label>
              <Input
                id={`${idPrefix}-email`}
                type="email"
                name="email"
                autoComplete="email"
                placeholder="Enter Your Email"
                required
                className="border-gray-300 focus:border-[#033097] focus:ring-[#033097]"
                disabled={isSubmitting}
              />
            </div>

            <div className="space-y-1.5">
              <Label htmlFor={`${idPrefix}-phone`} className="text-gray-700">
                Phone Number <span className="text-red-700" aria-hidden="true">*</span>
              </Label>
              <Input
                id={`${idPrefix}-phone`}
                type="tel"
                name="phone"
                autoComplete="tel"
                placeholder="Enter Your Phone No"
                required
                className="border-gray-300 focus:border-[#033097] focus:ring-[#033097]"
                disabled={isSubmitting}
              />
            </div>

            {certificationType && <input type="hidden" name="certification" value={certificationType} />}

            {/* Show certification dropdown when appropriate */}
            {shouldShowDropdown && (
              <div className="space-y-1.5">
                <Label htmlFor={`${idPrefix}-certification`} className="text-gray-700">
                  Service / Certification <span className="text-red-700" aria-hidden="true">*</span>
                </Label>
                <Select name="certification" required disabled={isSubmitting}>
                  <SelectTrigger
                    id={`${idPrefix}-certification`}
                    className="border-gray-300 focus:border-[#033097] focus:ring-[#033097]"
                  >
                    <SelectValue placeholder="Select Service / Certification" />
                  </SelectTrigger>
                  <SelectContent>
                    {certificationOptions.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            )}

            <div className="space-y-1.5">
              <Label htmlFor={`${idPrefix}-message`} className="text-gray-700">
                Message <span className="text-red-700" aria-hidden="true">*</span>
              </Label>
              <Textarea
                id={`${idPrefix}-message`}
                name="message"
                placeholder="Message For Us"
                required
                className={`border-gray-300 focus:border-[#033097] focus:ring-[#033097] ${isSidebar ? "min-h-[76px]" : "min-h-[100px]"}`}
                disabled={isSubmitting}
              />
            </div>

            <Turnstile key={captchaKey} />

            <FormError message={error} />

            <Button
              type="submit"
              className="w-full bg-gradient-to-r from-orange-400 to-orange-500 hover:from-orange-500 hover:to-orange-600 text-white font-semibold py-3 rounded-full shadow-lg hover:shadow-xl"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <div className="flex items-center justify-center">
                  <svg
                    className="animate-spin -ml-1 mr-2 h-4 w-4 text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    ></circle>
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                    ></path>
                  </svg>
                  Submitting...
                </div>
              ) : (
                "Submit →"
              )}
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  )
}
