import React, { useState, useEffect } from 'react';
import { DollarSign, Scale, TrendingUp, Layers, RefreshCw } from 'lucide-react';
import SummaryCard from './SummaryCard';
import GoldChart from './GoldChart';
import TransactionHistory from './TransactionHistory';

const Dashboard = () => {
    const [goldPrice, setGoldPrice] = useState(null);
    const [lastUpdated, setLastUpdated] = useState(null);
    const [loading, setLoading] = useState(true);

    // Hardcoded holdings for demo (converted ~4.85oz to grams)
    const goldHoldingsGrams = 150.5;
    const initialInvestment = 950000; // Approx INR investment

    const fetchGoldPrice = async () => {
        try {
            const response = await fetch('https://data-asg.goldprice.org/dbXRates/INR');
            const data = await response.json();
            // data.items[0].xauPrice is the live price per OUNCE in INR
            // Convert to Price per GRAM
            if (data.items && data.items.length > 0) {
                const pricePerOunce = data.items[0].xauPrice;
                const pricePerGram = pricePerOunce / 31.1035;
                setGoldPrice(pricePerGram);
                setLastUpdated(new Date().toLocaleTimeString());
            }
        } catch (error) {
            console.error("Failed to fetch gold price:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchGoldPrice();
        const interval = setInterval(fetchGoldPrice, 30000); // 30s poll
        return () => clearInterval(interval);
    }, []);

    // Calculate dynamic values
    const currentPortfolioValue = goldPrice ? (goldPrice * goldHoldingsGrams) : 0;
    const totalPnL = currentPortfolioValue - initialInvestment;
    const pnlPercentage = initialInvestment > 0 ? (totalPnL / initialInvestment) * 100 : 0;

    const formatINR = (value) => {
        return new Intl.NumberFormat('en-IN', {
            style: 'currency',
            currency: 'INR',
            maximumFractionDigits: 0
        }).format(value);
    };

    const portfolioStats = [
        {
            title: 'Total Portfolio Value',
            value: loading ? 'Loading...' : formatINR(currentPortfolioValue),
            change: loading ? 0 : pnlPercentage.toFixed(2),
            trend: totalPnL >= 0 ? 'up' : 'down',
            icon: DollarSign
        },
        {
            title: 'Total Gold Holdings',
            value: `${goldHoldingsGrams} g`,
            change: 1.2,
            changeLabel: 'vs last purchase',
            trend: 'up',
            icon: Scale
        },
        {
            title: 'Live Gold Price (1g)',
            value: loading ? '...' : formatINR(goldPrice),
            change: 0.15,
            changeLabel: 'Today',
            trend: 'up',
            icon: TrendingUp
        },
        {
            title: 'Total Gain/Loss',
            value: loading ? '...' : `${totalPnL >= 0 ? '+' : ''}${formatINR(totalPnL).replace('₹', '')}`,
            change: pnlPercentage.toFixed(1),
            changeLabel: 'All time',
            trend: totalPnL >= 0 ? 'up' : 'down',
            icon: Layers
        },
    ];

    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
            {/* Welcome Section */}
            <div className="flex-between">
                <div>
                    <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>Welcome Back, Alex</h1>
                    <p className="text-secondary">
                        {loading ? 'Connecting to market...' : `Live Market Data • Updated: ${lastUpdated}`}
                    </p>
                </div>
                <div style={{ display: 'flex', gap: '1rem' }}>
                    <button onClick={fetchGoldPrice} className="btn-outline" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
                        <RefreshCw size={16} /> Refresh
                    </button>
                    <button className="btn">
                        Buy Gold +
                    </button>
                </div>
            </div>

            {/* Summary Cards */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem' }}>
                {portfolioStats.map((stat, index) => (
                    <SummaryCard
                        key={index}
                        title={stat.title}
                        value={stat.value}
                        change={stat.change}
                        trend={stat.trend}
                        changeLabel={stat.changeLabel}
                        icon={stat.icon}
                    />
                ))}
            </div>

            {/* Main Grid: Chart + History */}
            <div style={{ display: 'flex', gap: '1.5rem', flexDirection: 'row', flexWrap: 'wrap' }}>
                <GoldChart currentPrice={goldPrice} />
                <div style={{ flex: 1, minWidth: '350px' }}>
                    <TransactionHistory />
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
