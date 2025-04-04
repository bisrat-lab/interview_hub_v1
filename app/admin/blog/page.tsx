import { Button } from '@/components/ui/button'
import Link from 'next/link'
import React from 'react'

const BlogPage = () => {
  return (
    <section className=" w-full rounded-2xl bg-white dark:bg-slate-950 p-7">
    <div className=" flex flex-wrap items-center justify-between gap-2">
      <h2 className=" text-xl font-semibold ">All Blogs</h2>
      <Button asChild>
        <Link href="/admin/blog/new">+ Create Blog</Link>
      </Button>
    </div>
    <div className=" mt-7 w-full overflow-hidden">Blog Card here</div>
  </section>
  )
}

export default BlogPage