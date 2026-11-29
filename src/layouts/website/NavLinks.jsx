import { NavLink } from 'react-router'

const links = [
    { label: 'الرئيسية', path: '/' },
    { label: 'اصنع قصة', path: '/create-story' },
    { label: 'الاشتراك والهدايا', path: '/subscriptions-gifts' },
    { label: 'المدارس والحضانات', path: '/schools' },
    { label: 'مكتبتي', path: '/library' },
]

export default function NavLinks({ onNavigate }) {
    return (
        <ul className="flex flex-col gap-4 font-body text-lg lg:flex-row lg:items-center lg:gap-5">
            {links.map(({ label, path }) => (
                <li key={path}>
                    <NavLink
  to={path}
  end={path === '/'}
  onClick={onNavigate}
  className={({ isActive }) =>
    `relative inline-block whitespace-nowrap pb-1
    transition-colors duration-300
    after:absolute after:bottom-0 after:right-0
    after:h-0.5 after:w-full after:rounded-full
    after:bg-primary dark:after:bg-secondary
    after:origin-right after:transition-transform
    after:duration-300 after:ease-out
    hover:after:scale-x-100
    focus-visible:after:scale-x-100
    ${
      isActive
        ? 'text-primary dark:text-secondary after:scale-x-100'
        : 'text-primary/80 dark:text-white/80 hover:text-primary dark:hover:text-secondary after:scale-x-0'
    }`
  }
>
  {label}
</NavLink>
                </li>
            ))}
        </ul>
    )
}