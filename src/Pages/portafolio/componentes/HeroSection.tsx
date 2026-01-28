import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Download } from "lucide-react"

export const HeroSection = () => {
  return (
    <>
    <section
        id="home"
        className="min-h-screen pt-20 md:pt-0 flex items-center relative overflow-hidden"
      >
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0f1419] via-[#0f1419] to-[#0d4a4a] opacity-80" />
        <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-[#134e4a]/40 to-transparent" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20 relative z-10 w-full">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6 md:space-y-8">
              {/* Quote Badge */}
              <div className="inline-flex items-center gap-3 bg-[#1a1f26]/80 backdrop-blur-sm px-4 py-2 rounded-full border border-[#3a3f46]">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center overflow-hidden">
                  <img
                    src="/Gemini_Generated_Image_n0lqsjn0lqsjn0lq.png"
                    alt="Avatar"
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="text-sm text-gray-300">{'"Avoid or just undertake it"'}</span>
              </div>

              {/* Main Heading */}
              <div>
                <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
                  <span className="text-white">{"HOLA, YO SOY"}</span>
                  <span className="text-[#3dd6d0]">IVAN HERNANDEZ</span>
                </h1>
              </div>

              {/* Bio */}
              <p className="text-gray-400 text-base md:text-lg leading-relaxed max-w-xl">
                {"HOLA SOY IVAN HERNANDEZ, un estudiante del Instituto Tecnico Ricaldone, Apasionado por la creación de aplicaciones modernas y de alto rendimiento que priorizan la experiencia del usuario. Con más de 2 años de experiencia práctica y 4 proyectos finalizados, combino la precisión técnica con la creatividad para desarrollar soluciones escalables. Me especializo en integrar tecnologías de IA y Machine Learning en productos digitales funcionales y estéticos. Mi lema: trabajar con el corazón y crear con la mente."}
              </p>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-4">
                <Button
                  variant="outline"
                  className="border-[#3a3f46] bg-transparent text-white hover:bg-[#3dd6d0]/10 hover:border-[#3dd6d0] hover:text-[#3dd6d0] rounded-full px-6 py-2 h-auto"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download CV
                </Button>
                <Button
                  variant="outline"
                  className="border-[#3a3f46] bg-transparent text-white hover:bg-[#3dd6d0]/10 hover:border-[#3dd6d0] hover:text-[#3dd6d0] rounded-full px-6 py-2 h-auto"
                >
                  Explore My Projects
                  <ArrowRight className="w-4 h-4 ml-2" />
                </Button>
              </div>
            </div>

            {/* Right Content - Profile Card */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                {/* Gradient border effect */}
                <div className="absolute -inset-1 bg-gradient-to-br from-[#a855f7] via-[#3dd6d0] to-[#a855f7] rounded-3xl opacity-70 blur-sm" />
                
                <Card className="relative bg-[#1a1f26] border-0 rounded-3xl overflow-hidden w-[280px] md:w-[320px]">
                  <CardContent className="p-0">
                    {/* Top section with name */}
                    <div className="relative pt-6 pb-4 text-center bg-gradient-to-b from-[#1a1f26] to-[#151a1f]">
                      <h2 className="text-2xl md:text-3xl font-bold tracking-wider text-white">IVAN HERNANDEZ</h2>
                      <p className="text-gray-400 text-sm">FullStack Developer</p>
                    </div>

                    {/* Profile Image */}
                    <div className="relative aspect-square overflow-hidden">
                      <img
                        src="/Gemini_Generated_Image_n0lqsjn0lqsjn0lq.png"
                        alt="IVAN PROFILE"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#1a1f26] via-transparent to-transparent" />
                    </div>

                    {/* Bottom section */}
                    <div className="relative px-4 py-4 bg-[#1a1f26]/95 backdrop-blur-sm flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center overflow-hidden">
                          <img
                            src="/Gemini_Generated_Image_n0lqsjn0lqsjn0lq.png"
                            alt="Avatar"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div>
                          <p className="text-white text-sm font-medium">@IvanEliseoDev</p>
                          <div className="flex items-center gap-1">
                            <span className="w-2 h-2 bg-green-500 rounded-full" />
                            <span className="text-xs text-gray-400">Online</span>
                          </div>
                        </div>
                      </div>
                      <Button
                        size="sm"
                        className="bg-white/10 hover:bg-white/20 text-white border-0 rounded-full text-xs"
                      >
                        Contact Me
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

    </>
  )
}
