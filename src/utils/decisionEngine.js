const BUSINESS_PROFILES = {
  retail: {
    label: 'Retail Store',
    focus: 'fast turnover and stock control',
    channelMix: 'walk-in driven',
  },
  services: {
    label: 'Service Business',
    focus: 'capacity planning and scheduling',
    channelMix: 'appointment and repeat clients',
  },
  online: {
    label: 'Online Business',
    focus: 'conversion and fulfillment speed',
    channelMix: 'digital-first orders',
  },
};

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

function parseUnstructuredNotes(notes = '') {
  const normalized = notes.toLowerCase();
  const budgetMatch = normalized.match(/budget[^\d]*(\d{3,})/i);
  const expenseMatch = normalized.match(/expense[^\d]*(\d{3,})/i);
  const staffMatch = normalized.match(/staff[^\d]*(\d{1,3})/i);
  const churnRisk = /(complaint|delay|refund|late)/i.test(normalized);
  const demandSpike = /(festival|season|sale|weekend|campaign)/i.test(normalized);

  return {
    monthlyBudgetHint: budgetMatch ? Number(budgetMatch[1]) : null,
    monthlyExpenseHint: expenseMatch ? Number(expenseMatch[1]) : null,
    teamSizeHint: staffMatch ? Number(staffMatch[1]) : null,
    churnRisk,
    demandSpike,
    hasNotes: notes.trim().length > 0,
  };
}

export function buildDecisionContext(processedData, businessType = 'retail', notes = '') {
  const profile = BUSINESS_PROFILES[businessType] || BUSINESS_PROFILES.retail;
  const parsedNotes = parseUnstructuredNotes(notes);

  const revenue = processedData.kpis.totalRevenue;
  const transactions = processedData.kpis.totalTransactions;
  const avgOrder = processedData.kpis.avgOrderValue;

  const lowStockCount = processedData.products.filter((item) => item.stockLeft <= 170).length;
  const highDemandCount = processedData.products.filter((item) => item.totalQuantity >= 95).length;

  const topCategory = [...processedData.categories].sort((a, b) => b.revenue - a.revenue)[0];
  const regularRevenue = processedData.customerTypes.find((c) => c.type === 'Regular')?.revenue || 0;
  const walkInRevenue = processedData.customerTypes.find((c) => c.type === 'Walk-in')?.revenue || 0;

  const suggestedExpense = parsedNotes.monthlyExpenseHint || Math.round(revenue * 0.58);
  const suggestedBudget = parsedNotes.monthlyBudgetHint || Math.round(revenue * 0.62);

  return {
    profile,
    notes: parsedNotes,
    kpis: {
      revenue,
      transactions,
      avgOrder,
      lowStockCount,
      highDemandCount,
      topCategory: topCategory?.category || 'Unknown',
      regularRevenue,
      walkInRevenue,
      suggestedExpense,
      suggestedBudget,
      grossBuffer: suggestedBudget - suggestedExpense,
    },
  };
}

