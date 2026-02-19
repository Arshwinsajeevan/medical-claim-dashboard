export default function formatCurrency(value) {
  const amount = Number(value);

  if (!value || isNaN(amount)) {
    return "$0.00";
  }

  return `$${amount.toFixed(2)}`;
}
