"use client"

import type React from "react"

import { useState } from "react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ArrowUpRight, ExternalLink } from "lucide-react"

interface Project {
  id: number
  title: string
  description: string
  image: string
  tags: string[]
  url?: string
}

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  const handleVisitSite = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (project.url) {
      window.open(project.url, "_blank", "noopener,noreferrer")
    }
  }

  const handleCardClick = () => {
    if (project.url) {
      window.open(project.url, "_blank", "noopener,noreferrer")
    }
  }

  return (
    <Card
      className="overflow-hidden bg-card border-border hover:border-primary transition-all duration-300 h-full cursor-pointer group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleCardClick}
    >
      <div className="relative h-72 overflow-hidden">
        <Image
          src={project.image || "/placeholder.svg"}
          alt={project.title}
          fill
          className={`object-cover transition-transform duration-700 ${isHovered ? "scale-110" : "scale-100"}`}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>

        {/* Add a subtle overlay on hover */}
        <div
          className={`absolute inset-0 bg-primary/10 transition-opacity duration-300 ${isHovered ? "opacity-100" : "opacity-0"}`}
        ></div>

        {/* Visit Site Button - appears on hover */}
        <div
          className={`absolute top-4 right-4 transition-all duration-300 ${
            isHovered ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2"
          }`}
        >
          <Button
            size="sm"
            className="bg-primary/90 hover:bg-primary text-primary-foreground backdrop-blur-sm"
            onClick={handleVisitSite}
          >
            <ExternalLink size={16} className="mr-1" />
            Visit Site
          </Button>
        </div>
      </div>
      <CardContent className="p-6 relative">
        <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
        <p className="text-gray-400 mb-4">{project.description}</p>
        <div className="flex flex-wrap gap-2 mb-4">
          {project.tags.map((tag) => (
            <Badge key={tag} variant="secondary" className="bg-muted text-white">
              {tag}
            </Badge>
          ))}
        </div>

        {/* Bottom right arrow - always visible but more prominent on hover */}
        <div
          className={`absolute bottom-6 right-6 p-2 rounded-full bg-primary text-primary-foreground transition-all duration-300 ${
            isHovered ? "opacity-100 scale-110" : "opacity-70 scale-100"
          }`}
        >
          <ArrowUpRight size={20} />
        </div>

        {/* Click hint text */}
        <div
          className={`absolute bottom-2 left-6 text-xs text-gray-500 transition-opacity duration-300 ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        >
          Click to visit website
        </div>
      </CardContent>
    </Card>
  )
}