export function createAgentRecommendations(context) {
  const {
    profile,
    notes,
    kpis: {
      revenue,
      transactions,
      avgOrder,
      lowStockCount,
      highDemandCount,
      topCategory,
      regularRevenue,
      walkInRevenue,
      suggestedExpense,
      suggestedBudget,
      grossBuffer,
    },
  } = context;

  const lowStockSeverity = clamp(lowStockCount * 11, 10, 90);
  const demandPressure = clamp(highDemandCount * 13, 12, 95);
  const financePressure = clamp(Math.round((suggestedExpense / Math.max(1, suggestedBudget)) * 100), 20, 98);

  return [
    {
      agent: 'AI Business Assistant',
      area: 'Decision Desk',
      confidence: clamp(72 + (notes.hasNotes ? 10 : 0), 70, 95),
      summary: `Prioritize ${profile.focus}; current average order is Rs ${avgOrder}.`,
      recommendation: `Run one weekly review for inventory, campaigns, and cashflow using this dashboard as your single decision sheet.`,
    },
    {
      agent: 'Operations Agent',
      area: 'Inventory and Scheduling',
      confidence: clamp(68 + Math.round((100 - lowStockSeverity) * 0.2), 65, 93),
      summary: `${lowStockCount} SKUs need stock attention, while demand pressure is ${demandPressure}%.`,
      recommendation: lowStockCount > 2
        ? 'Auto-create restock tasks for low-stock items and cap same-day promotions until stock reaches safety thresholds.'
        : 'Inventory is stable. Shift team hours toward faster order processing during peak demand windows.',
    },
    {
      agent: 'Marketing Agent',
      area: 'Campaign Intelligence',
      confidence: clamp(70 + (notes.demandSpike ? 8 : 0), 66, 94),
      summary: `${topCategory} leads by revenue. Revenue split: Regular ${Math.round((regularRevenue / Math.max(1, revenue)) * 100)}%, Walk-in ${Math.round((walkInRevenue / Math.max(1, revenue)) * 100)}%.`,
      recommendation: notes.demandSpike
        ? `Launch a short, high-frequency campaign around ${topCategory} bundles while demand momentum is high.`
        : `Test two micro-campaigns for ${topCategory}: one loyalty offer for regulars and one discovery offer for new customers.`,
    },
    {
      agent: 'Finance Agent',
      area: 'Budget and Forecasting',
      confidence: clamp(75 - Math.round(financePressure * 0.12), 62, 90),
      summary: `Estimated expense run-rate is Rs ${suggestedExpense.toLocaleString()} on a budget target of Rs ${suggestedBudget.toLocaleString()}.`,
      recommendation: grossBuffer >= 0
        ? `Maintain current spend but reserve Rs ${grossBuffer.toLocaleString()} as a volatility buffer before scaling fixed costs.`
        : `Reduce discretionary spend by about Rs ${Math.abs(grossBuffer).toLocaleString()} to avoid short-term cash stress.`,
    },
    {
      agent: 'Support Agent',
      area: 'Customer Automation',
      confidence: clamp(74 - (notes.churnRisk ? 6 : 0), 65, 92),
      summary: `With ${transactions.toLocaleString()} transactions, support load will benefit from a first-response bot layer.`,
      recommendation: notes.churnRisk
        ? 'Deploy automated triage for complaints/refunds first, and route priority tickets to a human within one hour.'
        : 'Automate FAQs, order status, and return policy responses to keep support response times under five minutes.',
    },
  ];
}

export function getScalabilitySnapshots(context) {
  const { kpis } = context;
  const baseThroughput = Math.round(kpis.transactions / 30);

  return [
    {
      type: 'Retail',
      leverage: 'Shelf-level replenishment + local promo loops',
      nextStep: `Set daily restock trigger at ${Math.max(80, Math.round(kpis.lowStockCount * 25))} units for top movers.`,
      readiness: clamp(65 + Math.round((kpis.regularRevenue / Math.max(1, kpis.revenue)) * 20), 50, 94),
    },
    {
      type: 'Services',
      leverage: 'Appointment balancing + repeat reminders',
      nextStep: `Plan staffing for ${Math.max(4, Math.round(baseThroughput / 3))} peak slots per day.`,
      readiness: clamp(58 + Math.round(kpis.avgOrder / 20), 48, 90),
    },
    {
      type: 'Online',
      leverage: 'Conversion nudges + fulfillment SLA tracking',
      nextStep: `Use cart-abandon flows and keep dispatch under ${Math.max(6, 24 - kpis.lowStockCount)} hours.`,
      readiness: clamp(60 + Math.round((kpis.walkInRevenue / Math.max(1, kpis.revenue)) * 35), 46, 92),
    },
  ];
}

export function summarizeUnstructuredInput(text = '') {
  const parsed = parseUnstructuredNotes(text);
  const insights = [];

  if (parsed.monthlyBudgetHint) {
    insights.push(`Budget hint detected: Rs ${parsed.monthlyBudgetHint.toLocaleString()}.`);
  }
  if (parsed.monthlyExpenseHint) {
    insights.push(`Expense hint detected: Rs ${parsed.monthlyExpenseHint.toLocaleString()}.`);
  }
  if (parsed.teamSizeHint) {
    insights.push(`Team size hint detected: ${parsed.teamSizeHint}.`);
  }
  if (parsed.churnRisk) {
    insights.push('Churn risk keywords found (complaint/refund/delay).');
  }
  if (parsed.demandSpike) {
    insights.push('Demand spike signals detected (sale/season/festival/campaign).');
  }

  if (!insights.length) {
    insights.push('No structured fields found; using baseline assumptions from your historical dataset.');
  }

  return insights;
}
