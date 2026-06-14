import {
  Activity,
  BarChart3,
  CheckCircle2,
  Clock3,
  Download,
  Gauge,
  LayoutDashboard,
  MapPin,
  MessageSquareText,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { useMemo, useState } from "react";
import { Period, periods } from "./data";

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const hours = ["09", "11", "13", "15", "17", "19"];

function App() {
  const [period, setPeriod] = useState<Period>("7d");
  const snapshot = periods[period];
  const maxTrend = Math.max(...snapshot.trend.map((item) => item.value));
  const maxLocation = Math.max(...snapshot.locations.map((item) => item.value));
  const maxHeat = Math.max(...snapshot.heatmap.flat());
  const trendPoints = useMemo(
    () =>
      snapshot.trend
        .map((item, index) => {
          const x = snapshot.trend.length === 1 ? 50 : (index / (snapshot.trend.length - 1)) * 100;
          const y = 94 - (item.value / maxTrend) * 76;
          return `${x},${y}`;
        })
        .join(" "),
    [maxTrend, snapshot.trend],
  );

  function exportSnapshot() {
    const payload = {
      note: "Synthetic showcase data. No customer or production data is included.",
      period,
      generated_at: new Date().toISOString(),
      analytics: snapshot,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `dialog-analytics-${period}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span>DE</span>
          <div>
            <strong>Dialog</strong>
            <small>Analytics Showcase</small>
          </div>
        </div>

        <nav>
          <button className="active" type="button">
            <LayoutDashboard size={18} />
            Overview
          </button>
          <button type="button">
            <BarChart3 size={18} />
            Engagement
          </button>
          <button type="button">
            <MessageSquareText size={18} />
            Topics
          </button>
          <button type="button">
            <MapPin size={18} />
            Locations
          </button>
        </nav>

        <div className="privacy-note">
          <ShieldCheck size={18} />
          <div>
            <strong>Privacy-safe demo</strong>
            <p>All names, events and metrics are synthetic.</p>
          </div>
        </div>
      </aside>

      <main>
        <header className="topbar">
          <div>
            <p className="eyebrow">Conversational intelligence</p>
            <h1>Analytics Overview</h1>
            <p>Understand engagement across interactive experiences.</p>
          </div>
          <div className="topbar-actions">
            <div className="period-switch" aria-label="Analytics period">
              {(["7d", "30d", "90d"] as Period[]).map((item) => (
                <button
                  className={period === item ? "active" : ""}
                  key={item}
                  onClick={() => setPeriod(item)}
                  type="button"
                >
                  {item.toUpperCase()}
                </button>
              ))}
            </div>
            <button className="export-button" onClick={exportSnapshot} type="button">
              <Download size={17} />
              Export sample
            </button>
          </div>
        </header>

        <section className="metrics">
          <Metric
            icon={<MessageSquareText />}
            label="Conversations"
            value={snapshot.conversations.toLocaleString("en-US")}
            detail={`+${snapshot.delta}% vs previous period`}
          />
          <Metric
            icon={<CheckCircle2 />}
            label="Resolved"
            value={`${snapshot.completionRate}%`}
            detail="Completed without staff handoff"
          />
          <Metric icon={<Clock3 />} label="Average duration" value={snapshot.averageDuration} detail="Active exchange time" />
          <Metric icon={<Activity />} label="Peak window" value={snapshot.peakWindow} detail="Highest engagement interval" />
        </section>

        <section className="primary-grid">
          <article className="panel trend-panel">
            <PanelHeading eyebrow="Volume" title="Conversation trend" icon={<Activity size={18} />} />
            <div className="trend-chart">
              <div className="chart-grid" />
              <svg preserveAspectRatio="none" viewBox="0 0 100 100" role="img" aria-label="Conversation trend">
                <defs>
                  <linearGradient id="area" x1="0" x2="0" y1="0" y2="1">
                    <stop offset="0%" stopColor="#20d3d0" stopOpacity=".35" />
                    <stop offset="100%" stopColor="#20d3d0" stopOpacity="0" />
                  </linearGradient>
                </defs>
                <polygon fill="url(#area)" points={`0,100 ${trendPoints} 100,100`} />
                <polyline points={trendPoints} />
              </svg>
              <div className="trend-labels">
                {snapshot.trend.map((item) => (
                  <span key={item.label}>
                    <strong>{item.value.toLocaleString("en-US")}</strong>
                    {item.label}
                  </span>
                ))}
              </div>
            </div>
          </article>

          <article className="panel outcome-panel">
            <PanelHeading eyebrow="Quality" title="Conversation outcomes" icon={<Gauge size={18} />} />
            <div
              className="donut"
              style={{
                background: `conic-gradient(${snapshot.outcomes
                  .reduce(
                    (parts, item, index) => {
                      const start = snapshot.outcomes.slice(0, index).reduce((sum, entry) => sum + entry.value, 0);
                      parts.push(`${item.color} ${start}% ${start + item.value}%`);
                      return parts;
                    },
                    [] as string[],
                  )
                  .join(", ")})`,
              }}
            >
              <div>
                <strong>{snapshot.completionRate}%</strong>
                <span>resolved</span>
              </div>
            </div>
            <div className="legend">
              {snapshot.outcomes.map((item) => (
                <div key={item.label}>
                  <i style={{ background: item.color }} />
                  <span>{item.label}</span>
                  <strong>{item.value}%</strong>
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="secondary-grid">
          <article className="panel">
            <PanelHeading eyebrow="Intent" title="Top conversation topics" icon={<Sparkles size={18} />} />
            <div className="topic-list">
              {snapshot.topics.map((item) => (
                <div className="topic-row" key={item.label}>
                  <div>
                    <span>{item.label}</span>
                    <strong>{item.value}%</strong>
                  </div>
                  <i>
                    <b style={{ width: `${item.value * 2.6}%` }} />
                  </i>
                </div>
              ))}
            </div>
          </article>

          <article className="panel heatmap-panel">
            <PanelHeading eyebrow="Timing" title="Engagement heatmap" icon={<Clock3 size={18} />} />
            <div className="heatmap">
              <span />
              {hours.map((hour) => (
                <small key={hour}>{hour}</small>
              ))}
              {snapshot.heatmap.map((row, dayIndex) => (
                <div className="heatmap-row" key={days[dayIndex]}>
                  <small>{days[dayIndex]}</small>
                  {row.map((value, hourIndex) => (
                    <i
                      key={`${dayIndex}-${hourIndex}`}
                      style={{ opacity: Math.max(0.12, value / maxHeat) }}
                      title={`${days[dayIndex]} ${hours[hourIndex]}:00 - ${value} conversations`}
                    />
                  ))}
                </div>
              ))}
            </div>
          </article>
        </section>

        <section className="bottom-grid">
          <article className="panel">
            <PanelHeading eyebrow="Footprint" title="Usage by location" icon={<MapPin size={18} />} />
            <div className="location-list">
              {snapshot.locations.map((item, index) => (
                <div key={item.label}>
                  <span>0{index + 1}</span>
                  <strong>{item.label}</strong>
                  <i>
                    <b style={{ width: `${(item.value / maxLocation) * 100}%` }} />
                  </i>
                  <em>{item.value.toLocaleString("en-US")}</em>
                </div>
              ))}
            </div>
          </article>

          <article className="panel">
            <PanelHeading eyebrow="Signals" title="What stands out" icon={<Sparkles size={18} />} />
            <div className="highlight-list">
              {snapshot.highlights.map((item) => (
                <div key={item.label}>
                  <span>{item.label}</span>
                  <strong>{item.value}</strong>
                  <p>{item.detail}</p>
                </div>
              ))}
            </div>
          </article>
        </section>

        <footer>
          <ShieldCheck size={15} />
          Showcase dataset only. No production endpoints, customer records or conversation transcripts are included.
        </footer>
      </main>
    </div>
  );
}

function Metric({
  detail,
  icon,
  label,
  value,
}: {
  detail: string;
  icon: React.ReactNode;
  label: string;
  value: string;
}) {
  return (
    <article className="metric">
      <div className="metric-icon">{icon}</div>
      <span>{label}</span>
      <strong>{value}</strong>
      <p>{detail}</p>
    </article>
  );
}

function PanelHeading({
  eyebrow,
  icon,
  title,
}: {
  eyebrow: string;
  icon: React.ReactNode;
  title: string;
}) {
  return (
    <div className="panel-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
      </div>
      {icon}
    </div>
  );
}

export default App;
