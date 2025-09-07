"use client";

import { motion } from "motion/react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Github,
  Linkedin,
  Code,
  MessageCircle,
  ExternalLink,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { useState } from "react";
import { toast } from "sonner@2.0.3";

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Using EmailJS to send emails directly to your inbox
      const response = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          service_id: 'service_portfolio', // Replace with your EmailJS service ID
          template_id: 'template_contact', // Replace with your EmailJS template ID
          user_id: 'your_public_key', // Replace with your EmailJS public key
          template_params: {
            from_name: formData.name,
            from_email: formData.email,
            subject: formData.subject,
            message: formData.message,
            to_email: 'yameenaabbas786@gmail.com'
          }
        })
      });

      if (response.ok) {
        setFormData({ name: "", email: "", subject: "", message: "" });
        toast.success("Message sent successfully! I'll get back to you soon.");
      } else {
        throw new Error('Failed to send email');
      }
      
    } catch (error) {
      console.error('Email sending failed:', error);
      
      // Fallback to mailto
      const mailtoLink = `mailto:yameenaabbas786@gmail.com?subject=${encodeURIComponent(formData.subject)}&body=${encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
      )}`;
      
      window.location.href = mailtoLink;
      toast.success("Email client opened! Your message is ready to send.");
      setFormData({ name: "", email: "", subject: "", message: "" });
      
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  return (
    <section
      id="contact"
      className="relative py-28 bg-section-background overflow-hidden"
    >
      {/* Background decorations */}
      <div className="absolute -top-40 -left-40 w-96 h-96 bg-gray-500/5 rounded-full blur-3xl animate-pulse" />
      <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-gray-600/5 rounded-full blur-3xl animate-pulse delay-2000" />

      <div className="container mx-auto px-6 md:px-10 relative z-10">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <motion.div
            className="text-center mb-20"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 bg-stone-100 text-stone-600 rounded-full text-sm font-medium shadow-sm border border-stone-200"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.4 }}
              whileHover={{ scale: 1.05 }}
            >
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              >
                <MessageCircle className="w-4 h-4" />
              </motion.div>
              Get In Touch
            </motion.div>

            <h2 className="text-4xl lg:text-5xl font-bold text-gray-600 text-center">
              Let's Create Something Amazing Together
            </h2>
            
            <div className="w-20 h-1 bg-gradient-to-r from-gray-600 to-gray-700 mx-auto rounded-full mt-4"></div>
            
            <p className="text-lg text-muted-foreground mt-6 max-w-2xl mx-auto">
              Ready to bring your ideas to life? I'm always excited to collaborate 
              on innovative projects and connect with fellow developers and designers.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16">
            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="space-y-8"
            >
              <div>
                <h3 className="text-2xl font-semibold mb-4 text-gray-700">Say Hello 👋</h3>
                <p className="text-lg leading-relaxed">
                  Whether you have a project in mind, want to discuss opportunities, 
                  or simply want to connect over coffee and code, I'd love to hear from you. 
                  Let's turn your digital dreams into reality!
                </p>
              </div>

              {/* Contact Methods */}
              <div className="space-y-6">
                {[
                  {
                    icon: <Mail className="w-5 h-5" />,
                    title: "Email",
                    value: "yameenaabbas786@gmail.com",
                    description: "Drop me a line for collaborations and opportunities",
                    href: "mailto:yameenaabbas786@gmail.com",
                    color: "from-gray-500 to-gray-600"
                  },
                  {
                    icon: <Phone className="w-5 h-5" />,
                    title: "Phone",
                    value: "+91-8765534346",
                    description: "Let's have a quick chat about your project",
                    href: "tel:+918765534346",
                    color: "from-gray-600 to-gray-700"
                  },
                  {
                    icon: <MapPin className="w-5 h-5" />,
                    title: "Location",
                    value: "Lucknow, India",
                    description: "Available for remote work worldwide",
                    color: "from-gray-700 to-gray-800"
                  },
                ].map((item, i) => (
                  <motion.div
                    key={i}
                    className="group"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1, duration: 0.5 }}
                  >
                    <div className="flex items-start gap-4 p-4 bg-card rounded-xl border border-border hover:shadow-md transition-all">
                      <div className={`w-12 h-12 bg-gradient-to-r ${item.color} rounded-full flex items-center justify-center text-white shadow-md`}>
                        {item.icon}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-semibold text-foreground mb-1">{item.title}</h4>
                        {item.href ? (
                          <a
                            href={item.href}
                            className="text-gray-700 hover:text-gray-600 transition-colors font-medium mb-1 block"
                          >
                            {item.value}
                          </a>
                        ) : (
                          <p className="text-gray-700 font-medium mb-1">{item.value}</p>
                        )}
                        <p className="text-sm text-muted-foreground">{item.description}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Social Links with Descriptions */}
              <div>
                <h4 className="font-semibold mb-6 text-gray-700 text-lg">Connect With Me</h4>
                <div className="space-y-4">
                  {[
                    {
                      href: "https://github.com/yameenaabbas",
                      icon: <Github size={20} />,
                      name: "GitHub",
                      description: "Explore my coding playground and open source contributions",
                      color: "from-gray-700 to-gray-900"
                    },
                    {
                      href: "https://www.linkedin.com/in/yameena-abbas-1a52b4306",
                      icon: <Linkedin size={20} />,
                      name: "LinkedIn",
                      description: "Let's connect professionally and expand our networks",
                      color: "from-gray-600 to-gray-800"
                    },
                    {
                      href: "https://leetcode.com/yameena_abbas/",
                      icon: <Code size={20} />,
                      name: "LeetCode",
                      description: "Check out my problem-solving skills and algorithms practice",
                      color: "from-gray-500 to-gray-700"
                    },
                  ].map((social, i) => (
                    <motion.a
                      key={i}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center gap-4 p-4 bg-card rounded-xl border border-border hover:shadow-md transition-all"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.5 + i * 0.1, duration: 0.4 }}
                    >
                      <div className={`w-12 h-12 bg-gradient-to-r ${social.color} rounded-full flex items-center justify-center text-white shadow-md group-hover:scale-110 transition-transform`}>
                        {social.icon}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h5 className="font-semibold text-foreground">{social.name}</h5>
                          <ExternalLink className="w-4 h-4 text-muted-foreground group-hover:text-gray-700 transition-colors" />
                        </div>
                        <p className="text-sm text-muted-foreground">{social.description}</p>
                      </div>
                    </motion.a>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Card className="bg-card/70 backdrop-blur-sm shadow-xl border border-border">
                <CardHeader>
                  <CardTitle className="text-xl font-semibold text-gray-700 flex items-center gap-2">
                    <Send className="w-5 h-5" />
                    Send Me a Message
                  </CardTitle>
                  <p className="text-muted-foreground">
                    Have a project in mind? Let's discuss how we can work together.
                  </p>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label htmlFor="name">Name</Label>
                        <Input
                          id="name"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Your name"
                          required
                          className="border-border focus:border-gray-600 focus:ring-gray-600/20"
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          name="email"
                          type="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="your@email.com"
                          required
                          className="border-border focus:border-gray-600 focus:ring-gray-600/20"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="subject">Subject</Label>
                      <Input
                        id="subject"
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        placeholder="What's this about?"
                        required
                        className="border-border focus:border-gray-600 focus:ring-gray-600/20"
                      />
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Tell me about your project, ideas, or just say hello!"
                        rows={5}
                        required
                        className="border-border focus:border-gray-600 focus:ring-gray-600/20 resize-none"
                      />
                    </div>

                    <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                      <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-700 hover:to-gray-800 transition-all text-white shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
                        size="lg"
                      >
                        <Send className={`w-4 h-4 mr-2 ${isSubmitting ? 'animate-spin' : ''}`} />
                        {isSubmitting ? 'Sending...' : 'Send Message'}
                      </Button>
                    </motion.div>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}