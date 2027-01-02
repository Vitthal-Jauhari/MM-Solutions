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

export default function EnquirePageForm() {
  const { handleSubmit, isSubmitting, isSuccess, error, captchaKey } = useEnquiryForm("enquire")
  const idPrefix = useId()

  if (isSuccess) return <SuccessAnimation message="Your enquiry has been submitted successfully!" />

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-1.5">
          <Label htmlFor={`${idPrefix}-company`} className="text-gray-700">
            Company Name <span className="text-red-700" aria-hidden="true">*</span>
          </Label>
          <Input
            id={`${idPrefix}-company`}
            type="text"
            name="company"
            autoComplete="organization"
            placeholder="Company Name"
            disabled={isSubmitting}
            className="border-gray-300 focus:border-[#033097] focus:ring-[#033097]"
            required
          />
        </div>
        <div className="space-y-1.5">
          <Label htmlFor={`${idPrefix}-name`} className="text-gray-700">
            Contact Person <span className="text-red-700" aria-hidden="true">*</span>
          </Label>
          <Input
            id={`${idPrefix}-name`}
            type="text"
            name="name"
            autoComplete="name"
            placeholder="Contact Person"
            disabled={isSubmitting}
            className="border-gray-300 focus:border-[#033097] focus:ring-[#033097]"
            required
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <div className="space-y-1.5">
          <Label htmlFor={`${idPrefix}-email`} className="text-gray-700">
            Email Address <span className="text-red-700" aria-hidden="true">*</span>
          </Label>
          <Input
            id={`${idPrefix}-email`}
            type="email"
            name="email"
            autoComplete="email"
            placeholder="Email Address"
            disabled={isSubmitting}
            className="border-gray-300 focus:border-[#033097] focus:ring-[#033097]"
            required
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
            placeholder="Phone Number"
            disabled={isSubmitting}
            className="border-gray-300 focus:border-[#033097] focus:ring-[#033097]"
            required
          />
        </div>
      </div>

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

      <div className="space-y-1.5">
        <Label htmlFor={`${idPrefix}-address`} className="text-gray-700">
          Company Address
        </Label>
        <Input
          id={`${idPrefix}-address`}
          type="text"
          name="address"
          autoComplete="street-address"
          placeholder="Company Address"
          disabled={isSubmitting}
          className="border-gray-300 focus:border-[#033097] focus:ring-[#033097]"
        />
      </div>

      <div className="space-y-1.5">
        <Label htmlFor={`${idPrefix}-employees`} className="text-gray-700">
          Number of Employees
        </Label>
        <Select name="employees" disabled={isSubmitting}>
          <SelectTrigger
            id={`${idPrefix}-employees`}
            className="border-gray-300 focus:border-[#033097] focus:ring-[#033097]"
          >
            <SelectValue placeholder="Number of Employees" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1-10">1-10 employees</SelectItem>
            <SelectItem value="11-50">11-50 employees</SelectItem>
            <SelectItem value="51-100">51-100 employees</SelectItem>
            <SelectItem value="101-250">101-250 employees</SelectItem>
            <SelectItem value="251-500">251-500 employees</SelectItem>
            <SelectItem value="501+">501+ employees</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-1.5">
        <Label htmlFor={`${idPrefix}-message`} className="text-gray-700">
          Additional Information or Requirements
        </Label>
        <Textarea
          id={`${idPrefix}-message`}
          name="message"
          placeholder="Additional Information or Requirements"
          disabled={isSubmitting}
          className="border-gray-300 focus:border-[#033097] focus:ring-[#033097] min-h-[150px]"
        />
      </div>

      <Turnstile key={captchaKey} />

      <FormError message={error} />

      <Button
        type="submit"
        disabled={isSubmitting}
        className="bg-gradient-to-r from-[#033097] to-blue-600 hover:from-blue-800 hover:to-blue-700 text-white px-8 py-3 rounded-full shadow-lg hover:shadow-xl"
      >
        {isSubmitting ? "Submitting..." : "Submit Enquiry"}
      </Button>
    </form>
  )
}
