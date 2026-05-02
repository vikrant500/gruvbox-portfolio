"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Loader2 } from "lucide-react"
import { sendEmail } from "@/lib/emailjs"
import { toast } from "sonner"
import ProfileCard from "@/components/ui/profile-card"

export function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)

    if (!formData.firstName || !formData.lastName || !formData.email || !formData.message) {
      toast.error("Please fill in all fields")
      setIsSubmitting(false)
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      toast.error("Please enter a valid email address")
      setIsSubmitting(false)
      return
    }

    try {
      console.log("Submitting form with data:", formData)
      await sendEmail(formData)
      toast.success("message sent")
      setFormData({ firstName: "", lastName: "", email: "", subject: "", message: "" })
    } catch (error: any) {
      console.error("Form submission error:", error)
      toast.error("there was an error, please try again later")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const inputClass =
    "bg-dracula-selection/60 border-dracula-green/20 text-dracula-foreground placeholder:text-dracula-comment focus:border-dracula-green focus:ring-dracula-green transition-all duration-200"

  return (
    <section className="py-12 md:py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.25, 1, 0.5, 1] }}
          viewport={{ once: true }}
          className="text-center mb-12 md:mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-dracula-green to-dracula-cyan bg-clip-text text-transparent">
            Get In Touch
          </h2>
          <p className="text-lg md:text-xl text-dracula-foreground/70">{"Let's work together on your next project"}</p>
        </motion.div>

        {/* Profile card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
          viewport={{ once: true }}
          className="mb-16 md:mb-20"
        >
          <ProfileCard />
        </motion.div>

        <div className="max-w-2xl mx-auto">
          {/* Message form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 1, 0.5, 1] }}
            viewport={{ once: true }}
          >
            <Card className="backdrop-blur-lg bg-dracula-current/50 border-dracula-green/20 hover:border-dracula-cyan hover:shadow-lg hover:shadow-dracula-green/10 transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-xl md:text-2xl text-dracula-green">Send a Message</CardTitle>
                <CardDescription className="text-dracula-foreground/70">
                  {"I'll get back to you as soon as possible"}
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form className="space-y-6" onSubmit={handleSubmit}>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="firstName" className="text-dracula-foreground">First Name</Label>
                      <Input id="firstName" name="firstName" value={formData.firstName} onChange={handleChange} placeholder="John" className={inputClass} />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="lastName" className="text-dracula-foreground">Last Name</Label>
                      <Input id="lastName" name="lastName" value={formData.lastName} onChange={handleChange} placeholder="Doe" className={inputClass} />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email" className="text-dracula-foreground">Email</Label>
                    <Input id="email" name="email" value={formData.email} onChange={handleChange} type="email" placeholder="john@example.com" className={inputClass} />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="subject" className="text-dracula-foreground">Subject</Label>
                    <Input id="subject" name="subject" value={formData.subject} onChange={handleChange} placeholder="Project Collaboration" className={inputClass} />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="message" className="text-dracula-foreground">Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about your project..."
                      rows={5}
                      className={`${inputClass} resize-none`}
                    />
                  </div>

                  <motion.div whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.99 }}>
                    <Button
                      type="submit"
                      size="lg"
                      disabled={isSubmitting}
                      className="w-full bg-dracula-green text-dracula-bg hover:bg-dracula-cyan hover:scale-[1.02] transition-all duration-200 shadow-lg shadow-dracula-green/25 font-semibold"
                    >
                      {isSubmitting ? (
                        <span className="inline-flex items-center space-x-2">
                          <Loader2 className="w-4 h-4 animate-spin" />
                          <span>Sending...</span>
                        </span>
                      ) : (
                        "Send Message"
                      )}
                    </Button>
                  </motion.div>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
