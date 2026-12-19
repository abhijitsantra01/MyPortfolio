"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  BarChart3,
  FileJson,
  Search,
} from "lucide-react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";

interface RawVendorRecord {
  vendor?: string;
  company?: string;
  entity?: string;
  title?: string;
  headline?: string;
  summary?: string;
  executive_summary?: string;
  sentiment?: string;
  label?: string;
  distilbert_sentiment?: string;
  score?: number;
  confidence?: number;
  published_at?: string;
  date?: string;
  url?: string;
}

interface NormalizedRecord {
  id: string;
  vendor: string;
  title: string;
  summary: string;
  sentiment: "Positive" | "Neutral" | "Negative";
  score?: number;
  date?: string;
  url?: string;
}

const SENTIMENT_COLORS: Record<NormalizedRecord["sentiment"], string> = {
  Positive: "#34D399",
  Neutral: "#8C93A3",
  Negative: "#E59A3C",
};

function normalizeSentiment(raw?: string): NormalizedRecord["sentiment"] {
  const val = (raw || "").toLowerCase();
  if (val.includes("pos")) return "Positive";
  if (val.includes("neg")) return "Negative";
  return "Neutral";
}

function normalizeRecords(payload: unknown): NormalizedRecord[] {
  const list: RawVendorRecord[] = Array.isArray(payload)
    ? payload
    : payload && typeof payload === "object"
      ? (
          (payload as Record<string, unknown>).records ||
          (payload as Record<string, unknown>).articles ||
          (payload as Record<string, unknown>).data ||
          []
        ) as RawVendorRecord[]
      : [];

  if (!Array.isArray(list)) return [];

  return list.map((item, idx) => ({
    id: `${idx}-${item.vendor || item.company || "vendor"}`,
    vendor: item.vendor || item.company || item.entity || "Unknown Vendor",
    title: item.title || item.headline || "Untitled Article",
    summary:
      item.executive_summary ||
      item.summary ||
      "No executive summary provided in dataset.",
    sentiment: normalizeSentiment(
      item.distilbert_sentiment || item.sentiment || item.label
    ),
    score: typeof item.score === "number" ? item.score : item.confidence,
    date: item.published_at || item.date,
    url: item.url,
  }));
}

