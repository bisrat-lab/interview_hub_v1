
import React from 'react'
import { Button } from '../ui/button'
import { Input } from '../ui/input'

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-12">
    <div className="container mx-auto  grid grid-cols-1 md:grid-cols-4 gap-8  max-w-7xl px-4 md:px-6 lg:px-8 py-8">
      <div>
        <h3 className="text-lg font-bold mb-4">InterviewPrep</h3>
        <p className="text-sm text-gray-400">
          Your go-to platform for mastering technical and behavioral interview questions.
        </p>
      </div>
      <div>
        <h4 className="text-lg font-bold mb-4">Quick Links</h4>
        <ul className="space-y-2">
          <li><a href="#" className="text-sm text-gray-400 hover:text-white">Home</a></li>
          <li><a href="#" className="text-sm text-gray-400 hover:text-white">About</a></li>
          <li><a href="#" className="text-sm text-gray-400 hover:text-white">Blog</a></li>
          <li><a href="#" className="text-sm text-gray-400 hover:text-white">Contact</a></li>
        </ul>
      </div>
      <div>
        <h4 className="text-lg font-bold mb-4">Categories</h4>
        <ul className="space-y-2">
          <li><a href="#" className="text-sm text-gray-400 hover:text-white">JavaScript</a></li>
          <li><a href="#" className="text-sm text-gray-400 hover:text-white">React</a></li>
          <li><a href="#" className="text-sm text-gray-400 hover:text-white">Node.js</a></li>
          <li><a href="#" className="text-sm text-gray-400 hover:text-white">CSS</a></li>
        </ul>
      </div>
      <div>
        <h4 className="text-lg font-bold mb-4">Newsletter</h4>
        <div className="flex">
          <Input placeholder="Enter your email" className="rounded-r-none" />
          <Button className="rounded-l-none bg-blue-600 hover:bg-blue-700">
            Subscribe
          </Button>
        </div>
      </div>
    </div>
  </footer>
  )
}

export default Footer