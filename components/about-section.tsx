import AnimateOnScroll from "@/components/animate-on-scroll"
import Image from "next/image"

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <AnimateOnScroll>
            <div className="relative h-[400px] lg:h-[500px] rounded-lg overflow-hidden">
              <Image
                src="/placeholder.svg?height=1000&width=800"
                alt="Downtown Digital Den team working together"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <div className="w-24 h-1 bg-primary mb-4"></div>
                <h3 className="text-2xl font-bold">The Digital Den Team</h3>
              </div>
            </div>
          </AnimateOnScroll>

          <div>
            <AnimateOnScroll>
              <h2 className="text-3xl md:text-4xl font-bold mb-6">
                About <span className="text-primary glow-text">Us</span>
              </h2>
            </AnimateOnScroll>

            <AnimateOnScroll delay={100}>
              <p className="text-xl text-gray-300 mb-6">
                We're a small, passionate team building future-ready solutions using code, creativity, and caffeine.
              </p>
            </AnimateOnScroll>

            <AnimateOnScroll delay={200}>
              <p className="text-gray-400 mb-6">
                Downtown Digital Den was founded with a simple mission: to help businesses thrive in the digital world.
                Our tight-knit team combines diverse technical expertise with creative thinking to deliver solutions
                that not only look great but also drive real results.
              </p>
            </AnimateOnScroll>

            <AnimateOnScroll delay={300}>
              <p className="text-gray-400 mb-8">
                Whether you need a stunning website, powerful automation, or intelligent AI agents, our collaborative
                approach ensures every project benefits from multiple perspectives and specialized skills. We're
                passionate about what we do and committed to helping our clients succeed in an ever-evolving digital
                landscape.
              </p>
            </AnimateOnScroll>

            <AnimateOnScroll delay={400}>
              <div className="flex flex-wrap gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-primary font-bold">50+</span>
                  </div>
                  <span className="text-gray-300">Projects Completed</span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-primary font-bold">30+</span>
                  </div>
                  <span className="text-gray-300">Happy Clients</span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-primary font-bold">5+</span>
                  </div>
                  <span className="text-gray-300">Years Experience</span>
                </div>
              </div>
            </AnimateOnScroll>
          </div>
        </div>
      </div>
    </section>
  )
}
