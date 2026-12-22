"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import SuccessAnimation from "@/components/success-animation"
import Turnstile from "@/components/turnstile"
import { useEnquiryForm } from "@/hooks/use-enquiry-form"

export default function EnquirePageForm() {
  const { handleSubmit, isSubmitting, isSuccess, error, captchaKey } = useEnquiryForm("enquire")

  if (isSuccess) return <SuccessAnimation message="Your enquiry has been submitted successfully!" />

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <Input
          type="text"
          name="company"
          placeholder="Company Name *"
          disabled={isSubmitting}
          className="border-gray-300 focus:border-[#033097] focus:ring-[#033097]"
          required
        />
        <Input
          type="text"
          name="name"
          placeholder="Contact Person *"
          disabled={isSubmitting}
          className="border-gray-300 focus:border-[#033097] focus:ring-[#033097]"
          required
        />
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        <Input
          type="email"
          name="email"
          placeholder="Email Address *"
          disabled={isSubmitting}
          className="border-gray-300 focus:border-[#033097] focus:ring-[#033097]"
          required
        />
        <Input
          type="tel"
          name="phone"
          placeholder="Phone Number *"
          disabled={isSubmitting}
          className="border-gray-300 focus:border-[#033097] focus:ring-[#033097]"
          required
        />
      </div>

      <Select name="certification" required disabled={isSubmitting}>
        <SelectTrigger className="border-gray-300 focus:border-[#033097] focus:ring-[#033097]">
          <SelectValue placeholder="Certification Type *" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="iso-9001">ISO 9001 - Quality Management</SelectItem>
          <SelectItem value="iso-14001">ISO 14001 - Environmental Management</SelectItem>
          <SelectItem value="iso-22000">ISO 22000 - Food Safety Management</SelectItem>
          <SelectItem value="iso-27001">ISO 27001 - Information Security</SelectItem>
          <SelectItem value="iso-28000">ISO 28000 - Supply Chain Security</SelectItem>
          <SelectItem value="iso-31000">ISO 31000 - Risk Management</SelectItem>
          <SelectItem value="iso-20000">ISO 20000 - IT Service Management</SelectItem>
          <SelectItem value="iso-50001">ISO 50001 - Energy Management</SelectItem>
          <SelectItem value="iso-45001">ISO 45001 - Occupational Health & Safety</SelectItem>
          <SelectItem value="haccp">HACCP - Food Safety</SelectItem>
          <SelectItem value="gmp">GMP - Good Manufacturing Practice</SelectItem>
          <SelectItem value="glp">GLP - Good Laboratory Practice</SelectItem>
          <SelectItem value="ohsas-18001">OHSAS 18001 - Occupational Health & Safety</SelectItem>
          <SelectItem value="sa-8000">SA 8000 - Social Accountability</SelectItem>
        </SelectContent>
      </Select>

      <Input
        type="text"
        name="address"
        placeholder="Company Address"
        disabled={isSubmitting}
        className="border-gray-300 focus:border-[#033097] focus:ring-[#033097]"
      />

      <Select name="employees" disabled={isSubmitting}>
        <SelectTrigger className="border-gray-300 focus:border-[#033097] focus:ring-[#033097]">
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

      <Textarea
        name="message"
        placeholder="Additional Information or Requirements"
        disabled={isSubmitting}
        className="border-gray-300 focus:border-[#033097] focus:ring-[#033097] min-h-[150px]"
      />

      <Turnstile key={captchaKey} />

      {error && (
        <p role="alert" className="text-sm text-red-600">
          {error}
        </p>
      )}

      <Button
        type="submit"
        disabled={isSubmitting}
        className="bg-gradient-to-r from-[#033097] to-blue-600 hover:from-blue-800 hover:to-blue-700 text-white px-8 py-3 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl"
      >
        {isSubmitting ? "Submitting..." : "Submit Enquiry"}
      </Button>
    </form>
  )
}
