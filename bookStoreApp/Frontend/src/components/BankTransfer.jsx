const BankTransfer = () => {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-8 shadow-lg shadow-slate-200/70 transition-colors dark:border-slate-700 dark:bg-slate-800 dark:shadow-black/20">
      <h3 className="mb-6 text-2xl font-bold text-slate-800 dark:text-slate-100">
        Bank Transfer
      </h3>
      <p className="text-slate-600 dark:text-slate-300">
        Transfer the payment to the following bank account:
      </p>
      <div className="mt-4 space-y-2 text-left text-slate-800 dark:text-slate-200">
        <p>
          <strong>Bank Name:</strong> BOB Bank
        </p>
        <p>
          <strong>Account Number:</strong> 123456789
        </p>
        <p>
          <strong>IFSC Code:</strong> XYZB12345
        </p>
      </div>
      <button className="mt-6 rounded-lg bg-pink-500 px-6 py-2 font-bold text-white shadow transition hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-400">
        Confirm Transfer
      </button>
    </div>
  );
};

export default BankTransfer;
