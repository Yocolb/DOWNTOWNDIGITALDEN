import AnimateOnScroll from "@/components/animate-on-scroll"
import { Card, CardContent } from "@/components/ui/card"
import { Globe, Workflow, Bot, Palette } from "lucide-react"

const services = [
  {
    id: 1,
    title: "AI Agent Development",
    description: "Custom AI agents that help your business operate more efficiently and intelligently.",
    icon: Bot,
  },
  {
    id: 2,
    title: "Automation (n8n)",
    description: "Streamline your workflows and save time with powerful automation solutions.",
    icon: Workflow,
  },
  {
    id: 3,
    title: "Web Design",
    description: "Custom websites that look stunning and perform flawlessly across all devices.",
    icon: Globe,
  },
  {
    id: 4,
    title: "Branding & SEO",
    description: "Stand out from the competition with compelling branding and effective SEO strategies.",
    icon: Palette,
  },
]

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-black/95">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll>
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-center">
            Our <span className="text-primary glow-text">Services</span>
          </h2>
        </AnimateOnScroll>

        <AnimateOnScroll delay={100}>
          <p className="text-xl text-gray-400 text-center mb-12 max-w-2xl mx-auto">
            We offer a range of digital services to help your business thrive in the digital landscape.
          </p>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <AnimateOnScroll key={service.id} delay={index * 100}>
              <Card className="bg-card border-border hover:border-primary transition-all duration-300 h-full">
                <CardContent className="p-6 flex flex-col items-center text-center">
                  <div className="p-4 rounded-full bg-primary/10 mb-4">
                    <service.icon size={32} className="text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{service.title}</h3>
                  <p className="text-gray-400">{service.description}</p>
                </CardContent>
              </Card>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
