'use client';

export default function StatsBar() {
  const stats = [
    { label: 'Active Subscribers', value: '14', suffix: 'k+' },
    { label: 'Total Donated', value: '$', amount: '2.4M' },
    { label: 'Partner Charities', value: '38', suffix: '' },
    { label: 'Prize Pool This Month', value: '$', amount: '92k' },
  ];

  return (
    <div className="stats-wrapper">
      <div className="stats-bar">
        {stats.map((stat, i) => (
          <div className="stat-item" key={i}>
            <div className="n">
              {stat.value}<span>{stat.suffix || stat.amount}</span>
            </div>
            <div className="l">{stat.label}</div>
          </div>
        ))}
      </div>

      <style jsx>{`
        .stats-wrapper {
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
          width: 100%;
          background: rgba(10, 13, 26, 0.4);
        }
        .stats-bar {
          padding: 40px 60px;
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 20px;
          max-width: 1200px;
          margin: 0 auto;
        }
        .stat-item { text-align: center; }
        .stat-item .n {
          font-family: 'Clash Display', sans-serif;
          font-size: 40px;
          font-weight: 700;
          color: #fff;
        }
        .stat-item .n span { color: var(--cyan); }
        .stat-item .l { color: var(--muted); font-size: 13px; margin-top: 4px; }

        @media (max-width: 900px) {
          .stats-bar { grid-template-columns: repeat(2, 1fr); padding: 32px 24px; gap: 32px; }
          .stat-item .n { font-size: 32px; }
        }
      `}</style>
    </div>
  );
}
