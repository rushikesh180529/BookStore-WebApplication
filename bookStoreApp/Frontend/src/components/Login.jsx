import { Link, useLocation, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import axios from "axios";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthProvider";

function Login() {
  const [, setAuthUser] = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const from = location.state?.from?.pathname || "/";
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    const userInfo = {
      email: data.email,
      password: data.password,
    };

    await axios
      .post("http://localhost:4001/user/login", userInfo)
      .then((res) => {
        if (res.data) {
          toast.success("Loggedin Successfully");
          setAuthUser(res.data.user);
          localStorage.setItem("Users", JSON.stringify(res.data.user));
          document.getElementById("my_modal_3").close();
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
    <div>
      <dialog id="my_modal_3" className="modal">
        <div className="modal-box rounded-2xl border border-slate-200 bg-white shadow-xl transition-colors dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100">
          <form onSubmit={handleSubmit(onSubmit)} method="dialog">
            <Link
              to="/"
              className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2 dark:border-slate-600 dark:bg-slate-700 dark:text-slate-100"
              onClick={() => document.getElementById("my_modal_3").close()}
            >
              x
            </Link>

            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">
              Login
            </h3>

            <div className="mt-4 space-y-2">
              <span className="text-slate-700 dark:text-slate-200">Email</span>
              <br />
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full max-w-md rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none transition dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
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
                type="password"
                placeholder="Enter your password"
                className="w-full max-w-md rounded-md border border-slate-300 bg-white px-3 py-2 text-slate-900 outline-none transition dark:border-slate-600 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
                {...register("password", { required: true })}
              />
              <br />
              {errors.password && (
                <span className="text-sm text-red-500">
                  This field is required
                </span>
              )}
            </div>

            <div className="mt-6 flex justify-around gap-4">
              <button className="rounded-md bg-pink-500 px-3 py-1 text-white duration-200 hover:bg-pink-700">
                Login
              </button>
              <p className="text-slate-600 dark:text-slate-300">
                Not registered?{" "}
                <Link
                  to="/signup"
                  className="cursor-pointer underline text-blue-600 dark:text-pink-400"
                >
                  Signup
                </Link>
              </p>
            </div>
          </form>
        </div>
      </dialog>
    </div>
  );
}

export default Login;
