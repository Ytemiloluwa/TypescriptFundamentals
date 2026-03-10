// ← REMOVE THIS when you're ready to be checked by TypeScript!
/**
 * END-OF-DAY 1 CHALLENGE
 * =======================
 * Interswitch Developer Academy — TypeScript Fundamentals
 *
 * Complete every TODO below. Rules:
 *   - No 'any' types in your final solution
 *   - Remove // before submitting
 *   - Run: npm run check  (must pass with zero errors)
 *
 * Context: You are building the type system for a fictional
 * Nigerian fintech app called "SwiftPay".
 */
// ================================================================
// SECTION 1 — Type Annotations & Basic Types
// ================================================================
// TODO 1a: Add explicit type annotations to each variable.
// Do NOT change the values — only add ': type' after the name.
var appName = "SwiftPay";
var appVersion = 2;
var isMaintenanceMode = false;
var maxTransferLimit = 5000000;
var supportEmail = "support@swiftpay.ng";
// TODO 1b: These variables use the wrong types — fix the ANNOTATION, not the value.
var referenceCode = "REF-20260120-001";
var retryCount = 3;
var isVerified = true;
// TODO 1c: Add the correct array type annotations.
var supportedCurrencies = ["NGN", "USD", "GBP", "EUR"];
var transactionFees = [50, 100, 150, 200, 250];
var featureFlags = [true, false, true, true];
// TODO 1d: Define this tuple
var lastTransaction = ["TXN-001", 5000, true];
// TODO 2b: Create a variable 'user1' using SwiftPayUser.
// Then try to change 'user1.id' — it should fail! (leave the attempt commented out)
var user1 = {
    id: "ISW-001",
    firstName: "Temi",
    lastName: "Yusuf",
    email: "Temi.Yusuf@interswitchng.com",
    bvn: "12345678901",
    tier: 1,
    isActive: true,
    createdAt: new Date()
};
// TODO 3c: Create a valid Transaction object called 'sampleTx'.
// The compiler must accept it without errors.
var sampleTx = {
    id: "iSW-001",
    refrence: "ref 123",
    amount: 200,
    fee: 20,
    type: "withdrawal",
    status: "processing",
    currency: "EUR",
    narration: "withdrawing my last card",
    senderID: "Temi",
    receiverID: "Sayo",
    createdAt: new Date(),
};
// ================================================================
// SECTION 5 — Typed Functions
// ================================================================
// // TODO 5a: Add type annotations to all parameters and return types.
//
// function formatNaira(amount) {
//     return `₦${amount.toLocaleString("en-NG", {minimumFractionDigits: 2})}`;
// }
//
// function maskAccountNumber(accountNumber) {
//     return `****${accountNumber.slice(-4)}`;
// }
//
// // TODO 5b: Type this function — it takes a Transaction and returns
// // a human-readable summary string.
// // Example: "Transfer of ₦5,000.00 to 0123456789 — SUCCESS"
// function getTransactionSummary(tx) {
//     const statusLabel = tx.status.toUpperCase();
//     return `${tx.type} of ${formatNaira(tx.amount)} — ${statusLabel}`;
// }
//
// // TODO 5c: Define a 'PaymentHandler' callback type:
// //   Takes: (transaction: Transaction, error: string | null)
// //   Returns: void
// // Then type the 'onPaymentComplete' parameter below.
//
// function processPayment(
//     request, // should be CreateTransactionRequest
//     onPaymentComplete, // should be PaymentHandler
// ) {
//     // Simulated processing
//     const mockTransaction = {
//         id: "TXN-" + Date.now(),
//         reference: "REF-" + Math.random().toString(36).slice(2),
//         amount: request.amount,
//         fee: request.amount * 0.015,
//         type: request.type,
//         status: "success",
//         currency: request.currency,
//         narration: request.narration,
//         senderId: "user_self",
//         receiverId: request.receiverId,
//         createdAt: new Date(),
//     } as Transaction; // cast for simulation purposes
//
//     onPaymentComplete(mockTransaction, null);
// }
// ================================================================
// SECTION 6 — Type Guards & Narrowing
// ================================================================
// TODO 6a: Write a custom type guard 'isTransaction'
// that returns true if an unknown object is a Transaction.
// It must check for: id (string), amount (number), status (string).
function isTransaction(obj) {
    // Your implementation here
    return false;
}
function isApiError(obj) {
    // Your implementation here
    return false;
}
// TODO 6c: Implement 'handleApiResponse' using your type guards.
// It should log success info OR error info based on the shape.
function handleApiResponse(response) {
    // Your implementation here
}
// TODO 6d: Implement 'describeTransaction' using a switch on status.
// For each status, return a descriptive message string.
// TypeScript should warn you if you miss a status!
function describeTransaction(status) {
    // Your switch statement here
    return "";
}
// ================================================================
// SECTION 7 — MINI CHALLENGE
// ================================================================
/**
 * TODO 7: Build a 'TransactionValidator' object with these methods.
 * All methods must be fully typed — no 'any'.
 *
 *  validate(tx: unknown): tx is Transaction
 *    Returns true if the object is a valid Transaction shape.
 *
 *  isComplete(tx: Transaction): boolean
 *    Returns true if status is 'success' or 'failed' or 'reversed'.
 *
 *  isPending(tx: Transaction): boolean
 *    Returns true if status is 'pending' or 'processing'.
 *
 *  getTotalWithFee(tx: Transaction): Naira
 *    Returns amount + fee.
 *
 *  formatSummary(tx: Transaction): string
 *    Returns "[TYPE] ₦[AMOUNT] | [STATUS] | Ref: [REFERENCE]"
 *    e.g. "TRANSFER ₦5,000.00 | SUCCESS | Ref: REF-abc123"
 */
var TransactionValidator = {
// Your implementations here
};
// ================================================================
// VERIFICATION — uncomment and run to test your implementations
// ================================================================
// const testTx: Transaction = {
//   id: "TXN-001",
//   reference: "REF-abc123",
//   amount: 5000,
//   fee: 75,
//   type: "transfer",
//   status: "success",
//   currency: "NGN",
//   narration: "School fees",
//   senderId: "U001",
//   receiverId: "U002",
//   createdAt: new Date(),
// };
// console.log("Format:", formatNaira(testTx.amount));
// console.log("Mask:", maskAccountNumber("0123456789"));
// console.log("Summary:", getTransactionSummary(testTx));
// console.log("Is complete:", TransactionValidator.isComplete(testTx));
// console.log("Total + fee:", TransactionValidator.getTotalWithFee(testTx));
// console.log("Formatted:", TransactionValidator.formatSummary(testTx));
// handleApiResponse(testTx);
// handleApiResponse({ code: 400, message: "Insufficient funds", retryable: true });
