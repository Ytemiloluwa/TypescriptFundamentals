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
let appName: string = "SwiftPay";
let appVersion: number = 2;
let isMaintenanceMode: boolean = false;
let maxTransferLimit: number = 5_000_000;
let supportEmail: string = "support@swiftpay.ng";

// TODO 1b: These variables use the wrong types — fix the ANNOTATION, not the value.
let referenceCode: string = "REF-20260120-001";
let retryCount: number = 3;
let isVerified: boolean = true;

// TODO 1c: Add the correct array type annotations.
let supportedCurrencies: string[] = ["NGN", "USD", "GBP", "EUR"];
let transactionFees: number[] = [50, 100, 150, 200, 250];
let featureFlags: boolean[] = [true, false, true, true];

// TODO 1d: Define this tuple
let lastTransaction: [string, number, boolean] = ["TXN-001", 5000, true];

// ================================================================
// SECTION 2 — Interfaces
// ================================================================

// TODO 2a: Define a 'SwiftPayUser' interface with these properties:
//   id          — string, readonly
//   firstName   — string
//   lastName    — string
//   email       — string
//   phone       — string, optional
//   bvn         — string, readonly
//   tier        — 1 | 2 | 3   (number literal union)
//   isActive    — boolean
//   createdAt   — Date, readonly

interface SwiftPayUser {
    readonly id: string;
    firstName: string;
    lastName: string;
    email: string;
    phone?: string;
    readonly bvn: string;
    tier: 1 | 2 | 3;
    isActive: boolean;
    readonly createdAt: Date;
}

// TODO 2b: Create a variable 'user1' using SwiftPayUser.
// Then try to change 'user1.id' — it should fail! (leave the attempt commented out)

let user1: SwiftPayUser = {
    id: "ISW-001",
    firstName: "Temi",
    lastName: "Yusuf",
    email: "Temi.Yusuf@interswitchng.com",
    bvn: "12345678901",
    tier: 1,
    isActive: true,
    createdAt: new Date()
};

// user1.id = "ISW-002"

// TODO 2c: Define a 'BankAccount' interface with:
//   accountNumber  — string, readonly
//   accountName    — string
//   bankCode       — string
//   balance        — number
//   currency       — string
//   isDefault      — boolean

interface BankAccount {
    readonly accountNumber: string;
    accountName: string;
    bankCode: string;
    balance: number;
    currency: String;
    isDefault: boolean;
}

// TODO 2d: Define 'SwiftPayUserWithAccount' by EXTENDING both
// SwiftPayUser and adding an 'accounts: BankAccount[]' field.
// (Use interface extension)

interface SwiftPayUserWithAccount extends SwiftPayUser {
    accounts: BankAccount[];
}

// ================================================================
// SECTION 3 — Type Aliases & Union Types
// (covers Slide Day 2 & 3)
// ================================================================

// TODO 3a: Define four type aliases based on the descriptions below.
//
//   TransactionStatus
//     A transaction goes through a lifecycle: it starts off waiting to be
//     processed, then enters an active processing state, and finally settles
//     into one of three outcomes — it completed successfully, it failed,
//     or it was reversed after the fact. Represent all five stages.

type TransactionStatus = "pending" | "processing" | "success" | "failed" | "reverse";
//
//   TransactionType
//     SwiftPay supports five categories of transactions:
//     sending money to another account, buying mobile airtime, paying
//     utility/service bills, purchasing a mobile data bundle, and
//     withdrawing cash. Use short snake_case string identifiers.

type TransactionType = "transfer" | "airtime" | "bills" | "data" | "withdrawal";
//
//   Currency
//     SwiftPay operates in four currencies. Use the standard 3-letter
//     ISO 4217 codes for: Nigerian Naira, US Dollar, British Pound Sterling,
//     and Euro.

type Currency = "NGN" | "USD" | "GBP" | "EUR";
//
//   Naira
//     Not all numbers are amounts of money. Create a type alias over
//     'number' so that any field specifically holding a Naira value
//     is self-documenting in the codebase.

type Naira = number

// TODO 3b: Define a 'Transaction' interface using your types above:
//   id            — string, readonly
//   reference     — string, readonly
//   amount        — Naira
//   fee           — Naira
//   type          — TransactionType
//   status        — TransactionStatus
//   currency      — Currency
//   narration     — string
//   senderId      — string
//   receiverId    — string
//   createdAt     — Date, readonly
//   completedAt   — Date, optional

interface Transaction {
    readonly id: string;
    readonly reference: string;
    amount: Naira;
    fee: Naira;
    type: TransactionType
    status: TransactionStatus;
    currency: Currency;
    narration: string;
    senderId: string;
    receiverId: string;
    readonly createdAt: Date;
    completedAt?: Date;
}

// TODO 3c: Create a valid Transaction object called 'sampleTx'.
// The compiler must accept it without errors.

const sampleTx: Transaction = {
    id: "iSW-001",
    reference: "ref 123",
    amount: 200,
    fee: 20,
    type: "withdrawal",
    status: "processing",
    currency: "EUR",
    narration: "withdrawing my last card",
    senderId: "Temi",
    receiverId: "Sayo",
    createdAt: new Date(),
};

// ================================================================
// SECTION 4 — Optional, Readonly & Intersection Types
// ================================================================

// TODO 4a: Define a 'CreateTransactionRequest' type.
// It should have: amount (Naira), type (TransactionType),
// currency (Currency), narration (string), receiverId (string),
// and an optional 'pin' (string).
// Use either interface or type alias.

type CreateTransactionRequest = {
    amount: Naira;
    type: TransactionType;
    currency: Currency;
    narration: string;
    receiverId: string;
    pin?: string;
};

