import AnimateOnScroll from "@/components/animate-on-scroll"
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
    <section id="services" className="relative py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll>
          <h2 className="mb-3 text-center text-3xl font-bold md:text-4xl">
            Our <span className="text-primary glow-text">Services</span>
          </h2>
        </AnimateOnScroll>

        <AnimateOnScroll delay={100}>
          <p className="mx-auto mb-14 max-w-2xl text-center text-xl text-gray-400">
            We offer a range of digital services to help your business thrive in the digital landscape.
          </p>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <AnimateOnScroll key={service.id} delay={index * 100}>
              <div className="card-hover group h-full rounded-xl border border-border bg-card p-6 text-center">
                <div className="mx-auto mb-5 w-fit rounded-2xl bg-primary/10 p-4 transition-colors group-hover:bg-primary/20">
                  <service.icon size={32} className="text-primary" />
                </div>
                <h3 className="mb-2 text-xl font-bold">{service.title}</h3>
                <p className="text-gray-400">{service.description}</p>
              </div>
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
