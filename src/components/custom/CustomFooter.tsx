
export const CustomFooter = () => {
    
  const navItems = ["Home", "About", "Project", "Contact"]
  
  return (
    <>
    <footer className="py-8 bg-[#151a1f] border-t border-[#3a3f46]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-400 text-sm">
              © 2026 IVANELISEODEV. All rights reserved.
            </p>
            <div className="flex gap-6">
              {navItems.map((item) => (
                <a
                  key={item}
                  href={`#${item.toLowerCase()}`}
                  className="text-gray-400 hover:text-[#3dd6d0] text-sm transition-colors"
                >
                  {item}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
