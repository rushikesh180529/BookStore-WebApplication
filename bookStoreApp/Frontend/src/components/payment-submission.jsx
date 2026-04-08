import { useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CardDetails from "./card-detail";
import BankTransfer from "./BankTransfer";
import PayPal from "./PayPal";

function PaymentSubmission() {
  const [activeComponent, setActiveComponent] = useState("card");

  const renderComponent = () => {
    switch (activeComponent) {
      case "card":
        return <CardDetails />;
      case "paypal":
        return <PayPal />;
      case "bank":
        return <BankTransfer />;
      default:
        return null;
    }
  };

  const paymentOptions = [
    {
      id: "card",
      label: "Credit/Debit Card",
      icon: "fas fa-credit-card",
    },
    {
      id: "paypal",
      label: "PayPal",
      icon: "fab fa-paypal",
    },
    {
      id: "bank",
      label: "Bank Transfer",
      icon: "fas fa-university",
    },
  ];

  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-gradient-to-r from-indigo-50 via-white to-gray-50 px-6 py-20 transition-colors dark:from-slate-950 dark:via-slate-900 dark:to-slate-800">
        <div className="mx-auto max-w-6xl">
          <div className="text-center">
            <h1 className="text-5xl font-extrabold text-slate-800 dark:text-slate-100">
              Complete Your <span className="text-pink-500">Payment</span>
            </h1>
            <p className="mt-4 text-lg text-slate-600 dark:text-slate-300">
              Secure and easy payment options to ensure a smooth checkout
              experience.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-2">
            <div>
              <h2 className="mb-4 text-3xl font-bold text-slate-800 dark:text-slate-100">
                Choose Payment Method
              </h2>
              <div className="space-y-4">
                {paymentOptions.map((option) => {
                  const isActive = activeComponent === option.id;

                  return (
                    <button
                      key={option.id}
                      type="button"
                      className={`flex w-full items-center rounded-lg border p-4 text-left shadow-lg transition ${
                        isActive
                          ? "border-pink-500 bg-pink-50 shadow-pink-100 dark:bg-pink-950/30 dark:shadow-none"
                          : "border-slate-200 bg-white shadow-slate-200/70 hover:border-pink-400 dark:border-slate-700 dark:bg-slate-800 dark:shadow-black/20"
                      }`}
                      onClick={() => setActiveComponent(option.id)}
                    >
                      <i className={`${option.icon} mr-4 text-2xl text-indigo-500`}></i>
                      <span className="font-medium text-slate-700 dark:text-slate-200">
                        {option.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div>{renderComponent()}</div>
          </div>

          <div className="mt-16 text-center">
            <p className="text-slate-500 dark:text-slate-400">
              Thank you for shopping with <strong>Book Store</strong>. Your
              payment is secure and protected.
            </p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

export default PaymentSubmission;
