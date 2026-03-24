export function formatCurrency(value) {
  const amount = Number(value || 0);

  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 2,
  }).format(amount);
}

export function formatPercent(value) {
  const amount = Number(value || 0);
  const sign = amount > 0 ? '+' : '';

  return `${sign}${amount.toFixed(2)}%`;
}

export function formatDateTime(value) {
  if (!value) {
    return 'Pending sync';
  }

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return value;
  }

  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  }).format(date);
}

export function normalizeUserName(user) {
  return user?.fullName || user?.name || user?.username || 'Trader';
}

export function getInitials(user) {
  const source = normalizeUserName(user);
  return source
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}

export function parseChangeTone(value) {
  const numeric = Number(value || 0);
  if (numeric > 0) {
    return 'positive';
  }
  if (numeric < 0) {
    return 'negative';
  }
  return 'neutral';
}
