import AnimateOnScroll from "@/components/animate-on-scroll"
import ProjectCard from "@/components/project-card"

const projects = [
  {
    id: 1,
    title: "DuckDuckGutter",
    description: "Premium gutter cleaning service website with booking system",
    image: "/images/duckduck-nest.png",
    tags: ["Web Design", "Booking System", "SEO"],
    url: "https://duckduckgutter.com",
  },
  {
    id: 2,
    title: "ComputerPro.AI",
    description: "AI-powered PC building platform that analyzes needs and recommends perfect components",
    image: "/images/computerpro-ai.jpg",
    tags: ["AI Platform", "Web App", "Machine Learning"],
    url: "https://computerpro.ai",
  },
  {
    id: 3,
    title: "CalTacCustoms",
    description: "E-commerce store for custom tactical gear and accessories",
    image: "/images/caltac-website.png",
    tags: ["E-commerce", "Payment Gateway", "Inventory"],
    url: "https://caltaccustoms.com",
  },
]

export default function PortfolioSection() {
  return (
    <section id="portfolio" className="py-20 bg-black">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll>
          <h2 className="text-3xl md:text-4xl font-bold mb-2 text-center">
            Our <span className="text-primary glow-text">Work</span>
          </h2>
        </AnimateOnScroll>

        <AnimateOnScroll delay={100}>
          <p className="text-xl text-gray-400 text-center mb-12 max-w-2xl mx-auto">
            Check out some of our recent projects that showcase our expertise and creativity. Click on any project to
            visit the live website.
          </p>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <AnimateOnScroll key={project.id} delay={index * 100}>
              <ProjectCard project={project} />
            </AnimateOnScroll>
          ))}
        </div>
      </div>
    </section>
  )
}
