import React from 'react'
import { Disclosure, DisclosureButton, DisclosurePanel, Menu, MenuButton, MenuItem, MenuItems } from '@headlessui/react'
import { Bars3Icon, BellIcon, XMarkIcon } from '@heroicons/react/24/outline'

const Navbar = () => {

    const navigation = [
    { name: 'Home', href: '#', current: true },
    { name: 'About Us', href: '#', current: false },
    { name: 'Services', href: '#', current: false },
    { name: 'Page', href: '#', current: false },
    { name: 'News', href: '#', current: false },
    { name: 'Contact Us', href: '#', current: false },
    ]

    function classNames(...classes: string[]) {
    return classes.filter(Boolean).join(' ')
    }

  return (
    <div className="container">
     <Disclosure as="nav" className="relative">
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
        <div className="relative flex h-16 items-center justify-between">
          <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
            <DisclosureButton className="group relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-white/5 hover:text-white focus:outline-2 focus:-outline-offset-1 focus:outline-indigo-500">
              <span className="absolute -inset-0.5" />
              <span className="sr-only">Open main menu</span>
              <Bars3Icon aria-hidden="true" className="block size-6 group-data-open:hidden" />
              <XMarkIcon aria-hidden="true" className="hidden size-6 group-data-open:block" />
            </DisclosureButton>
          </div>
          <div className="flex items-center justify-center sm:items-stretch sm:justify-start">
            <div className="flex shrink-0 items-center gap-[10px]">
              <img
                alt="Your Company"
                src="/figma/Logo.svg"
                className="h-6 w-auto sm:h-8"
              />
              <h1  className="font-normal text-[clamp(1.5rem,4vw,2rem)] leading-[100%] text-[#D7F5FF] marg">BitNow</h1>
            </div>
            
          </div>
          <div className="hidden sm:ml-6 sm:block gap-[51px] family-poppins">
              <div className="flex space-x-4">
                {navigation.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    aria-current={item.current ? 'page' : undefined}
                    className={classNames(
                      item.current ? 'text-[#5F82FF]' : 'hover:bg-white/5 hover:text-white',
                      'rounded-md px-3 py-2 text-sm font-medium text-[#D7F5FF]',
                    )}
                  >
                    {item.name}
                  </a>
                ))}
                  <a
                    href='#'
                    className={classNames(
                      'rounded-md px-3 py-2 text-sm font-medium text-[#D7F5FF] bg-[#5F82FF]',
                    )}
                  >
                    Get Started
                  </a>
              </div>
            </div>
        </div>
      </div>

      <DisclosurePanel className="sm:hidden">
        <div className="space-y-1 px-2 pt-2 pb-3">
          {navigation.map((item) => (
            <DisclosureButton
              key={item.name}
              as="a"
              href={item.href}
              aria-current={item.current ? 'page' : undefined}
              className={classNames(
                item.current ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-white/5 hover:text-white',
                'block rounded-md px-3 py-2 text-base font-medium',
              )}
            >
              {item.name}
            </DisclosureButton>
          ))}
        </div>
      </DisclosurePanel>
    </Disclosure>
    </div>
  )
}

export default Navbar