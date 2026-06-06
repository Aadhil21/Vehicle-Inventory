export function formatCurrency(amount, currency = 'EUR') {
  return new Intl.NumberFormat('de-DE', {
    style: 'currency',
    currency,
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(amount);
}

export function formatDate(date) {
  return new Intl.DateTimeFormat('de-DE', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  }).format(new Date(date));
}

export function formatDateShort(date) {
  return new Intl.DateTimeFormat('de-DE', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(date));
}

export function slugify(text) {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/[\s_-]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

export function typeToLabel(type) {
  return type
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}

export function getStatusColor(status) {
  const colors = {
    AVAILABLE: 'var(--color-success)',
    SOLD: 'var(--color-danger)',
    COMING_SOON: 'var(--color-accent-primary)',
    RESERVED: 'var(--color-accent-motorcycle)',
  };
  return colors[status] || 'var(--color-text-secondary)';
}

export function getInquiryStatusLabel(status) {
  const labels = {
    NEW: 'New',
    READ: 'Read',
    RESPONDED: 'Responded',
    CLOSED: 'Closed',
  };
  return labels[status] || status;
}

export function getInquiryStatusColor(status) {
  const colors = {
    NEW: 'var(--color-accent-hypercar)',
    READ: 'var(--color-accent-motorcycle)',
    RESPONDED: 'var(--color-success)',
    CLOSED: 'var(--color-text-secondary)',
  };
  return colors[status] || 'var(--color-text-secondary)';
}

export function parseSpecs(specs) {
  if (typeof specs === 'string') {
    try {
      return JSON.parse(specs);
    } catch {
      return {};
    }
  }
  return specs || {};
}

export function parseImages(images) {
  if (typeof images === 'string') {
    try {
      return JSON.parse(images);
    } catch {
      return [];
    }
  }
  return images || [];
}

export function truncate(str, length = 100) {
  if (!str) return '';
  if (str.length <= length) return str;
  return str.substring(0, length) + '...';
}
