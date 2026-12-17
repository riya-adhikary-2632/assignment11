import { useMemo, useState } from 'react';
import './App.css';

const ORDERS_DATA = [
  {
    id: 'ORD-1001',
    customer: 'Ananya Roy',
    category: 'Electronics',
    date: '2026-12-01',
    unitsSold: 2,
    amount: 4800,
    status: 'Completed',
  },
  {
    id: 'ORD-1002',
    customer: 'Rohan Das',
    category: 'Apparel',
    date: '2026-12-03',
    unitsSold: 3,
    amount: 2700,
    status: 'Processing',
  },
  {
    id: 'ORD-1003',
    customer: 'Sneha Mukherjee',
    category: 'Books & Study',
    date: '2026-12-05',
    unitsSold: 4,
    amount: 1600,
    status: 'Pending',
  },
  {
    id: 'ORD-1004',
    customer: 'Aarav Sen',
    category: 'Home & Living',
    date: '2026-12-07',
    unitsSold: 1,
    amount: 1950,
    status: 'Cancelled',
  },
  {
    id: 'ORD-1005',
    customer: 'Priya Chatterjee',
    category: 'Electronics',
    date: '2026-12-09',
    unitsSold: 2,
    amount: 6400,
    status: 'Completed',
  },
  {
    id: 'ORD-1006',
    customer: 'Vikramjit Paul',
    category: 'Apparel',
    date: '2026-12-11',
    unitsSold: 5,
    amount: 3500,
    status: 'Processing',
  },
  {
    id: 'ORD-1007',
    customer: 'Ananya Roy',
    category: 'Books & Study',
    date: '2026-12-13',
    unitsSold: 2,
    amount: 1250,
    status: 'Completed',
  },
  {
    id: 'ORD-1008',
    customer: 'Debashis Mondal',
    category: 'Home & Living',
    date: '2026-12-14',
    unitsSold: 3,
    amount: 2850,
    status: 'Pending',
  },
];

const CATEGORIES = ['All', 'Electronics', 'Apparel', 'Books & Study', 'Home & Living'];
const STATUSES = ['All', 'Completed', 'Processing', 'Pending', 'Cancelled'];

const STATUS_META = {
  Completed: { color: '#166534', bg: '#dcfce7', border: '#86efac', chartColor: '#16a34a' },
  Processing: { color: '#1e40af', bg: '#dbeafe', border: '#93c5fd', chartColor: '#2563eb' },
  Pending: { color: '#92400e', bg: '#fef3c7', border: '#fcd34d', chartColor: '#d97706' },
  Cancelled: { color: '#991b1b', bg: '#fee2e2', border: '#fca5a5', chartColor: '#dc2626' },
};

