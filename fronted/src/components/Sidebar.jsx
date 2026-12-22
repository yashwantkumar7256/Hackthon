import React from 'react'

const Sidebar = () => {
  return (
    <div>
      <div className="flex h-screen bg-slate-900 text-slate-100">
  <aside className={`${isOpen ? 'w-64' : 'w-20'} transition-all duration-300 bg-slate-950 p-4 flex flex-col justify-between`}>
    <div>Logo & Nav Items</div>
    <div>User Profile</div>
  </aside>
  <main className="flex-1 p-6 overflow-y-auto">Main Content</main>
</div>

      
    </div>
  )
}

export default Sidebar