// TODO 4b: Define 'AuditInfo' type:
//   auditedBy    — string
//   auditedAt    — Date
//   ipAddress    — string
//   deviceId     — string

type AuditInfo = {
    auditedBy: string;
    auditedAt: Date;
    ipAddress: string;
    deviceId: string;
}

// TODO 4c: Create 'AuditedTransaction' as the intersection of
// Transaction and AuditInfo. Create a variable of this type.

type AuditedTransaction = AuditInfo & Transaction;

let auditedTransaction: AuditedTransaction = {
    amount: 0,
    auditedAt: new Date(),
    auditedBy: "",
    completedAt: new Date(),
    createdAt: new Date(),
    currency: "NGN",
    deviceId: "",
    fee: 0,
    id: "",
    ipAddress: "",
    narration: "",
    receiverId: "",
    reference: "",
    senderId: "",
    status: "processing",
    type: "bills"

}

// ================================================================
// SECTION 5 — Typed Functions
// ================================================================

// // TODO 5a: Add type annotations to all parameters and return types.
//
function formatNaira(amount: number): string {
    return `₦${amount.toLocaleString("en-NG", {minimumFractionDigits: 2})}`;
}

function maskAccountNumber(accountNumber: string):string {
    return `****${accountNumber.slice(-4)}`;
}

// TODO 5b: Type this function — it takes a Transaction and returns
// a human-readable summary string.
// Example: "Transfer of ₦5,000.00 to 0123456789 — SUCCESS"
function getTransactionSummary(tx: Transaction): string {
    const statusLabel = tx.status.toUpperCase();
    return `${tx.type} of ${formatNaira(tx.amount)} — ${statusLabel}`;
}

// TODO 5c: Define a 'PaymentHandler' callback type:
//   Takes: (transaction: Transaction, error: string | null)
//   Returns: void
// Then type the 'onPaymentComplete' parameter below.

// payment callback type
type PaymentHandler = (transaction: Transaction, error: string | null) => void;

function processPayment(
    request: CreateTransactionRequest, // should be CreateTransactionRequest
    onPaymentComplete: PaymentHandler, // should be PaymentHandler
) {
  // Simulated processing
  const mockTransaction = {
    id: "TXN-" + Date.now(),
    reference: "REF-" + Math.random().toString(36).slice(2),
    amount: request.amount,
    fee: request.amount * 0.015,
    type: request.type,
    status: "success",
    currency: request.currency,
    narration: request.narration,
    senderId: "user_self",
    receiverId: request.receiverId,
    createdAt: new Date(),
  } as Transaction; // cast for simulation purposes

    onPaymentComplete(mockTransaction, null);
}

// ================================================================
// SECTION 6 — Type Guards & Narrowing
// ================================================================

// TODO 6a: Write a custom type guard 'isTransaction'
// that returns true if an unknown object is a Transaction.
// It must check for: id (string), amount (number), status (string).
function isTransaction(obj: any): obj is Transaction {
    return typeof obj.id === "string" && obj.amount === "number" && obj.status === "string";

}
// TODO 6b: Write 'isApiError' — type guard for:
//   { code: number; message: string; retryable: boolean }
interface ApiError {
    code: number;
    message: string;
    retryable: boolean;
}

function isApiError(obj: any): obj is ApiError {
    // Your implementation here
    return typeof obj.code === "number" && obj.message === "string" && obj.retryable === "boolean";
}

// TODO 6c: Implement 'handleApiResponse' using your type guards.
// It should log success info OR error info based on the shape.
function handleApiResponse(response: unknown): void {
    // Your implementation here
    if (isTransaction(response)) {
        console.log(response)
    }else if (isApiError(response)){
        console.log(response);
    }
}

// TODO 6d: Implement 'describeTransaction' using a switch on status.
// For each status, return a descriptive message string.
// TypeScript should warn you if you miss a status!
function describeTransaction(status: TransactionStatus): string {
    // Your switch statement here
    switch (status) {
        case "processing":
            return "your transaction is processing";
        case "failed":
            return "your transaction failed";
        case "pending":
            return "your transaction is currently pending";
        case "reverse":
            return "your transaction was reversed";
        case "success":
            return "your transaction was successful";
        default:
            return "unknown transaction occured."
    }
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

const TransactionValidator = {
    validate: (tx: Transaction): boolean => isTransaction(tx),
    isComplete: (tx: Transaction): boolean => {
        return tx.status === "success" || tx.status === "failed" || tx.status === "reverse";
    },
    isPending: (tx:Transaction): boolean => {
        return tx.status === "pending" || tx.status === "processing";
    },
    getTotalWithFee: (tx: Transaction): Naira => {
        return tx.amount + tx.fee
    },
    formatSummary: (tx: Transaction): string => {
        return `${tx.type.toUpperCase()} ₦${formatNaira(tx.amount)} | ${tx.reference}`;
    }
};

// ================================================================
// VERIFICATION — uncomment and run to test your implementations
// ================================================================

const testTx: Transaction = {
  id: "TXN-001",
  reference: "REF-abc123",
  amount: 5000,
  fee: 75,
  type: "transfer",
  status: "success",
  currency: "NGN",
  narration: "School fees",
  senderId: "U001",
  receiverId: "U002",
  createdAt: new Date(),
};

console.log("Format:", formatNaira(testTx.amount));
console.log("Mask:", maskAccountNumber("0123456789"));
console.log("Summary:", getTransactionSummary(testTx));
console.log("Is complete:", TransactionValidator.isComplete(testTx));
console.log("Total + fee:", TransactionValidator.getTotalWithFee(testTx));
console.log("Formatted:", TransactionValidator.formatSummary(testTx));
handleApiResponse(testTx);
handleApiResponse({ code: 400, message: "Insufficient funds", retryable: true });
