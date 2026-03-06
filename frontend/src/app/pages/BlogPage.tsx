import { useState } from "react"
import { BlogHero } from "../components/blog/BlogHero"
import { FeaturedPost } from "../components/blog/FeaturedPost"
import { ArticleGrid } from "../components/blog/ArticleGrid"
import { CTABanner } from "../components/CTABanner"

export function BlogPage() {
  const [searchQuery, setSearchQuery] = useState("")

  return (
    <>
      <BlogHero searchQuery={searchQuery} onSearchChange={setSearchQuery} />
      <FeaturedPost />
      <ArticleGrid searchQuery={searchQuery} />
      <CTABanner />
    </>
  )
}
