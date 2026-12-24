import React from 'react';
import Icon from './Icon.jsx';
import { navigate } from '../router.js';

const TABS = [
  { path: '/home', label: 'Home', icon: 'home' },
  { path: '/classes', label: 'Classes', icon: 'calendar' },
  { path: '/packages', label: 'Packages', icon: 'card' },
  { path: '/profile', label: 'Profile', icon: 'user' },
];

export function Link({ to, children, ...props }) {
  const onClick = (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey) return;
    event.preventDefault();
    navigate(to);
  };
  return (
    <a href={to} onClick={onClick} {...props}>
      {children}
    </a>
  );
}

export function Brand() {
  return (
    <Link to="/home" className="brand" aria-label="TÆRA Studio, home">
      <span className="brand-name">TÆRA</span>
      <span className="brand-sub">Studio</span>
    </Link>
  );
}

/* Mobile: floating tab bar (hidden on booking steps, which have their own bar). Desktop: top bar. */
export default function Shell({ active, booking = false, className = '', children }) {
  return (
    <div className={`shell${booking ? ' shell-booking' : ''}`}>
      <div className="nav">
        <Brand />
        <nav className="nav-tabs" aria-label="Main">
          {TABS.map((tab) => (
            <Link key={tab.path} to={tab.path} aria-current={tab.path === active ? 'page' : undefined}>
              <Icon name={tab.icon} size={23} />
              <span>{tab.label}</span>
            </Link>
          ))}
        </nav>
      </div>
      <main className={`page ${className}`}>{children}</main>
    </div>
  );
}
