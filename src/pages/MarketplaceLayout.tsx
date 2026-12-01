import { Link, NavLink } from 'react-router-dom';
import type { ReactNode } from 'react';
import mark from '../assets/9d914.png';

export function MarketplaceHeader() {
  return <header className="extension-header">
    <Link to="/" className="extension-logo" aria-label="Axyne 홈"><img src={mark} alt=""/><span>Axyne</span></Link>
    <nav aria-label="확장 기능 메뉴">
      <NavLink to="/marketplace" className={({isActive})=>isActive?'active':''}>마켓플레이스</NavLink>
      <NavLink to="/download" className={({isActive})=>isActive?'active':''}>IDE 다운로드</NavLink>
    </nav>
  </header>;
}

export function ExtensionFrame({children, className = ''}:{children:ReactNode;className?:string}) {
  return <div className={`extension-app ${className}`}><MarketplaceHeader/>{children}</div>;
}

export function Eyebrow({children}:{children:ReactNode}) { return <p className="extension-eyebrow">{children}</p>; }

