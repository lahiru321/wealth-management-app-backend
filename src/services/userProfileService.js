const Income = require('../models/Income');
const Asset = require('../models/Asset');
const Liability = require('../models/Liability');
const CreditCard = require('../models/CreditCard');

function toCurrency(value) {
  return Math.round((Number(value) || 0) * 100) / 100;
}

function toPercent(value) {
  return Math.round((Number(value) || 0) * 1000) / 10; // one decimal place
}

function pickTopNBy(items, key, n) {
  return [...items]
    .sort((a, b) => (Number(b[key]) || 0) - (Number(a[key]) || 0))
    .slice(0, n);
}

async function fetchAllCollections() {
  const [incomes, assets, liabilities, creditCards] = await Promise.all([
    Income.find({}).lean().exec(),
    Asset.find({}).lean().exec(),
    Liability.find({}).lean().exec(),
    CreditCard.find({}).lean().exec(),
  ]);
  return { incomes, assets, liabilities, creditCards };
}

function computeAssetBreakdown(assets) {
  const liquidTypes = new Set(['Savings Account', 'Checking Account']);
  let liquidAssets = 0;
  let longTermAssets = 0;
  for (const a of assets) {
    const value = Number(a.currentValue) || 0;
    if (liquidTypes.has(a.assetType)) {
      liquidAssets += value;
    } else {
      longTermAssets += value;
    }
  }
  return { liquidAssets: toCurrency(liquidAssets), longTermAssets: toCurrency(longTermAssets) };
}

function computeCreditUtilization(creditCards) {
  let totalBalance = 0;
  let totalLimit = 0;
  const perCard = [];
  for (const c of creditCards) {
    const balance = Number(c.balance) || 0;
    const limit = Number(c.creditLimit) || 0;
    const util = limit > 0 ? (balance / limit) * 100 : 0;
    totalBalance += balance;
    totalLimit += limit;
    perCard.push({ name: c.name, balance: toCurrency(balance), limit: toCurrency(limit), utilizationPct: toPercent(util) });
  }
  const overallUtilPct = totalLimit > 0 ? (totalBalance / totalLimit) * 100 : 0;
  return {
    overallUtilizationPct: toPercent(overallUtilPct),
    totalCreditBalance: toCurrency(totalBalance),
    totalCreditLimit: toCurrency(totalLimit),
    perCard,
  };
}

function estimateMonthlyDebtPayments(liabilities, creditCards) {
  // Heuristics: 1% of installment balances + 2% of credit card balances
  const monthlyLiability = liabilities.reduce((sum, l) => sum + (Number(l.balance) || 0) * 0.01, 0);
  const monthlyCards = creditCards.reduce((sum, c) => sum + (Number(c.balance) || 0) * 0.02, 0);
  return toCurrency(monthlyLiability + monthlyCards);
}

function summarizeIncomes(incomes) {
  const totalMonthlyIncome = incomes.reduce((sum, i) => sum + (Number(i.amount) || 0), 0);
  const mainSources = pickTopNBy(
    incomes.map(i => ({ incomeSource: i.incomeSource, amount: toCurrency(i.amount || 0) })),
    'amount',
    3
  );
  return { incomeMonthly: toCurrency(totalMonthlyIncome), mainSources };
}

function summarizeLiabilities(liabilities) {
  const totalLiabilities = liabilities.reduce((sum, l) => sum + (Number(l.balance) || 0), 0);
  const topByRate = pickTopNBy(
    liabilities.map(l => ({ name: l.name, type: l.type, balance: toCurrency(l.balance || 0), rate: Number(l.rate) || 0 })),
    'rate',
    3
  );
  return { totalLiabilities: toCurrency(totalLiabilities), topByRate };
}

function summarizeAssets(assets) {
  const totalAssets = assets.reduce((sum, a) => sum + (Number(a.currentValue) || 0), 0);
  const topByValue = pickTopNBy(
    assets.map(a => ({ name: a.name, assetType: a.assetType, currentValue: toCurrency(a.currentValue || 0) })),
    'currentValue',
    3
  );
  const { liquidAssets, longTermAssets } = computeAssetBreakdown(assets);
  return { totalAssets: toCurrency(totalAssets), liquidAssets, longTermAssets, topByValue };
}

async function buildUserProfileSummary() {
  const { incomes, assets, liabilities, creditCards } = await fetchAllCollections();

  const incomeSummary = summarizeIncomes(incomes);
  const liabilitySummary = summarizeLiabilities(liabilities);
  const assetSummary = summarizeAssets(assets);
  const creditUtil = computeCreditUtilization(creditCards);
  const estMonthlyDebtPayments = estimateMonthlyDebtPayments(liabilities, creditCards);

  const savingsRatePct = incomeSummary.incomeMonthly > 0
    ? toPercent(((incomeSummary.incomeMonthly - estMonthlyDebtPayments) / incomeSummary.incomeMonthly) * 100)
    : 0;

  const debtToIncomePct = incomeSummary.incomeMonthly > 0
    ? toPercent((estMonthlyDebtPayments / incomeSummary.incomeMonthly) * 100)
    : 0;

  return {
    summary: {
      incomeMonthly: toCurrency(incomeSummary.incomeMonthly),
      totalAssets: toCurrency(assetSummary.totalAssets),
      liquidAssets: toCurrency(assetSummary.liquidAssets),
      longTermAssets: toCurrency(assetSummary.longTermAssets),
      totalLiabilities: toCurrency(liabilitySummary.totalLiabilities),
      creditUtilizationPct: toPercent(creditUtil.overallUtilizationPct),
      debtToIncomePct: toPercent(debtToIncomePct),
      estMonthlyDebtPayments: toCurrency(estMonthlyDebtPayments),
      estSavingsRatePct: toPercent(savingsRatePct),
    },
    details: {
      mainIncomeSources: incomeSummary.mainSources,
      topAssetsByValue: assetSummary.topByValue,
      topLiabilitiesByRate: liabilitySummary.topByRate,
      creditCards: creditUtil.perCard,
    },
  };
}

module.exports = {
  buildUserProfileSummary,
};






