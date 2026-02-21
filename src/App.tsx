import React, { useState, useEffect } from 'react';
import {
  LayoutDashboard,
  ArrowUpCircle,
  ArrowDownCircle,
  CreditCard,
  Plus,
  History,
  PieChart,
  Settings,
  TrendingUp,
  TrendingDown,
  MoreVertical,
  Search,
  Filter
} from 'lucide-react';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer
} from 'recharts';

const demoData = [
  { name: 'Mon', amount: 400 },
  { name: 'Tue', amount: 300 },
  { name: 'Wed', amount: 600 },
  { name: 'Thu', amount: 800 },
  { name: 'Fri', amount: 500 },
  { name: 'Sat', amount: 900 },
  { name: 'Sun', amount: 700 },
];

const transactions = [
  { id: '1', amount: 120, type: 'expense', category: 'Food', description: 'Grocery shopping', date: '2026-02-21' },
  { id: '2', amount: 1500, type: 'income', category: 'Salary', description: 'Monthly salary', date: '2026-02-20' },
  { id: '3', amount: 50, type: 'expense', category: 'Transport', description: 'Fuel', date: '2026-02-19' },
];

interface Stats {
  balance: number;
  income: number;
  expense: number;
}

function App() {
  const [stats, setStats] = useState<Stats>({ balance: 0, income: 0, expense: 0 });
  const [activeTab, setActiveTab] = useState('dashboard');

  useEffect(() => {
    // Initial fetch for demo/development
    // fetchStats();
  }, []);

  return (
    <div className="layout">
      {/* Sidebar */}
      <aside className="sidebar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
          <div style={{ background: 'var(--primary)', padding: '0.5rem', borderRadius: '10px' }}>
            <CreditCard color="white" size={24} />
          </div>
          <h2 style={{ fontSize: '1.25rem' }}>Expensely</h2>
        </div>

        <nav style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <a
            href="#"
            className={`nav-item ${activeTab === 'dashboard' ? 'active' : ''}`}
            onClick={() => setActiveTab('dashboard')}
          >
            <LayoutDashboard size={20} />
            Dashboard
          </a>
          <a
            href="#"
            className={`nav-item ${activeTab === 'transactions' ? 'active' : ''}`}
            onClick={() => setActiveTab('transactions')}
          >
            <History size={20} />
            Transactions
          </a>
          <a
            href="#"
            className={`nav-item ${activeTab === 'analytics' ? 'active' : ''}`}
            onClick={() => setActiveTab('analytics')}
          >
            <PieChart size={20} />
            Analytics
          </a>
          <a
            href="#"
            className={`nav-item ${activeTab === 'settings' ? 'active' : ''}`}
            onClick={() => setActiveTab('settings')}
          >
            <Settings size={20} />
            Settings
          </a>
        </nav>

        <div style={{ marginTop: 'auto' }} className="glass card">
          <p style={{ fontSize: '0.875rem', color: 'var(--text-muted)' }}>Current Plan</p>
          <p style={{ fontWeight: 600 }}>Premium</p>
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div>
            <h1>Dashboard</h1>
            <p style={{ color: 'var(--text-muted)' }}>Welcome back, track your expenses today!</p>
          </div>
          <button className="btn btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Plus size={20} />
            Add Transaction
          </button>
        </header>

        <div className="dashboard-grid">
          <div className="card balance-card glass">
            <p style={{ opacity: 0.8, fontSize: '0.875rem' }}>Total Balance</p>
            <h2 style={{ fontSize: '2rem', margin: '0.5rem 0' }}>${stats.balance.toLocaleString()}</h2>
            <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                <TrendingUp size={16} /> <span>+2.5%</span>
              </div>
            </div>
          </div>

          <div className="card glass">
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div style={{ padding: '0.5rem', borderRadius: '50%', background: '#ecfdf5', color: 'var(--success)' }}>
                <ArrowUpCircle size={24} />
              </div>
              <div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Monthly Income</p>
                <h3 style={{ fontSize: '1.25rem' }}>${stats.income.toLocaleString()}</h3>
              </div>
            </div>
          </div>

          <div className="card glass">
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
              <div style={{ padding: '0.5rem', borderRadius: '50%', background: '#fef2f2', color: 'var(--danger)' }}>
                <ArrowDownCircle size={24} />
              </div>
              <div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.875rem' }}>Monthly Expense</p>
                <h3 style={{ fontSize: '1.25rem' }}>${stats.expense.toLocaleString()}</h3>
              </div>
            </div>
          </div>
        </div>

        {/* Charts & Recent Transactions */}
        <div style={{ marginTop: '2.5rem', display: 'grid', gridTemplateColumns: '1.6fr 1.4fr', gap: '2rem' }}>
          <div className="card glass">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3>Spending Activity</h3>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button className="btn" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem', background: '#f1f5f9' }}>Week</button>
                <button className="btn" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}>Month</button>
              </div>
            </div>
            <div style={{ height: '300px', width: '100%' }}>
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={demoData}>
                  <defs>
                    <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                  <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: 'var(--text-muted)', fontSize: 12 }} />
                  <YAxis hide />
                  <Tooltip
                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: 'var(--shadow)' }}
                  />
                  <Area type="monotone" dataKey="amount" stroke="var(--primary)" strokeWidth={3} fillOpacity={1} fill="url(#colorAmount)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="card glass">
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem' }}>
              <h3>Recent Transactions</h3>
              <button className="btn" style={{ color: 'var(--primary)', padding: 0 }}>View All</button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {transactions.map(t => (
                <div key={t.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0.5rem 0', borderBottom: '1px solid #f1f5f9' }}>
                  <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                    <div style={{
                      width: '40px',
                      height: '40px',
                      borderRadius: '10px',
                      background: t.type === 'income' ? '#ecfdf5' : '#fef2f2',
                      color: t.type === 'income' ? 'var(--success)' : 'var(--danger)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center'
                    }}>
                      {t.type === 'income' ? <ArrowUpCircle size={20} /> : <ArrowDownCircle size={20} />}
                    </div>
                    <div>
                      <p style={{ fontWeight: 600, fontSize: '0.925rem' }}>{t.category}</p>
                      <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>{t.description}</p>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{
                      fontWeight: 700,
                      color: t.type === 'income' ? 'var(--success)' : 'var(--danger)'
                    }}>
                      {t.type === 'income' ? '+' : '-'}${t.amount}
                    </p>
                    <p style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>{t.date}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

export default App;
