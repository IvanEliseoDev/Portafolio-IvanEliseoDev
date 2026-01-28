
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Menu, X, Mail, Github, Linkedin, Instagram, Send } from "lucide-react"
import { HeroSection } from "./Pages/portafolio/componentes/HeroSection"
import { AboutMe } from "./Pages/portafolio/componentes/AboutMe"
import { skills } from "./Pages/portafolio/types/skills.interface"
import { CustomFooter } from "./components/custom/CustomFooter"


export default function Portfolio() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const navItems = ["Home", "About", "Project", "Contact"]

  skills

  const projects = [
    {
      title: "Teslo-Shop - E-commerce",
      description: "Un fullstack E-commerce desarollado en React, y Nest JS ",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
      tags: ["React", "Nest.js", "postgres", "docker", "tanStack Query"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Sistema de Seguridad y Salud Ocupacional (SSSO)",
      description: "Sistema Web con Backend desarrollado en java con spring",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=600&h=400&fit=crop",
      tags: ["Java", "oracle", "Boostrap 5", "Spring Boot", "HTML", "CSS", "JavaScript"],
      liveUrl: "#",
      githubUrl: "#",
    },
    {
      title: "Sistema Deportivo ITR",
      description: "Sistema de escritorio elaborado en windows forms",
      image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&h=400&fit=crop",
      tags: ["C#", "SQL Server"],
      liveUrl: "#",
      githubUrl: "#",
    },
  ]

  return (
    <div className="min-h-screen bg-[#0f1419] text-white overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0f1419]/90 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 md:h-20">
            <a href="#" className="text-xl md:text-2xl font-bold text-white">
              Portofolio
            </a>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-8">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-white hover:text-[#3dd6d0] transition-colors duration-300"
                >
                  {item}
                </a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="ghost"
              size="icon"
              className="md:hidden text-white hover:bg-white/10"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#1a1f26] border-t border-[#3a3f46]">
            <div className="px-4 py-4 space-y-3">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="block py-2 text-white hover:text-[#3dd6d0] transition-colors"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <HeroSection />
      
      {/* About Section */}
      <AboutMe />
      
      {/* Skills Section */}
      <section className="py-20 md:py-32 bg-[#0f1419]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              Tools & Technologies
            </h2>
            <p className="text-gray-400 text-lg">My Profesional Skills</p>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {skills.map((skill, index) => (
              <Card
                key={index}
                className="bg-[#1a1f26] border-[#3a3f46] hover:border-[#3dd6d0]/50 transition-all duration-300 group"
              >
                <CardContent className="p-4 flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg bg-[#2a2f36] flex items-center justify-center flex-shrink-0 group-hover:bg-[#3a3f46] transition-colors">
                    <img
                      src={skill.icon || "/placeholder.svg"}
                      alt={skill.name}
                      className="w-8 h-8 object-contain"
                    />
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-white font-medium text-sm truncate">{skill.name}</h3>
                    <p className="text-gray-500 text-xs truncate">{skill.category}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="project" className="py-20 md:py-32 bg-[#151a1f]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
              My Projects
            </h2>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto">
              A showcase of my recent work and personal projects
            </p>
          </div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="bg-[#1a1f26] border-[#3a3f46] hover:border-[#3dd6d0]/50 transition-all duration-300 group overflow-hidden"
              >
                <CardContent className="p-0">
                  {/* Project Image */}
                  <div className="relative aspect-video overflow-hidden">
                    <img
                      src={project.image || "/placeholder.svg"}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1a1f26] via-transparent to-transparent opacity-60" />
                  </div>

                  {/* Project Info */}
                  <div className="p-6 space-y-4">
                    <h3 className="text-xl font-bold text-white group-hover:text-[#3dd6d0] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      {project.description}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag, tagIndex) => (
                        <span
                          key={tagIndex}
                          className="px-3 py-1 bg-[#2a2f36] text-gray-300 text-xs rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {/* Links */}
                    <div className="flex gap-3 pt-2">
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-[#3a3f46] bg-transparent text-white hover:bg-[#3dd6d0]/10 hover:border-[#3dd6d0] hover:text-[#3dd6d0] rounded-full"
                        asChild
                      >
                        <a href={project.liveUrl}>Live Demo</a>
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-[#3a3f46] bg-transparent text-white hover:bg-[#a855f7]/10 hover:border-[#a855f7] hover:text-[#a855f7] rounded-full"
                        asChild
                      >
                        <a href={project.githubUrl}>
                          <Github className="w-4 h-4 mr-1" />
                          Code
                        </a>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 md:py-32 bg-[#0f1419]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Left Content */}
            <div className="space-y-8">
              <div>
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4">
                  {"Trabajemos Juntos"}
                </h2>
                <p className="text-gray-400 text-lg">
                  Tienes algun proyecto en mente? {"Vamos"} discutamos como puedo colaborarte en tus ideas.
                </p>
              </div>

              {/* Contact Info */}
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#3dd6d0]/10 flex items-center justify-center">
                    <Mail className="w-5 h-5 text-[#3dd6d0]" />
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm">Email</p>
                    <p className="text-white">20240775@ricaldone.edu.sv</p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="flex gap-4">
                <a
                  href="https://github.com/IvanEliseoDev"
                  className="w-12 h-12 rounded-full bg-[#1a1f26] border border-[#3a3f46] flex items-center justify-center text-white hover:bg-[#3dd6d0]/10 hover:border-[#3dd6d0] hover:text-[#3dd6d0] transition-all"
                >
                  <Github className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 rounded-full bg-[#1a1f26] border border-[#3a3f46] flex items-center justify-center text-white hover:bg-[#3dd6d0]/10 hover:border-[#3dd6d0] hover:text-[#3dd6d0] transition-all"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-12 h-12 rounded-full bg-[#1a1f26] border border-[#3a3f46] flex items-center justify-center text-white hover:bg-[#3dd6d0]/10 hover:border-[#3dd6d0] hover:text-[#3dd6d0] transition-all"
                >
                  <Instagram className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Contact Form */}
            <Card className="bg-[#1a1f26] border-[#3a3f46]">
              <CardContent className="p-6 md:p-8">
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="text-sm text-gray-400">Name</label>
                      <Input
                        placeholder="Your name"
                        className="bg-[#2a2f36] border-[#3a3f46] text-white placeholder:text-gray-500 focus:border-[#3dd6d0]"
                      />
                    </div>
                    <div className="space-y-2">
                      <label className="text-sm text-gray-400">Email</label>
                      <Input
                        type="email"
                        placeholder="your@email.com"
                        className="bg-[#2a2f36] border-[#3a3f46] text-white placeholder:text-gray-500 focus:border-[#3dd6d0]"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-gray-400">Subject</label>
                    <Input
                      placeholder="Project inquiry"
                      className="bg-[#2a2f36] border-[#3a3f46] text-white placeholder:text-gray-500 focus:border-[#3dd6d0]"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm text-gray-400">Message</label>
                    <Textarea
                      placeholder="Tell me about your project..."
                      rows={5}
                      className="bg-[#2a2f36] border-[#3a3f46] text-white placeholder:text-gray-500 focus:border-[#3dd6d0] resize-none"
                    />
                  </div>
                  <Button className="w-full bg-[#3dd6d0] hover:bg-[#3dd6d0]/90 text-[#0f1419] font-semibold rounded-full">
                    <Send className="w-4 h-4 mr-2" />
                    Send Message
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <CustomFooter />
    </div>
  )
}