function RevenueSalesLineChart({ trendData }) {
  if (!trendData || trendData.length === 0) {
    return <div className="chart-empty-box">No trend data for current filter.</div>;
  }

  const width = 520;
  const height = 240;
  const padLeft = 52;
  const padRight = 24;
  const padTop = 24;
  const padBottom = 38;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const maxRev = Math.max(...trendData.map((d) => d.revenue), 1);
  const maxSales = Math.max(...trendData.map((d) => d.sales), 1);

  const revPts = trendData.map((d, i) => {
    const x =
      trendData.length === 1
        ? padLeft + plotW / 2
        : padLeft + (i / (trendData.length - 1)) * plotW;
    const y = padTop + plotH - (d.revenue / maxRev) * plotH;
    return { x, y, label: d.date.slice(5), rev: d.revenue, sales: d.sales };
  });

  const salesPts = trendData.map((d, i) => {
    const x =
      trendData.length === 1
        ? padLeft + plotW / 2
        : padLeft + (i / (trendData.length - 1)) * plotW;
    const y = padTop + plotH - (d.sales / maxSales) * plotH;
    return { x, y };
  });

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="chart-svg-responsive">
      <line
        x1={padLeft}
        y1={padTop + plotH}
        x2={width - padRight}
        y2={padTop + plotH}
        stroke="#cbd5e1"
        strokeWidth="2"
      />
      <line
        x1={padLeft}
        y1={padTop}
        x2={padLeft}
        y2={padTop + plotH}
        stroke="#cbd5e1"
        strokeWidth="2"
      />
      <text x={padLeft - 8} y={padTop + 6} textAnchor="end" fontSize="10" fill="#64748b">
        ₹{maxRev}
      </text>
      <text x={padLeft - 8} y={padTop + plotH} textAnchor="end" fontSize="10" fill="#64748b">
        ₹0
      </text>

      {revPts.length > 1 && (
        <polyline
          fill="none"
          stroke="#1d4ed8"
          strokeWidth="2.5"
          points={revPts.map((p) => `${p.x},${p.y}`).join(' ')}
        />
      )}
      {salesPts.length > 1 && (
        <polyline
          fill="none"
          stroke="#16a34a"
          strokeWidth="2"
          strokeDasharray="4 3"
          points={salesPts.map((p) => `${p.x},${p.y}`).join(' ')}
        />
      )}

      {revPts.map((p, idx) => (
        <g key={p.label + idx}>
          <circle cx={p.x} cy={p.y} r="4" fill="#1d4ed8" />
          <circle cx={salesPts[idx].x} cy={salesPts[idx].y} r="3.5" fill="#16a34a" />
          <text x={p.x} y={height - 12} textAnchor="middle" fontSize="10" fill="#475569">
            {p.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

function OrderStatusPieChart({ statusChartData }) {
  const total = statusChartData.reduce((s, item) => s + item.value, 0);
  if (total <= 0) {
    return <div className="chart-empty-box">No order status data available.</div>;
  }

  const radius = 68;
  const circumference = 2 * Math.PI * radius;
  let offset = 0;

  return (
    <div className="pie-flex-wrap">
      <svg viewBox="0 0 190 190" className="pie-svg-box">
        <g transform="translate(95, 95) rotate(-90)">
          {statusChartData.map((entry) => {
            const len = (entry.value / total) * circumference;
            const dashArray = `${len} ${circumference}`;
            const dashOffset = -offset;
            offset += len;
            return (
              <circle
                key={entry.name}
                r={radius}
                cx="0"
                cy="0"
                fill="transparent"
                stroke={entry.color}
                strokeWidth="32"
                strokeDasharray={dashArray}
                strokeDashoffset={dashOffset}
              />
            );
          })}
        </g>
        <text x="95" y="92" textAnchor="middle" fontSize="11" fill="#64748b">
          Orders
        </text>
        <text x="95" y="110" textAnchor="middle" fontSize="14" fontWeight="bold" fill="#0f172a">
          {total}
        </text>
      </svg>

      <div className="pie-legend-col">
        {statusChartData.map((entry) => (
          <div key={entry.name} className="pie-legend-row">
            <span className="status-dot" style={{ backgroundColor: entry.color }} />
            <span>{entry.name}</span>
            <strong>{entry.value}</strong>
          </div>
        ))}
      </div>
    </div>
  );
}

function App() {
  const [startDate, setStartDate] = useState('2026-12-01');
  const [endDate, setEndDate] = useState('2026-12-14');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredOrders = useMemo(() => {
    return ORDERS_DATA.filter((order) => {
      const afterStart = !startDate || order.date >= startDate;
      const beforeEnd = !endDate || order.date <= endDate;
      const matchesCat = categoryFilter === 'All' || order.category === categoryFilter;
      const matchesStatus = statusFilter === 'All' || order.status === statusFilter;
      return afterStart && beforeEnd && matchesCat && matchesStatus;
    });
  }, [startDate, endDate, categoryFilter, statusFilter]);

  const kpis = useMemo(() => {
    const validOrders = filteredOrders.filter((o) => o.status !== 'Cancelled');
    const revenue = validOrders.reduce((sum, o) => sum + o.amount, 0);
    const sales = validOrders.reduce((sum, o) => sum + o.unitsSold, 0);
    const ordersCount = filteredOrders.length;
    const uniqueCustomers = new Set(filteredOrders.map((o) => o.customer)).size;
    return { revenue, sales, ordersCount, uniqueCustomers };
  }, [filteredOrders]);

  const trendData = useMemo(() => {
    const map = {};
    filteredOrders.forEach((order) => {
      if (!map[order.date]) {
        map[order.date] = { date: order.date, revenue: 0, sales: 0 };
      }
      if (order.status !== 'Cancelled') {
        map[order.date].revenue += order.amount;
        map[order.date].sales += order.unitsSold;
      }
    });
    return Object.values(map).sort((a, b) => a.date.localeCompare(b.date));
  }, [filteredOrders]);

  const statusChartData = useMemo(() => {
    const counts = { Completed: 0, Processing: 0, Pending: 0, Cancelled: 0 };
    filteredOrders.forEach((order) => {
      if (counts[order.status] !== undefined) counts[order.status] += 1;
    });
    return Object.entries(counts)
      .filter(([, value]) => value > 0)
      .map(([name, value]) => ({
        name,
        value,
        color: STATUS_META[name]?.chartColor || '#64748b',
      }));
  }, [filteredOrders]);

  const recentOrders = useMemo(
    () => [...filteredOrders].sort((a, b) => b.date.localeCompare(a.date)),
    [filteredOrders]
  );

  const handleResetFilters = () => {
    setStartDate('2026-12-01');
    setEndDate('2026-12-14');
    setCategoryFilter('All');
    setStatusFilter('All');
  };

  return (
    <div className="dashboard-shell">
      <header className="dashboard-topbar">
        <div className="dashboard-container topbar-inner">
          <div>
            <h1>Order Management Analytics Dashboard</h1>
            <p>Monitor revenue, sales trends, order status breakdown, and recent orders</p>
          </div>
          <button type="button" className="btn-reset-top" onClick={handleResetFilters}>
            Reset Filters
          </button>
        </div>
      </header>

      <main className="dashboard-container dashboard-content">
        <section className="filter-paper">
          <div className="filter-row-4">
            <label className="filter-field">
              <span>From Date</span>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </label>
            <label className="filter-field">
              <span>To Date</span>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
              />
            </label>
            <label className="filter-field">
              <span>Category</span>
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </label>
            <label className="filter-field">
              <span>Status</span>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                {STATUSES.map((st) => (
                  <option key={st} value={st}>
                    {st}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </section>

        <section className="kpi-grid-4">
          <div className="kpi-card kpi-revenue">
            <span className="kpi-label">REVENUE</span>
            <strong className="kpi-num rev-num">₹{kpis.revenue.toLocaleString()}</strong>
            <span className="kpi-sub">Excludes cancelled orders</span>
          </div>
          <div className="kpi-card kpi-sales">
            <span className="kpi-label">SALES (UNITS)</span>
            <strong className="kpi-num sales-num">{kpis.sales}</strong>
            <span className="kpi-sub">Total items sold</span>
          </div>
          <div className="kpi-card kpi-orders">
            <span className="kpi-label">ORDERS</span>
            <strong className="kpi-num ord-num">{kpis.ordersCount}</strong>
            <span className="kpi-sub">Matching selected filters</span>
          </div>
          <div className="kpi-card kpi-customers">
            <span className="kpi-label">CUSTOMERS</span>
            <strong className="kpi-num cust-num">{kpis.uniqueCustomers}</strong>
            <span className="kpi-sub">Unique active buyers</span>
          </div>
        </section>

        <section className="charts-grid-2">
          <div className="chart-panel">
            <h2>Revenue &amp; Sales Trend (Line Chart)</h2>
            <p className="chart-sub">Solid blue: Revenue (₹) • Dashed green: Sales (Units)</p>
            <RevenueSalesLineChart trendData={trendData} />
          </div>

          <div className="chart-panel">
            <h2>Order Status Breakdown (Pie Chart)</h2>
            <p className="chart-sub">Completed, Processing, Pending &amp; Cancelled</p>
            <OrderStatusPieChart statusChartData={statusChartData} />
          </div>
        </section>

        <section className="orders-panel">
          <div className="orders-top-bar">
            <div>
              <h2>Recent Orders ({recentOrders.length})</h2>
              <p className="chart-sub">Colored status indicators for order states</p>
            </div>
            <div className="legend-chips">
              {Object.entries(STATUS_META).map(([label, meta]) => (
                <span
                  key={label}
                  className="status-indicator"
                  style={{
                    color: meta.color,
                    backgroundColor: meta.bg,
                    borderColor: meta.border,
                  }}
                >
                  <span className="status-dot" style={{ backgroundColor: meta.chartColor }} />
                  {label}
                </span>
              ))}
            </div>
          </div>

          {recentOrders.length === 0 ? (
            <p className="empty-orders-msg">No orders found matching the selected filters.</p>
          ) : (
            <div className="table-scroll">
              <table className="orders-table">
                <thead>
                  <tr>
                    <th>Order ID</th>
                    <th>Date</th>
                    <th>Customer</th>
                    <th>Category</th>
                    <th>Sales (Units)</th>
                    <th>Amount (₹)</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {recentOrders.map((order) => {
                    const meta = STATUS_META[order.status] || {
                      color: '#334155',
                      bg: '#f1f5f9',
                      border: '#cbd5e1',
                      chartColor: '#64748b',
                    };
                    return (
                      <tr key={order.id}>
                        <td>{order.id}</td>
                        <td>{order.date}</td>
                        <td>{order.customer}</td>
                        <td>{order.category}</td>
                        <td>{order.unitsSold}</td>
                        <td><strong>₹{order.amount.toLocaleString()}</strong></td>
                        <td>
                          <span
                            className="status-indicator"
                            style={{
                              color: meta.color,
                              backgroundColor: meta.bg,
                              borderColor: meta.border,
                            }}
                          >
                            <span
                              className="status-dot"
                              style={{ backgroundColor: meta.chartColor }}
                            />
                            {order.status}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </section>
      </main>
    </div>
  );
}

export default App;