export default function VendorAnalyticsDemoPage() {
  const [records, setRecords] = useState<NormalizedRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [missingDataset, setMissingDataset] = useState(false);
  const [query, setQuery] = useState("");
  const [sentimentFilter, setSentimentFilter] = useState<
    "All" | "Positive" | "Neutral" | "Negative"
  >("All");

  useEffect(() => {
    let active = true;
    fetch("/data/vendor-sentiment.json")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Dataset not found");
        }
        return res.json();
      })
      .then((data) => {
        if (!active) return;
        const normalized = normalizeRecords(data);
        setRecords(normalized);
        setMissingDataset(normalized.length === 0);
      })
      .catch(() => {
        if (active) {
          setMissingDataset(true);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return records.filter((rec) => {
      const matchesSentiment =
        sentimentFilter === "All" || rec.sentiment === sentimentFilter;
      const matchesQuery =
        !q ||
        rec.vendor.toLowerCase().includes(q) ||
        rec.title.toLowerCase().includes(q) ||
        rec.summary.toLowerCase().includes(q);
      return matchesSentiment && matchesQuery;
    });
  }, [records, query, sentimentFilter]);

  const sentimentCounts = useMemo(() => {
    const counts = { Positive: 0, Neutral: 0, Negative: 0 };
    for (const rec of filtered) {
      counts[rec.sentiment] += 1;
    }
    return [
      { name: "Positive", value: counts.Positive },
      { name: "Neutral", value: counts.Neutral },
      { name: "Negative", value: counts.Negative },
    ];
  }, [filtered]);

  const topVendors = useMemo(() => {
    const map = new Map<
      string,
      { vendor: string; Positive: number; Neutral: number; Negative: number; total: number }
    >();
    for (const rec of filtered) {
      const entry = map.get(rec.vendor) || {
        vendor: rec.vendor,
        Positive: 0,
        Neutral: 0,
        Negative: 0,
        total: 0,
      };
      entry[rec.sentiment] += 1;
      entry.total += 1;
      map.set(rec.vendor, entry);
    }
    return Array.from(map.values())
      .sort((a, b) => b.total - a.total)
      .slice(0, 8);
  }, [filtered]);

  const uniqueVendorCount = useMemo(
    () => new Set(records.map((r) => r.vendor)).size,
    [records]
  );

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-text-primary">
      <Navbar />
      <main className="flex-1 max-w-5xl w-full mx-auto px-6 py-12 md:py-16 space-y-8">
        <div className="space-y-4">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-1.5 text-[13px] font-mono text-text-secondary hover:text-text-primary transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Back to Projects
          </Link>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-mono uppercase tracking-[0.16em] text-accent-primary">
                EMBEDDED INTERACTIVE DEMO · NLP &amp; APPS
              </p>
              <h1 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-text-primary">
                Vendor News Analytics &amp; Sentiment Explorer
              </h1>
              <p className="text-[15px] md:text-base text-text-secondary max-w-2xl leading-relaxed">
                Hybrid inference pipeline pairing local{" "}
                <span className="font-mono text-text-primary">DistilBERT</span>{" "}
                sentiment scoring with{" "}
                <span className="font-mono text-text-primary">GPT-4o-mini</span>{" "}
                executive summaries.
              </p>
            </div>
            <Link
              href="/projects/vendor-performance-analysis"
              className="inline-flex items-center gap-1.5 rounded-md border border-border-subtle bg-surface px-3.5 py-2 text-[13px] font-medium text-text-primary hover:bg-surface-hover hover:border-border-hover transition-colors w-fit"
            >
              <BarChart3 className="h-3.5 w-3.5 text-text-secondary" aria-hidden="true" />
              View Architecture
            </Link>
          </div>
        </div>

        {loading ? (
          <div className="rounded-xl border border-border-subtle bg-surface p-10 text-center text-sm text-text-secondary">
            Loading sentiment dataset...
          </div>
        ) : missingDataset ? (
          <div className="rounded-xl border border-border-subtle bg-surface p-8 md:p-10 space-y-4">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border-subtle bg-canvas text-accent-enterprise">
              <FileJson className="h-5 w-5" aria-hidden="true" />
            </div>
            <h2 className="text-lg sm:text-xl font-semibold text-text-primary">
              Sentiment Dataset Not Found
            </h2>
            <p className="text-[15px] text-text-secondary max-w-2xl leading-relaxed">
              This embedded demo reads directly from{" "}
              <code className="rounded bg-canvas px-1.5 py-0.5 font-mono text-xs text-text-primary border border-border-subtle">
                public/data/vendor-sentiment.json
              </code>{" "}
              at zero backend cost. To activate the interactive charts and
              vendor filter, export{" "}
              <code className="rounded bg-canvas px-1.5 py-0.5 font-mono text-xs text-text-primary border border-border-subtle">
                vendor_data_with_distilbert_sentiment.json
              </code>{" "}
              from your{" "}
              <span className="font-mono text-text-primary">
                Vendor-performance-analysis
              </span>{" "}
              repository and save it at{" "}
              <code className="rounded bg-canvas px-1.5 py-0.5 font-mono text-xs text-text-primary border border-border-subtle">
                public/data/vendor-sentiment.json
              </code>
              .
            </p>
          </div>
        ) : (
          <>
            {/* Summary Cards */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="rounded-lg border border-border-subtle bg-surface p-4">
                <p className="text-xs font-mono text-text-muted">
                  Total Articles
                </p>
                <p className="text-2xl font-mono font-medium tabular-nums text-text-primary mt-1">
                  {records.length}
                </p>
              </div>
              <div className="rounded-lg border border-border-subtle bg-surface p-4">
                <p className="text-xs font-mono text-text-muted">
                  Tracked Vendors
                </p>
                <p className="text-2xl font-mono font-medium tabular-nums text-text-primary mt-1">
                  {uniqueVendorCount}
                </p>
              </div>
              <div className="rounded-lg border border-border-subtle bg-surface p-4">
                <p className="text-xs font-mono text-text-muted">
                  Filtered Matches
                </p>
                <p className="text-2xl font-mono font-medium tabular-nums text-text-primary mt-1">
                  {filtered.length}
                </p>
              </div>
              <div className="rounded-lg border border-border-subtle bg-surface p-4">
                <p className="text-xs font-mono text-text-muted">
                  Positive Share
                </p>
                <p className="text-2xl font-mono font-medium tabular-nums text-text-primary mt-1">
                  {filtered.length > 0
                    ? `${Math.round((sentimentCounts[0].value / filtered.length) * 100)}%`
                    : "0%"}
                </p>
              </div>
            </div>

            {/* Search & Filter Controls */}
            <div className="flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between rounded-lg border border-border-subtle bg-surface p-4">
              <div className="relative flex-1">
                <Search
                  className="h-4 w-4 text-text-muted absolute left-3 top-1/2 -translate-y-1/2"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search vendor, headline, or summary..."
                  aria-label="Search vendor news records"
                  className="w-full rounded-md border border-border-subtle bg-canvas pl-9 pr-3 py-2 text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-border-hover"
                />
              </div>

              <div className="flex flex-wrap gap-2">
                {(["All", "Positive", "Neutral", "Negative"] as const).map(
                  (label) => {
                    const active = sentimentFilter === label;
                    return (
                      <button
                        key={label}
                        type="button"
                        onClick={() => setSentimentFilter(label)}
                        className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                          active
                            ? "bg-btn-primary-bg text-btn-primary-text"
                            : "border border-border-subtle bg-canvas text-text-secondary hover:text-text-primary"
                        }`}
                      >
                        {label}
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            {/* Charts */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="rounded-xl border border-border-subtle bg-surface p-6 space-y-4">
                <h2 className="text-base font-semibold text-text-primary">
                  Top Vendors by Sentiment
                </h2>
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={topVendors}>
                      <CartesianGrid
                        strokeDasharray="3 3"
                        stroke="var(--border-subtle)"
                      />
                      <XAxis
                        dataKey="vendor"
                        tick={{ fill: "var(--text-secondary)", fontSize: 11 }}
                      />
                      <YAxis
                        tick={{ fill: "var(--text-secondary)", fontSize: 11 }}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "var(--bg-surface)",
                          borderColor: "var(--border-subtle)",
                          color: "var(--text-primary)",
                          fontSize: "12px",
                        }}
                      />
                      <Bar dataKey="Positive" stackId="a" fill="#34D399" />
                      <Bar dataKey="Neutral" stackId="a" fill="#8C93A3" />
                      <Bar dataKey="Negative" stackId="a" fill="#E59A3C" />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="rounded-xl border border-border-subtle bg-surface p-6 space-y-4">
                <h2 className="text-base font-semibold text-text-primary">
                  Sentiment Distribution
                </h2>
                <div className="h-72 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={sentimentCounts}
                        dataKey="value"
                        nameKey="name"
                        cx="50%"
                        cy="50%"
                        innerRadius={55}
                        outerRadius={95}
                        paddingAngle={3}
                      >
                        {sentimentCounts.map((entry) => (
                          <Cell
                            key={entry.name}
                            fill={
                              SENTIMENT_COLORS[
                                entry.name as NormalizedRecord["sentiment"]
                              ]
                            }
                          />
                        ))}
                      </Pie>
                      <Tooltip
                        contentStyle={{
                          backgroundColor: "var(--bg-surface)",
                          borderColor: "var(--border-subtle)",
                          color: "var(--text-primary)",
                          fontSize: "12px",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Article / Executive Summary Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filtered.slice(0, 24).map((rec) => (
                <article
                  key={rec.id}
                  className="rounded-xl border border-border-subtle bg-surface p-5 space-y-2.5"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="text-xs font-mono text-text-secondary">
                      {rec.vendor}
                    </span>
                    <span
                      className="rounded px-2.5 py-0.5 text-xs font-mono border"
                      style={{
                        color: SENTIMENT_COLORS[rec.sentiment],
                        borderColor: `${SENTIMENT_COLORS[rec.sentiment]}55`,
                      }}
                    >
                      {rec.sentiment}
                      {typeof rec.score === "number"
                        ? ` (${(rec.score * 100).toFixed(0)}%)`
                        : ""}
                    </span>
                  </div>
                  <h3 className="text-sm md:text-base font-semibold text-text-primary">
                    {rec.title}
                  </h3>
                  <p className="text-xs md:text-sm text-text-secondary leading-relaxed">
                    {rec.summary}
                  </p>
                </article>
              ))}
            </div>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
}
