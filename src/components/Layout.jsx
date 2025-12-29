import React from 'react';
import { LayoutDashboard, Wallet, TrendingUp, Settings, LogOut, Bell, User } from 'lucide-react';
import '../index.css';

const Layout = ({ children }) => {
    return (
        <div style={{ display: 'flex', minHeight: '100vh' }}>
            {/* Sidebar */}
            <aside style={{
                width: '260px',
                backgroundColor: '#181818',
                borderRight: '1px solid var(--border-subtle)',
                display: 'flex',
                flexDirection: 'column',
                position: 'fixed',
                height: '100vh',
                zIndex: 10
            }}>
                <div style={{ padding: '2rem', display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <div style={{ width: '32px', height: '32px', background: 'var(--color-gold)', borderRadius: '8px' }}></div>
                    <h1 className="gold-gradient-text" style={{ fontSize: '1.25rem', fontWeight: 'bold', letterSpacing: '-0.02em' }}>
                        GoldFolio
                    </h1>
                </div>

                <nav style={{ flex: 1, padding: '1rem' }}>
                    <NavItem icon={<LayoutDashboard size={20} />} label="Overview" active />
                    <NavItem icon={<Wallet size={20} />} label="Portfolio" />
                    <NavItem icon={<TrendingUp size={20} />} label="Market" />
                    <NavItem icon={<Settings size={20} />} label="Settings" />
                </nav>

                <div style={{ padding: '1.5rem', borderTop: '1px solid var(--border-subtle)' }}>
                    <NavItem icon={<LogOut size={20} />} label="Logout" danger />
                </div>
            </aside>

            {/* Main Content */}
            <main style={{
                flex: 1,
                marginLeft: '260px',
                display: 'flex',
                flexDirection: 'column'
            }}>
                {/* Header */}
                <header style={{
                    height: '80px',
                    borderBottom: '1px solid var(--border-subtle)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0 2rem',
                    backgroundColor: 'rgba(18, 18, 18, 0.8)',
                    backdropFilter: 'blur(10px)',
                    position: 'sticky',
                    top: 0,
                    zIndex: 5
                }}>
                    <h2 style={{ fontSize: '1.5rem', fontWeight: '600' }}>Dashboard</h2>

                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                        <button style={{ background: 'none', border: 'none', color: 'var(--color-text-secondary)', cursor: 'pointer' }}>
                            <Bell size={20} />
                        </button>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                            <div style={{ textAlign: 'right' }}>
                                <div style={{ fontSize: '0.875rem', fontWeight: '600' }}>Alex Sterling</div>
                                <div style={{ fontSize: '0.75rem', color: 'var(--color-text-secondary)' }}>Premium Member</div>
                            </div>
                            <div style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                background: '#333',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                border: '1px solid var(--border-subtle)'
                            }}>
                                <User size={20} color="var(--color-gold)" />
                            </div>
                        </div>
                    </div>
                </header>

                <div style={{ padding: '2rem', maxWidth: '1200px', width: '100%', margin: '0 auto' }}>
                    {children}
                </div>
            </main>
        </div>
    );
};

const NavItem = ({ icon, label, active, danger }) => (
    <button style={{
        display: 'flex',
        alignItems: 'center',
        gap: '0.75rem',
        width: '100%',
        padding: '0.875rem 1rem',
        background: active ? 'rgba(212, 175, 55, 0.1)' : 'transparent',
        border: 'none',
        borderRadius: '8px',
        color: active ? 'var(--color-gold)' : danger ? 'var(--color-danger)' : 'var(--color-text-secondary)',
        cursor: 'pointer',
        marginBottom: '0.5rem',
        transition: 'all 0.2s',
        fontWeight: active ? '600' : '400',
        textAlign: 'left'
    }}
        onMouseEnter={(e) => {
            if (!active) e.currentTarget.style.background = 'rgba(255,255,255,0.03)';
            if (!active) e.currentTarget.style.color = 'var(--color-text-primary)';
        }}
        onMouseLeave={(e) => {
            if (!active) e.currentTarget.style.background = 'transparent';
            if (!active && !danger) e.currentTarget.style.color = 'var(--color-text-secondary)';
        }}
    >
        {icon}
        <span>{label}</span>
    </button>
);

export default Layout;
