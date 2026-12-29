export function calculatePrice(hourlyRate, duration) {
  const parkingCharge = Number(hourlyRate) * Number(duration);
  const gst = Math.round(parkingCharge * 0.18);

  return {
    parkingCharge,
    gst,
    total: parkingCharge + gst
  };
}

export function formatINR(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(amount);
}