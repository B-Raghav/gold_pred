import React from 'react';

const TransactionHistory = () => {
    const transactions = [
        { id: 1, type: 'Buy', amount: '0.5g', price: '₹3,650', date: '2024-10-24', status: 'Completed' },
        { id: 2, type: 'Sell', amount: '0.2g', price: '₹1,450', date: '2024-10-20', status: 'Completed' },
        { id: 3, type: 'Buy', amount: '1.0g', price: '₹7,200', date: '2024-10-15', status: 'Completed' },
        { id: 4, type: 'Buy', amount: '0.1g', price: '₹750', date: '2024-10-10', status: 'Completed' },
    ];

    return (
        <div className="card" style={{ flex: 1 }}>
            <div className="flex-between" style={{ marginBottom: '1.5rem' }}>
                <h3 style={{ fontSize: '1.125rem', fontWeight: '600' }}>Recent Activity</h3>
                <button className="btn-outline" style={{ fontSize: '0.75rem', padding: '0.5rem 1rem' }}>View All</button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {transactions.map((tx) => (
                    <div key={tx.id} className="flex-between" style={{
                        padding: '1rem',
                        background: 'var(--bg-app)',
                        borderRadius: '8px',
                        border: '1px solid transparent',
                        transition: 'border-color 0.2s'
                    }}
                        onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--border-subtle)'}
                        onMouseLeave={(e) => e.currentTarget.style.borderColor = 'transparent'}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <div style={{
                                width: '40px',
                                height: '40px',
                                borderRadius: '50%',
                                background: tx.type === 'Buy' ? 'rgba(16, 185, 129, 0.1)' : 'rgba(239, 68, 68, 0.1)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: tx.type === 'Buy' ? 'var(--color-success)' : 'var(--color-danger)',
                                fontWeight: 'bold',
                                fontSize: '0.75rem'
                            }}>
                                {tx.type}
                            </div>
                            <div>
                                <div style={{ fontWeight: '500' }}>Gold {tx.type}</div>
                                <div className="text-secondary" style={{ fontSize: '0.75rem' }}>{tx.date}</div>
                            </div>
                        </div>

                        <div style={{ textAlign: 'right' }}>
                            <div style={{ fontWeight: '600' }}>{tx.type === 'Buy' ? '+' : '-'}{tx.amount}</div>
                            <div className="text-secondary" style={{ fontSize: '0.75rem' }}>{tx.price}</div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TransactionHistory;
