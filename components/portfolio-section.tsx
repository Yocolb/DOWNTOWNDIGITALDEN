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
    <section id="portfolio" className="relative py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimateOnScroll>
          <h2 className="mb-3 text-center text-3xl font-bold md:text-4xl">
            Our <span className="text-primary glow-text">Work</span>
          </h2>
        </AnimateOnScroll>

        <AnimateOnScroll delay={100}>
          <p className="mx-auto mb-14 max-w-2xl text-center text-xl text-gray-400">
            Check out some of our recent projects that showcase our expertise and creativity. Click on any project to
            visit the live website.
          </p>
        </AnimateOnScroll>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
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
