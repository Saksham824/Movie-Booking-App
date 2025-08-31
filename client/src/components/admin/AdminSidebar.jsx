import React, { useState } from 'react'
import { assets } from '../../assets/assets'
import { LayoutDashboardIcon, ListCollapseIcon, ListIcon, PlusSquareIcon, MenuIcon, XIcon } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const AdminSidebar = () => {
  const user = {
    firstName: 'Admin',
    lastName: 'User',
    imageUrl: assets.profile,
  }

  const adminNavlinks = [
    { name: 'Dashboard', path: '/admin', icon: LayoutDashboardIcon },
    { name: 'Add Shows', path: '/admin/add-shows', icon: PlusSquareIcon },
    { name: 'List Shows', path: '/admin/list-shows', icon: ListIcon },
    { name: 'List Bookings', path: '/admin/list-bookings', icon: ListCollapseIcon },
  ]

  return (
    <>
      {/* Sidebar */}
      <aside
        className={`
          fixed left-0  h-full w-16 md:w-60 border-r border-gray-700
          flex flex-col items-center pt-8 transition-all duration-300
           md:translate-x-0
        `}
      >
        {/* Profile */}
        <div className="flex flex-col items-center mb-8">
          <img
            className="h-12 w-12 md:w-16 md:h-16 rounded-full border-2 border-[#f84565]"
            src={user.imageUrl}
            alt={`${user.firstName} ${user.lastName} profile`}
          />
          <p className="mt-2 text-base font-semibold text-gray-300 hidden md:block">{user.firstName} {user.lastName}</p>
        </div>

        {/* Navigation */}
        <nav className="flex-1 w-full">
          {adminNavlinks.map((link, index) => (
            <NavLink
              key={index}
              to={link.path}
              end
              className={({ isActive }) =>
                `group flex items-center gap-3 w-full px-4 py-3 my-1 rounded-lg transition-colors
                ${isActive
                  ? 'bg-[#f84565]/15 text-[#f84565] border-r-4 border-[#f84565] '
                  : 'text-gray-500 hover:bg-[#f84565]/10 hover:text-[#f84565]'}
                `
              }
            >
              <link.icon className="w-5 ml-2 h-5 " />
              <span className="hidden md:inline">{link.name}</span>
            </NavLink>
          ))}
        </nav>
      </aside>

      
    </>
  )
}

export default AdminSidebar