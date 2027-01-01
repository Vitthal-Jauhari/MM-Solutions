"use client"

import { useId } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import SuccessAnimation from "@/components/success-animation"
import Turnstile from "@/components/turnstile"
import FormError from "@/components/form-error"
import { useEnquiryForm } from "@/hooks/use-enquiry-form"
import { certificationOptions } from "@/lib/enquiry-schema"

export default function ContactPageForm() {
  const { handleSubmit, isSubmitting, isSuccess, error, captchaKey } = useEnquiryForm("contact")
  const idPrefix = useId()

  if (isSuccess) return <SuccessAnimation message="Your message has been sent successfully!" />

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-1.5">
          <Label htmlFor={`${idPrefix}-name`} className="text-gray-700">
            Full Name <span className="text-red-700" aria-hidden="true">*</span>
          </Label>
          <Input
            id={`${idPrefix}-name`}
            type="text"
            name="name"
            autoComplete="name"
            placeholder="Enter your name"
            disabled={isSubmitting}
            className="border-gray-300 focus:border-[#033097] focus:ring-[#033097]"
            required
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
            placeholder="Enter your email"
            disabled={isSubmitting}
            className="border-gray-300 focus:border-[#033097] focus:ring-[#033097]"
            required
          />
        </div>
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
          placeholder="Enter your phone"
          disabled={isSubmitting}
          className="border-gray-300 focus:border-[#033097] focus:ring-[#033097]"
          required
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor={`${idPrefix}-certification`} className="text-gray-700">
          Service
        </Label>
        <Select name="certification" disabled={isSubmitting}>
          <SelectTrigger
            id={`${idPrefix}-certification`}
            className="border-gray-300 focus:border-[#033097] focus:ring-[#033097]"
          >
            <SelectValue placeholder="Select Service" />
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

      <div className="space-y-1.5">
        <Label htmlFor={`${idPrefix}-message`} className="text-gray-700">
          Message <span className="text-red-700" aria-hidden="true">*</span>
        </Label>
        <Textarea
          id={`${idPrefix}-message`}
          name="message"
          placeholder="Message"
          disabled={isSubmitting}
          className="border-gray-300 focus:border-[#033097] focus:ring-[#033097] min-h-[150px]"
          required
        />
      </div>

      <Turnstile key={captchaKey} />

      <FormError message={error} />

      <Button
        type="submit"
        disabled={isSubmitting}
        className="bg-gradient-to-r from-[#033097] to-blue-600 hover:from-blue-800 hover:to-blue-700 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl"
      >
        {isSubmitting ? "Submitting..." : "Submit"}
      </Button>
    </form>
  )
}
