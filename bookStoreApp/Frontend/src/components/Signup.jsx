import { useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Login from "./Login";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthProvider";

function Signup() {
  const location = useLocation();
  const navigate = useNavigate();
  const [authUser, setAuthUser] = useAuth();
  const from = location.state?.from?.pathname || "/";
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  useEffect(() => {
    if (authUser) {
      navigate(from, { replace: true });
    }
  }, [authUser, from, navigate]);

  const onSubmit = async (data) => {
    const userInfo = {
      fullname: data.fullname,
      email: data.email,
      password: data.password,
    };

    await axios
      .post("http://localhost:4001/user/signup", userInfo)
      .then((res) => {
        if (res.data) {
          setAuthUser(res.data.user);
          localStorage.setItem("Users", JSON.stringify(res.data.user));
          toast.success("Signup Successfully");
          navigate(from, { replace: true });
        }
      })
      .catch((err) => {
        if (err.response) {
          toast.error("Error: " + err.response.data.message);
        }
      });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10 transition-colors dark:bg-slate-950">
      <div className="w-full max-w-xl">
        <div className="modal-box w-full rounded-2xl border border-slate-200 bg-white shadow-xl transition-colors dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
          <form onSubmit={handleSubmit(onSubmit)} method="dialog">
            <Link
              to="/"
              className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
            >
              x
            </Link>

            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Signup
            </h3>

            <div className="mt-4 space-y-2">
              <span className="text-slate-700 dark:text-slate-200">Name</span>
              <br />
              <input
                type="text"
                placeholder="Enter your fullname"
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none transition dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
                {...register("fullname", { required: true })}
              />
              <br />
              {errors.fullname && (
                <span className="text-sm text-red-500">
                  This field is required
                </span>
              )}
            </div>

            <div className="mt-4 space-y-2">
              <span className="text-slate-700 dark:text-slate-200">Email</span>
              <br />
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none transition dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
                {...register("email", { required: true })}
              />
              <br />
              {errors.email && (
                <span className="text-sm text-red-500">
                  This field is required
                </span>
              )}
            </div>

            <div className="mt-4 space-y-2">
              <span className="text-slate-700 dark:text-slate-200">
                Password
              </span>
              <br />
              <input
                type="text"
                placeholder="Enter your password"
                className="w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none transition dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
                {...register("password", { required: true })}
              />
              <br />
              {errors.password && (
                <span className="text-sm text-red-500">
                  This field is required
                </span>
              )}
            </div>

            <div className="mt-4 flex justify-around gap-4">
              <button className="rounded-md bg-pink-500 px-3 py-1 text-white duration-200 hover:bg-pink-700">
                Signup
              </button>
              <p className="text-xl text-slate-600 dark:text-slate-300">
                Have account?{" "}
                <button
                  type="button"
                  className="cursor-pointer underline text-blue-600 dark:text-pink-400"
                  onClick={() =>
                    document.getElementById("my_modal_3").showModal()
                  }
                >
                  Login
                </button>{" "}
                <Login />
              </p>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default Signup;
