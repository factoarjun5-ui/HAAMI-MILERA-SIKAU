// Put only PUBLIC merchant receiving details here. Never put API secrets here.
// Replace account/mobile text with your official eSewa/Khalti merchant details.
// Optional QR image: upload your QR as assets/esewa-qr.png etc and set the matching path.
window.PAYMENT_INFO = {
  esewa: { instructions: "Pay the exact amount to your official eSewa merchant ID/mobile: REPLACE_WITH_YOUR_ESEWA_ID. Then enter the transaction reference below.", qr: "" },
  khalti: { instructions: "Pay the exact amount to your official Khalti merchant ID: REPLACE_WITH_YOUR_KHALTI_ID. Then enter the transaction reference below.", qr: "" },
  bank: { instructions: "Add your bank name, account holder and account number here. Then enter the bank transaction reference below.", qr: "" }
};
