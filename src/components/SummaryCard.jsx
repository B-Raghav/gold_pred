import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

const SummaryCard = ({ title, value, change, changeLabel, icon: Icon, trend }) => {
    const isPositive = trend === 'up';

    return (
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem', position: 'relative', overflow: 'hidden' }}>
            {/* Background decoration */}
            <div style={{
                position: 'absolute',
                top: '-20px',
                right: '-20px',
                width: '100px',
                height: '100px',
                background: 'var(--color-gold-glow)',
                borderRadius: '50%',
                filter: 'blur(40px)',
                zIndex: 0
            }}></div>

            <div className="flex-between" style={{ zIndex: 1 }}>
                <span className="text-secondary" style={{ fontSize: '0.875rem' }}>{title}</span>
                {Icon && <Icon size={20} className="text-gold" />}
            </div>

            <div style={{ zIndex: 1 }}>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '0.25rem' }}>
                    {value}
                </div>

                {change && (
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
                        <span className={isPositive ? 'text-success' : 'text-danger'} style={{ display: 'flex', alignItems: 'center' }}>
                            {isPositive ? <ArrowUpRight size={16} /> : <ArrowDownRight size={16} />}
                            {Math.abs(change)}%
                        </span>
                        <span className="text-secondary">{changeLabel || 'vs last month'}</span>
                    </div>
                )}
            </div>
        </div>
    );
};

export default SummaryCard;
