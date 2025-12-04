import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Eye, Activity, FileText, Users, Lightbulb, HeartPulse } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Skip to main content link for keyboard navigation */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-sky-600 focus:text-white focus:rounded-md focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2"
      >
        Skip to main content
      </a>
      <header className="bg-white border-b border-[#E2E8F0] py-4 px-4" role="banner">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl md:text-3xl font-bold text-[#2563EB] text-center">Eye Help Low Vision</h1>
        </div>
      </header>

      {/* Hero Section */}
      <main id="main-content" role="main">
        <section className="relative bg-gradient-to-br from-[#DCEBFA] via-[#E8F4FD] to-[#F0F9FF] py-20 px-4 md:py-32" aria-labelledby="hero-heading">
          <div className="max-w-6xl mx-auto">
            <div className="text-center max-w-4xl mx-auto">
              <h2 id="hero-heading" className="text-4xl md:text-5xl lg:text-6xl font-bold text-[#2563EB] mb-8 text-balance">
                Understanding Low Vision
              </h2>
            <div className="space-y-6 text-lg md:text-xl text-[#1E293B] leading-relaxed">
              <p className="text-balance">
                Low Vision refers to a visual impairment that cannot be fully corrected with regular glasses, contact
                lenses, medication, or surgery. It is not complete blindness—people with low vision still have usable
                sight—but they often struggle with everyday tasks such as reading, driving, recognizing faces, or
                navigating their environment.
              </p>
              <p className="text-balance">
                Low Vision can result from macular degeneration, diabetic retinopathy, glaucoma, inherited retinal
                diseases, stroke, or other medical conditions.
              </p>
              <p className="text-balance">
                Patients with low vision benefit from specialized care, customized visual solutions, and tailored
                training to help them use their remaining vision effectively and confidently.
              </p>
            </div>
            <div className="flex justify-center gap-8 mt-12 flex-wrap" role="list" aria-label="Key services">
              <div className="flex flex-col items-center gap-3" role="listitem">
                <div className="w-16 h-16 rounded-full bg-white/80 flex items-center justify-center shadow-lg" aria-hidden="true">
                  <Eye className="w-8 h-8 text-[#4A90E2]" />
                </div>
                <span className="text-sm font-medium text-[#475569]">Vision Care</span>
              </div>
              <div className="flex flex-col items-center gap-3" role="listitem">
                <div className="w-16 h-16 rounded-full bg-white/80 flex items-center justify-center shadow-lg" aria-hidden="true">
                  <Activity className="w-8 h-8 text-[#4A90E2]" />
                </div>
                <span className="text-sm font-medium text-[#475569]">Health Focus</span>
              </div>
              <div className="flex flex-col items-center gap-3" role="listitem">
                <div className="w-16 h-16 rounded-full bg-white/80 flex items-center justify-center shadow-lg" aria-hidden="true">
                  <HeartPulse className="w-8 h-8 text-[#4A90E2]" />
                </div>
                <span className="text-sm font-medium text-[#475569]">Patient Support</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How We Treat Low Vision Section */}
      <section className="py-20 px-4 bg-white" aria-labelledby="treatment-heading">
        <div className="max-w-6xl mx-auto">
          <h2 id="treatment-heading" className="text-3xl md:text-4xl font-bold text-[#2563EB] mb-12 text-center text-balance">
            How We Treat Low Vision
          </h2>
          <div className="grid md:grid-cols-2 gap-8" role="list">
            <Card className="p-6 shadow-md hover:shadow-lg transition-shadow" role="listitem">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#DCEBFA] flex items-center justify-center flex-shrink-0" aria-hidden="true">
                  <FileText className="w-6 h-6 text-[#4A90E2]" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-[#1E293B] mb-2">Comprehensive Evaluations</h3>
                  <p className="text-[#64748B] leading-relaxed">
                    Comprehensive low-vision evaluations to understand your unique needs
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 shadow-md hover:shadow-lg transition-shadow" role="listitem">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#DCEBFA] flex items-center justify-center flex-shrink-0" aria-hidden="true">
                  <Users className="w-6 h-6 text-[#4A90E2]" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-[#1E293B] mb-2">Customized Vision Plans</h3>
                  <p className="text-[#64748B] leading-relaxed">
                    Tailored vision plans for daily activities such as reading, driving, and mobility
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 shadow-md hover:shadow-lg transition-shadow" role="listitem">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#DCEBFA] flex items-center justify-center flex-shrink-0" aria-hidden="true">
                  <Eye className="w-6 h-6 text-[#4A90E2]" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-[#1E293B] mb-2">Specialized Devices</h3>
                  <p className="text-[#64748B] leading-relaxed">
                    Prescription of specialized low-vision devices (magnifiers, filters, telescopic lenses, etc.)
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 shadow-md hover:shadow-lg transition-shadow" role="listitem">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#DCEBFA] flex items-center justify-center flex-shrink-0" aria-hidden="true">
                  <Lightbulb className="w-6 h-6 text-[#4A90E2]" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-[#1E293B] mb-2">High-Powered Optical Aids</h3>
                  <p className="text-[#64748B] leading-relaxed">
                    High-powered optical aids designed to improve clarity and contrast
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 shadow-md hover:shadow-lg transition-shadow" role="listitem">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#DCEBFA] flex items-center justify-center flex-shrink-0" aria-hidden="true">
                  <Activity className="w-6 h-6 text-[#4A90E2]" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-[#1E293B] mb-2">Device Training</h3>
                  <p className="text-[#64748B] leading-relaxed">
                    Training on how to effectively use low-vision devices in everyday life
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-6 shadow-md hover:shadow-lg transition-shadow" role="listitem">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-[#DCEBFA] flex items-center justify-center flex-shrink-0" aria-hidden="true">
                  <HeartPulse className="w-6 h-6 text-[#4A90E2]" />
                </div>
                <div>
                  <h3 className="font-semibold text-lg text-[#1E293B] mb-2">Ongoing Support</h3>
                  <p className="text-[#64748B] leading-relaxed">
                    Ongoing support, follow-up care, and adjustments tailored to the patient's needs
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* What We Offer Section */}
      <section className="py-20 px-4 bg-gradient-to-b from-white to-[#F8FAFC]" aria-labelledby="offer-heading">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="order-2 md:order-1">
              <div className="bg-white rounded-2xl shadow-lg overflow-hidden p-1 border border-slate-100">
                <img
                  src="/brett-mills.jpeg"
                  alt="Dr. Brett Mills, OD, optometrist at Eye Help Low Vision"
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
            </div>
            <div className="order-1 md:order-2">
              <h2 id="offer-heading" className="text-3xl md:text-4xl font-bold text-[#2563EB] mb-6 text-balance">What We Offer</h2>
              <div className="space-y-4 text-[#1E293B] leading-relaxed text-lg">
                <p className="text-balance">
                  "If you're looking for a quality optometrist in Rogers, AR, come and meet Dr. Brett Mills, OD, at Eye
                  Help Low Vision.
                </p>
                <p className="text-balance">
                  Dr. Mills does exactly what it sounds like—help you see better. His team is versed in helping those
                  with low vision and severe sight issues. Whether you're looking for glasses or contacts, Dr. Mills and
                  his team will prescribe you something that solves your issues. We want you to see well when you're
                  reading, driving, and going about your day.
                </p>
                <p className="text-balance">Contact Dr. Mills and his team to schedule an appointment!"</p>
              </div>
              <Button 
                size="lg" 
                className="mt-8 bg-sky-600 hover:bg-sky-700 text-white font-medium rounded-full px-6 py-3 shadow-md hover:shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2"
                asChild
              >
                <a href="#contact" aria-label="Schedule an appointment - scrolls to contact information">Schedule Appointment</a>
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Hours & Contact Section */}
      <section id="contact" className="bg-gradient-to-b from-sky-50 to-white py-16 px-4 scroll-mt-20" aria-labelledby="contact-heading">
        <div className="max-w-4xl mx-auto">
          <h2 id="contact-heading" className="text-3xl md:text-4xl font-bold text-[#2563EB] mb-12 text-center text-balance">
            Office Hours & Contact Information
          </h2>
          <Card className="p-8 shadow-xl bg-white">
            <div className="flex flex-col items-center gap-8">
              <div className="w-full max-w-md space-y-3 text-center">
                <h3 className="text-xl font-semibold text-[#2563EB] mb-4">Office Hours</h3>
                <div className="space-y-2 text-[#1E293B]">
                  <div className="flex justify-between items-center border-b border-[#E2E8F0] pb-2">
                    <span className="font-medium">Mon - Thu</span>
                    <span className="text-[#64748B]">9:00 am - 5:00 pm</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-[#E2E8F0] pb-2">
                    <span className="font-medium">Friday</span>
                    <span className="text-[#64748B]">9:00 am - 3:00 pm</span>
                  </div>
                  <div className="flex justify-between items-center border-b border-[#E2E8F0] pb-2">
                    <span className="font-medium">Sat - Sun</span>
                    <span className="text-[#64748B]">Closed</span>
                  </div>
                </div>
              </div>
              <div className="text-center space-y-4">
                <p className="text-lg text-[#64748B]">Ready to improve your vision? Contact us today!</p>
                <Button
                  size="lg"
                  className="bg-sky-600 hover:bg-sky-700 text-white font-medium rounded-full px-6 py-3 shadow-md hover:shadow-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-sky-500 focus:ring-offset-2"
                  asChild
                >
                  <a href="tel:+14792085035" aria-label="Call Eye Help Low Vision at 479-208-5035">Call: (479) 208-5035</a>
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </section>
      </main>

      {/* Footer */}
      <footer className="bg-[#1E293B] text-white py-8 px-4" role="contentinfo">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <p className="text-[#CBD5E1]">Eye Help Low Vision</p>
              <p className="text-[#CBD5E1] mt-1">101 W Walnut St, Rogers, AR 72756</p>
              <p className="text-[#CBD5E1] mt-1">(479) 208-5035</p>
              <p className="text-[#94A3B8] mt-4 text-sm">
                Quality vision care for those with low vision and severe sight issues
              </p>
            </div>
            <div className="flex-shrink-0">
              <img
                src="/low-vision-payment.png"
                alt="Accepted payment methods"
                className="h-auto max-w-[300px] md:max-w-none"
              />
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
