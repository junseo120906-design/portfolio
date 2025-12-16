import { Heart } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="py-8 px-4 bg-black border-t border-gray-800">
      <div className="max-w-7xl mx-auto text-center">
        <p className="text-gray-400 flex items-center justify-center space-x-2">
          <span>© 2025 박준서. Made with</span>
          <Heart size={16} className="text-red-500 animate-pulse" />
          <span>and React</span>
        </p>
      </div>
    </footer>
  )
}

export default Footer
