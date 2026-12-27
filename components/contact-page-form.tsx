"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import SuccessAnimation from "@/components/success-animation"
import Turnstile from "@/components/turnstile"
import { useEnquiryForm } from "@/hooks/use-enquiry-form"

export default function ContactPageForm() {
  const { handleSubmit, isSubmitting, isSuccess, error, captchaKey } = useEnquiryForm("contact")

  if (isSuccess) return <SuccessAnimation message="Your message has been sent successfully!" />

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid md:grid-cols-2 gap-6">
        <Input
          type="text"
          name="name"
          placeholder="Enter your name *"
          disabled={isSubmitting}
          className="border-gray-300 focus:border-[#033097] focus:ring-[#033097]"
          required
        />
        <Input
          type="email"
          name="email"
          placeholder="Enter your email *"
          disabled={isSubmitting}
          className="border-gray-300 focus:border-[#033097] focus:ring-[#033097]"
          required
        />
      </div>

      <Input
        type="tel"
        name="phone"
        placeholder="Enter your phone *"
        disabled={isSubmitting}
        className="border-gray-300 focus:border-[#033097] focus:ring-[#033097]"
        required
      />

      <Select name="certification" disabled={isSubmitting}>
        <SelectTrigger className="border-gray-300 focus:border-[#033097] focus:ring-[#033097]">
          <SelectValue placeholder="Select Service" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="iso-9001">ISO 9001 Certification</SelectItem>
          <SelectItem value="iso-14001">ISO 14001 Certification</SelectItem>
          <SelectItem value="iso-22000">ISO 22000 Certification</SelectItem>
          <SelectItem value="iso-27001">ISO 27001 Certification</SelectItem>
          <SelectItem value="iso-45001">ISO 45001 Certification</SelectItem>
          <SelectItem value="other">Other Services</SelectItem>
        </SelectContent>
      </Select>

      <Textarea
        name="message"
        placeholder="Message *"
        disabled={isSubmitting}
        className="border-gray-300 focus:border-[#033097] focus:ring-[#033097] min-h-[150px]"
        required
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
        {isSubmitting ? "Submitting..." : "Submit"}
      </Button>
    </form>
  )
}
