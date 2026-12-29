'use client';

import { useMemo, useState } from 'react';
import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import {
  CurrencyCode,
  EstimatorGroup,
  EstimatorOption,
  ServiceEstimatorConfig,
} from '@/types/estimator';
import { CURRENCY_RATES } from '@/data/estimators';

interface Props {
  config: ServiceEstimatorConfig;
}

const AXEL_COLORS = {
  navy: '#1F2C3C',
  slate: '#455A65',
  orange: '#C26445',
  amber: '#F2B544',
  surface: '#F4F5F7',
  border: '#E2E6EA',
};

const PHASE_COLORS: Record<string, string> = {
  Discovery: AXEL_COLORS.slate,
  Design: AXEL_COLORS.amber,
  Development: AXEL_COLORS.navy,
  'QA & Launch': AXEL_COLORS.orange,
};

export default function ServiceEstimator({ config }: Props) {
  const [currency, setCurrency] = useState<CurrencyCode>('USD');
  const [copied, setCopied] = useState(false);

  const [selected, setSelected] = useState<Record<string, string[]>>(() => {
    const initial: Record<string, string[]> = {};
    config.groups.forEach((group) => {
      initial[group.id] = group.defaultSelected ?? [];
    });
    return initial;
  });

  const handleToggle = (group: EstimatorGroup, optionId: string) => {
    setSelected((prev) => {
      const current = prev[group.id] ?? [];
      if (group.type === 'single') {
        return { ...prev, [group.id]: [optionId] };
      }
      return {
        ...prev,
        [group.id]: current.includes(optionId)
          ? current.filter((id) => id !== optionId)
          : [...current, optionId],
      };
    });
  };

  const formatMoney = (usdAmount: number) => {
    const { symbol, rate } = CURRENCY_RATES[currency];
    const value = Math.round(usdAmount * rate);
    return `${symbol} ${value.toLocaleString()}`;
  };

  const summary = useMemo(() => {
    let total = config.basePrice;
    let weeks = config.baseWeeks;
    const lineItems: EstimatorOption[] = [];

    const phaseCostMap: Record<string, number> = {
      Discovery: config.basePrice * 0.4,
      Design: 0,
      Development: config.basePrice * 0.6,
      'QA & Launch': 0,
    };

    const phaseWeeksMap: Record<string, number> = {
      Discovery: Math.max(0.5, config.baseWeeks * 0.5),
      Design: 0,
      Development: Math.max(0.5, config.baseWeeks * 0.5),
      'QA & Launch': 0,
    };

    config.groups.forEach((group) => {
      const chosenIds = selected[group.id] ?? [];
      group.options.forEach((opt) => {
        if (chosenIds.includes(opt.id)) {
          total += opt.price;
          weeks += opt.weeks;
          lineItems.push(opt);

          const phase = opt.phase ?? 'Development';
          phaseCostMap[phase] = (phaseCostMap[phase] ?? 0) + opt.price;
          phaseWeeksMap[phase] = (phaseWeeksMap[phase] ?? 0) + opt.weeks;
        }
      });
    });

    const low = Math.round(total * 0.92);
    const high = Math.round(total * 1.12);

    const donutData = Object.entries(phaseCostMap)
      .filter(([, value]) => value > 0)
      .map(([name, value]) => ({
        name,
        value: Math.round(value * CURRENCY_RATES[currency].rate),
        color: PHASE_COLORS[name] ?? AXEL_COLORS.navy,
      }));

    const timelineData = Object.entries(phaseWeeksMap)
      .filter(([, value]) => value > 0)
      .map(([name, value]) => ({
        name: name === 'QA & Launch' ? 'QA' : name,
        weeks: Number(value.toFixed(1)),
        fill: PHASE_COLORS[name] ?? AXEL_COLORS.slate,
      }));

    const topItemsData = [...lineItems]
      .sort((a, b) => b.price - a.price)
      .slice(0, 5)
      .map((item) => ({
        name: item.label.length > 18 ? item.label.slice(0, 18) + '…' : item.label,
        cost: Math.round(item.price * CURRENCY_RATES[currency].rate),
      }));

    const maxPossible = config.groups.reduce(
      (sum, g) => sum + g.options.reduce((s, o) => s + o.price, 0),
      config.basePrice
    );
    const complexityPct = Math.min(
      100,
      Math.max(15, Math.round((total / Math.max(maxPossible, 1)) * 100))
    );

    const gaugeData = [
      { name: 'Selected', value: complexityPct, color: AXEL_COLORS.orange },
      { name: 'Remaining', value: 100 - complexityPct, color: AXEL_COLORS.border },
    ];

    return {
      total,
      low,
      high,
      weeks: Math.ceil(weeks),
      lineItems,
      donutData,
      timelineData,
      topItemsData,
      complexityPct,
      gaugeData,
    };
  }, [config, selected, currency]);

  const copyQuote = () => {
    const lines = [
      `${config.title} (${currency})`,
      `Estimated Range: ${formatMoney(summary.low)} – ${formatMoney(summary.high)}${
        config.billingModel === 'monthly' ? '/mo' : ''
      }`,
      config.billingModel === 'project'
        ? `Timeline: ~${summary.weeks} weeks`
        : `Billing: Monthly Retainer`,
      '',
      'Selected Scope:',
      ...summary.lineItems.map((item) => `- ${item.label}: ${formatMoney(item.price)}`),
    ];
    navigator.clipboard.writeText(lines.join('\n'));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="min-h-screen bg-[#F4F5F7] text-[#1F2C3C] py-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-5 border-b border-[#E2E6EA]">
          <div>
            <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#1F2C3C]">
              {config.title}
            </h1>
            <p className="text-sm text-[#455A65] mt-1">{config.subtitle}</p>
          </div>

          <div className="inline-flex border border-[#E2E6EA] bg-white p-0.5 self-start rounded">
            {(['USD', 'EUR', 'GBP', 'PKR'] as CurrencyCode[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setCurrency(code)}
                className={`px-3 py-1.5 text-xs font-medium rounded-sm transition-colors ${
                  currency === code
                    ? 'bg-[#1F2C3C] text-white'
                    : 'text-[#455A65] hover:text-[#1F2C3C]'
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>

        {/* Main Grid */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: Option Cards */}
          <div className="lg:col-span-7 space-y-5">
            {config.groups.map((group) => {
              const activeIds = selected[group.id] ?? [];
              return (
                <div key={group.id}>
                  <div className="flex items-baseline justify-between mb-2.5">
                    <h2 className="text-sm font-semibold text-[#1F2C3C]">{group.title}</h2>
                    <span className="text-xs text-[#455A65]">
                      {group.type === 'single' ? 'Select one' : 'Select any'}
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {group.options.map((opt) => {
                      const isActive = activeIds.includes(opt.id);
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleToggle(group, opt.id)}
                          className={`text-left p-3.5 bg-white border transition-all duration-150 hover:-translate-y-0.5 ${
                            isActive
                              ? 'border-[#1F2C3C] border-l-4 border-l-[#C26445]'
                              : 'border-[#E2E6EA] hover:border-[#455A65]'
                          }`}
                        >
                          <div className="flex items-start justify-between gap-2">
                            <span className="text-sm font-medium text-[#1F2C3C]">
                              {opt.label}
                            </span>
                            <span
                              className={`text-xs font-mono whitespace-nowrap ${
                                isActive ? 'text-[#C26445] font-semibold' : 'text-[#455A65]'
                              }`}
                            >
                              +{formatMoney(opt.price)}
                            </span>
                          </div>
                          {opt.description && (
                            <p className="text-xs text-[#455A65] mt-1 leading-relaxed">
                              {opt.description}
                            </p>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Right: Sticky Summary + 2x2 Chart Grid */}
          <aside className="lg:col-span-5 lg:sticky lg:top-6 space-y-4">
            {/* Total & Actions Card */}
            <div className="bg-white border border-[#E2E6EA] p-5">
              <div className="flex items-start justify-between gap-3 pb-4 border-b border-[#E2E6EA]">
                <div>
                  <div className="text-xs text-[#455A65]">Estimated Investment</div>
                  <div className="text-2xl font-semibold text-[#1F2C3C] mt-0.5 tabular-nums">
                    {formatMoney(summary.low)} – {formatMoney(summary.high)}
                    {config.billingModel === 'monthly' && (
                      <span className="text-xs font-normal text-[#455A65]"> /mo</span>
                    )}
                  </div>
                </div>
                {config.billingModel === 'project' && (
                  <span className="text-xs font-medium px-2.5 py-1 bg-[#F2B544]/20 text-[#1F2C3C] border border-[#F2B544]">
                    ~{summary.weeks} Weeks
                  </span>
                )}
              </div>

              <div className="py-3 space-y-1.5 max-h-40 overflow-y-auto">
                <div className="flex justify-between text-xs text-[#455A65]">
                  <span>Base Scope</span>
                  <span className="font-mono text-[#1F2C3C]">
                    {formatMoney(config.basePrice)}
                  </span>
                </div>
                {summary.lineItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex justify-between gap-3 text-xs text-[#1F2C3C]"
                  >
                    <span className="truncate">{item.label}</span>
                    <span className="font-mono text-[#455A65] shrink-0">
                      {formatMoney(item.price)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-[#E2E6EA] grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={copyQuote}
                  className="py-2.5 px-3 bg-[#1F2C3C] text-white text-xs font-semibold hover:bg-[#455A65] transition-colors"
                >
                  {copied ? 'Quote Copied' : 'Copy Summary'}
                </button>
                <a
                  href="/contact"
                  className="flex items-center justify-center py-2.5 px-3 bg-[#C26445] text-white text-xs font-semibold hover:opacity-90 transition-opacity"
                >
                  Book Discovery Call
                </a>
              </div>
            </div>

            {/* 2x2 Visual Breakdown Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* 1. Phase Cost Donut */}
              <div className="bg-white border border-[#E2E6EA] p-3.5">
                <div className="text-xs font-semibold text-[#1F2C3C] mb-2">Cost by Phase</div>
                <div className="h-36">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={summary.donutData}
                        dataKey="value"
                        nameKey="name"
                        innerRadius={34}
                        outerRadius={54}
                        paddingAngle={2}
                      >
                        {summary.donutData.map((entry, idx) => (
                          <Cell key={idx} fill={entry.color} />
                        ))}
                      </Pie>
                      <Tooltip
                        formatter={(val) =>
                          `${CURRENCY_RATES[currency].symbol} ${Number(val ?? 0).toLocaleString()}`
                        }
                      />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* 2. Scope Complexity Gauge */}
              <div className="bg-white border border-[#E2E6EA] p-3.5 flex flex-col justify-between">
                <div className="text-xs font-semibold text-[#1F2C3C]">Scope Complexity</div>
                <div className="h-28 relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={summary.gaugeData}
                        dataKey="value"
                        startAngle={180}
                        endAngle={0}
                        cx="50%"
                        cy="85%"
                        innerRadius={42}
                        outerRadius={56}
                        stroke="none"
                      >
                        {summary.gaugeData.map((entry, idx) => (
                          <Cell key={idx} fill={entry.color} />
                        ))}
                      </Pie>
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute inset-x-0 bottom-2 text-center">
                    <span className="text-lg font-semibold text-[#1F2C3C] tabular-nums">
                      {summary.complexityPct}%
                    </span>
                    <div className="text-[10px] text-[#455A65]">
                      {summary.complexityPct > 70
                        ? 'Enterprise'
                        : summary.complexityPct > 40
                        ? 'Growth'
                        : 'MVP'}
                    </div>
                  </div>
                </div>
              </div>

              {/* 3. Timeline Bar Chart */}
              <div className="bg-white border border-[#E2E6EA] p-3.5">
                <div className="text-xs font-semibold text-[#1F2C3C] mb-2">
                  Phase Duration (wks)
                </div>
                <div className="h-36">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={summary.timelineData}
                      margin={{ top: 4, right: 4, left: -24, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E6EA" vertical={false} />
                      <XAxis dataKey="name" tick={{ fontSize: 10, fill: '#455A65' }} />
                      <YAxis tick={{ fontSize: 10, fill: '#455A65' }} />
                      <Tooltip />
                      <Bar dataKey="weeks" radius={[2, 2, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* 4. Top Cost Drivers (Horizontal Bar) */}
              <div className="bg-white border border-[#E2E6EA] p-3.5">
                <div className="text-xs font-semibold text-[#1F2C3C] mb-2">Top Cost Drivers</div>
                <div className="h-36">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart
                      data={summary.topItemsData}
                      layout="vertical"
                      margin={{ top: 4, right: 8, left: 4, bottom: 0 }}
                    >
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E6EA" horizontal={false} />
                      <XAxis type="number" hide />
                      <YAxis
                        type="category"
                        dataKey="name"
                        width={76}
                        tick={{ fontSize: 9, fill: '#455A65' }}
                      />
                      <Tooltip
                        formatter={(val) =>
                          `${CURRENCY_RATES[currency].symbol} ${Number(val ?? 0).toLocaleString()}`
                        }
                      />
                      <Bar dataKey="cost" fill={AXEL_COLORS.slate} radius={[0, 2, 2, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}