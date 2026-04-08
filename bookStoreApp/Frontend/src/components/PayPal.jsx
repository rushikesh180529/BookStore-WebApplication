const PayPal = () => {
  return (
    <div className="mt-12 rounded-lg border border-slate-200 bg-white p-6 text-center shadow-lg shadow-slate-200/70 transition-colors dark:border-slate-700 dark:bg-slate-800 dark:shadow-black/20">
      <h3 className="mb-6 text-2xl font-bold text-slate-800 dark:text-slate-100">
        Pay with PayPal
      </h3>
      <p className="text-slate-600 dark:text-slate-300">
        You will be redirected to PayPal to complete your purchase securely.
      </p>
      <button className="mt-6 rounded-lg bg-pink-500 px-6 py-2 font-bold text-white shadow transition hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-400">
        Proceed to PayPal
      </button>
    </div>
  );
};

export default PayPal;
