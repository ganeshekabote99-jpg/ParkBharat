
export async function createDemoPayment(amount, method) {
  if (!amount || Number(amount) <= 0) {
    throw new Error("Invalid payment amount.");
  }

  // Simulate payment processing
  await new Promise(resolve => setTimeout(resolve, 1500));

  // Generate a unique demo transaction ID
  const transactionId =
    "PBPAY" +
    Date.now() +
    Math.floor(1000 + Math.random() * 9000);

  // Simulate success and failure
  const success = Math.random() < 0.8;

  return {
    transactionId,
    amount: Number(amount),
    paymentMethod: method,
    status: success ? "Successful" : "Failed",
    message: success
      ? "Demo payment successful."
      : "Demo payment failed. Please try again."
  };
}
