import type { Metadata } from "next"
import Header from "@/components/header"
import Footer from "@/components/footer"
import EnquirePageForm from "@/components/enquire-page-form"
import { CheckCircle } from "lucide-react"
import { Phone } from "lucide-react" // Import Phone component

export const metadata: Metadata = {
  title: "Enquire Now - MM Solutions",
  description: "Request a quote for ISO certification services from MM Solutions. Fast and professional service.",
}

export default function EnquirePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-[#033097] via-blue-600 to-blue-800 py-16 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-4">Enquire Now</h1>
            <p className="text-xl text-blue-100">Get a personalized quote for your certification needs</p>
          </div>
        </div>
      </section>

      {/* Enquiry Form Section */}
      <section className="py-16 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Enquiry Form */}
            <div className="min-w-0 bg-white rounded-lg shadow-lg p-5 sm:p-8">
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-[#033097] mb-2">Request a Quote</h2>
                <p className="text-gray-600">
                  Fill out the form below and our team will provide you with a customized quote for your certification
                  needs.
                </p>
              </div>

              <EnquirePageForm />
            </div>

            {/* Benefits and Information */}
            <div className="space-y-8">
              <div className="bg-white rounded-lg shadow-lg p-5 sm:p-8">
                <h2 className="text-2xl font-bold text-[#033097] mb-6">Why Choose MM Solutions?</h2>

                <div className="space-y-4">
                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-gray-800">Expert Consultation</h3>
                      <p className="text-gray-600">
                        Our team of experienced consultants provides personalized guidance throughout the certification
                        process.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-gray-800">Competitive Pricing</h3>
                      <p className="text-gray-600">
                        We offer cost-effective certification solutions without compromising on quality or service.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-gray-800">Quick Turnaround</h3>
                      <p className="text-gray-600">
                        Efficient certification process with minimal disruption to your business operations.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-gray-800">Comprehensive Support</h3>
                      <p className="text-gray-600">
                        End-to-end assistance from initial consultation to successful certification.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-3">
                    <CheckCircle className="h-6 w-6 text-green-500 flex-shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-semibold text-gray-800">Post-Certification Services</h3>
                      <p className="text-gray-600">
                        Ongoing support for maintaining compliance and handling surveillance audits.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-[#033097] to-blue-600 rounded-lg shadow-lg p-5 sm:p-8 text-white">
                <h2 className="text-2xl font-bold mb-4">Get a Fast Response</h2>
                <p className="mb-6">
                  Our team typically responds to all enquiries within 24 hours. For urgent matters, please call us
                  directly.
                </p>
                <div className="flex items-center space-x-2">
                  <Phone className="h-5 w-5" />
                  <a href="tel:+919313001773" className="font-semibold hover:underline">
                    +91 9313001773
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  )
}
