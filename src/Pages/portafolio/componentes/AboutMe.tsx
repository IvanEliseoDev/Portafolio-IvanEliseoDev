import { Card, CardContent } from '@/components/ui/card'


export const AboutMe = () => {
  return (
    <>
    <section id="about" className="py-20 md:py-32 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="relative">
            {/* Purple border glow card */}
            <div className="absolute -inset-1 bg-gradient-to-r from-[#a855f7] via-[#a855f7]/50 to-[#a855f7] rounded-3xl opacity-30" />
            
            <Card className="relative bg-[#1a1f26] border-[#a855f7]/30 border rounded-3xl overflow-hidden">
              <CardContent className="p-8 md:p-12 lg:p-16">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                  {/* Left Content */}
                  <div className="space-y-8">
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white">
                      About Me
                    </h2>

                    <p className="text-gray-400 text-base md:text-lg leading-relaxed">
                      {"Soy Iván Hernández, un desarrollador Fullstack de El Salvador y estudiante de tercer año en la especialidad de Desarrollo de Software del Instituto Técnico Ricaldone. Mi trayectoria se define por una evolución constante: desde la creación de aplicaciones de escritorio hasta el despliegue de plataformas web robustas y escalables."}
                    </p>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-8">
                      <div>
                        <div className="flex items-baseline">
                          <span className="text-4xl md:text-5xl font-bold text-white">4</span>
                          <span className="text-2xl md:text-3xl font-bold text-[#a855f7]">+</span>
                        </div>
                        <p className="text-sm text-gray-400 mt-1">Proyectos finalizados</p>
                      </div>
                      <div>
                        <div className="flex items-baseline">
                          <span className="text-4xl md:text-5xl font-bold text-white">2</span>
                          <span className="text-2xl md:text-3xl font-bold text-[#a855f7]">+</span>
                        </div>
                        <p className="text-sm text-gray-400 mt-1">Años de experiencia</p>
                      </div>
                    </div>

                    <p className="text-gray-500 italic">
                      Trabajando con el corazon, creando con la mente
                    </p>
                  </div>

                  {/* Right Content - ID Badge */}
                  <div className="flex justify-center lg:justify-end">
                    <div className="relative">
                      {/* Lanyard */}
                      <div className="absolute left-1/2 -translate-x-1/2 -top-20 w-1 h-24 bg-[#2a2f36] rounded-full" />
                      <div className="absolute left-1/2 -translate-x-1/2 -top-24 w-6 h-6 bg-[#1a1f26] rounded-full border-4 border-[#3a3f46]" />
                      
                      {/* Gradient border effect */}
                      <div className="absolute -inset-1 bg-gradient-to-br from-[#a855f7]/50 via-transparent to-[#3dd6d0]/50 rounded-2xl opacity-60" />
                      
                      <Card className="relative bg-[#1a1f26] border-[#3a3f46] rounded-2xl overflow-hidden w-[200px] md:w-[240px]">
                        <CardContent className="p-0">
                          {/* Profile Image */}
                          <div className="relative aspect-square overflow-hidden">
                            <img
                              src="/Gemini_Generated_Image_n0lqsjn0lqsjn0lq.png"
                              alt="Profile Badge"
                              className="w-full h-full object-cover grayscale"
                            />
                          </div>

                          {/* Badge Info */}
                          <div className="p-4 text-center bg-gradient-to-b from-[#1a1f26] to-[#252a31]">
                            <div className="bg-[#a855f7]/20 rounded-lg py-2 px-4">
                              <p className="text-[#a855f7] font-bold text-sm">Full Stack</p>
                              <p className="text-[#3dd6d0] font-semibold text-xs">Web Development</p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

    </>
  )
}
