const CardDetails = () => {
  return (
    <div className="rounded-lg border border-slate-200 bg-white p-8 shadow-lg shadow-slate-200/70 transition-colors dark:border-slate-700 dark:bg-slate-800 dark:shadow-black/20">
      <h3 className="mb-6 text-2xl font-bold text-slate-800 dark:text-slate-100">
        Enter Card Details
      </h3>
      <form className="space-y-6">
        <div>
          <label
            htmlFor="cardNumber"
            className="block font-medium text-slate-700 dark:text-slate-200"
          >
            Card Number
          </label>
          <input
            type="text"
            id="cardNumber"
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-pink-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
            placeholder="1234 5678 9101 1121"
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="expiryDate"
              className="block font-medium text-slate-700 dark:text-slate-200"
            >
              Expiry Date
            </label>
            <input
              type="text"
              id="expiryDate"
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-pink-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
              placeholder="MM/YY"
            />
          </div>
          <div>
            <label
              htmlFor="cvv"
              className="block font-medium text-slate-700 dark:text-slate-200"
            >
              CVV
            </label>
            <input
              type="text"
              id="cvv"
              className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-pink-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
              placeholder="123"
            />
          </div>
        </div>
        <div>
          <label
            htmlFor="cardHolder"
            className="block font-medium text-slate-700 dark:text-slate-200"
          >
            Card Holder Name
          </label>
          <input
            type="text"
            id="cardHolder"
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-4 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-pink-500 dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
            placeholder="John Doe"
          />
        </div>
        <button
          type="submit"
          className="w-full rounded-lg bg-pink-500 px-6 py-2 font-bold text-white shadow transition hover:bg-pink-600 focus:outline-none focus:ring-2 focus:ring-pink-400"
        >
          Submit Payment
        </button>
      </form>
    </div>
  );
};

export default CardDetails;
