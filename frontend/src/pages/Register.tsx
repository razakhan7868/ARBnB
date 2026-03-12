import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "react-query";
import * as apiClient from "../api-client";
import { useAppContext } from "../contexts/AppContext";
import { Link, useNavigate } from "react-router-dom";

export type RegisterFormData = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
  confirmPassword: string;
};

const Register = () => {
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const { showToast } = useAppContext();

  const {
    register,
    watch,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>();

  const mutation = useMutation(apiClient.register, {
    onSuccess: async () => {
      showToast({ message: "Registration Success!", type: "SUCCESS" });
      await queryClient.invalidateQueries("validateToken");
      navigate("/");
    },
    onError: (error: Error) => {
      showToast({ message: error.message, type: "ERROR" });
    },
  });

  const onSubmit = handleSubmit((data) => {
    mutation.mutate(data);
  });

  return (
    <div className="flex items-center justify-center min-h-[75vh] py-10">
      <div className="w-full max-w-xl bg-white rounded-2xl shadow-xl border border-gray-100 p-8 sm:p-10">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-gray-900 tracking-tight">Create an Account</h2>
          <p className="text-gray-500 mt-2">Join VisionInn to unlock the best hotel deals.</p>
        </div>

        <form className="flex flex-col gap-5" onSubmit={onSubmit}>
          <div className="flex flex-col md:flex-row gap-5">
            <div className="flex flex-col gap-1.5 flex-1">
              <label className="text-gray-700 text-sm font-bold">First Name</label>
              <input
                className="appearance-none bg-gray-50 border border-gray-200 text-gray-900 font-medium py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all w-full placeholder:text-gray-400"
                placeholder="John"
                {...register("firstName", { required: "This field is required" })}
              />
              {errors.firstName && (
                <span className="text-red-500 text-sm font-medium mt-1 pl-1">{errors.firstName.message}</span>
              )}
            </div>
            
            <div className="flex flex-col gap-1.5 flex-1">
              <label className="text-gray-700 text-sm font-bold">Last Name</label>
              <input
                className="appearance-none bg-gray-50 border border-gray-200 text-gray-900 font-medium py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all w-full placeholder:text-gray-400"
                placeholder="Doe"
                {...register("lastName", { required: "This field is required" })}
              />
              {errors.lastName && (
                <span className="text-red-500 text-sm font-medium mt-1 pl-1">{errors.lastName.message}</span>
              )}
            </div>
          </div>
          
          <div className="flex flex-col gap-1.5 flex-1">
            <label className="text-gray-700 text-sm font-bold">Email</label>
            <input
              type="email"
              className="appearance-none bg-gray-50 border border-gray-200 text-gray-900 font-medium py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all w-full placeholder:text-gray-400"
              placeholder="you@example.com"
              {...register("email", { required: "This field is required" })}
            />
            {errors.email && (
              <span className="text-red-500 text-sm font-medium mt-1 pl-1">{errors.email.message}</span>
            )}
          </div>
          
          <div className="flex flex-col gap-1.5 flex-1">
            <label className="text-gray-700 text-sm font-bold">Password</label>
            <input
              type="password"
              className="appearance-none bg-gray-50 border border-gray-200 text-gray-900 font-medium py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all w-full placeholder:text-gray-400"
              placeholder="••••••••"
              {...register("password", {
                required: "This field is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
            />
            {errors.password && (
              <span className="text-red-500 text-sm font-medium mt-1 pl-1">{errors.password.message}</span>
            )}
          </div>
          
          <div className="flex flex-col gap-1.5 flex-1">
            <label className="text-gray-700 text-sm font-bold">Confirm Password</label>
            <input
              type="password"
              className="appearance-none bg-gray-50 border border-gray-200 text-gray-900 font-medium py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-100 focus:border-blue-400 transition-all w-full placeholder:text-gray-400"
              placeholder="••••••••"
              {...register("confirmPassword", {
                validate: (val) => {
                  if (!val) {
                    return "This field is required";
                  } else if (watch("password") !== val) {
                    return "Your passwords do no match";
                  }
                },
              })}
            />
            {errors.confirmPassword && (
              <span className="text-red-500 text-sm font-medium mt-1 pl-1">{errors.confirmPassword.message}</span>
            )}
          </div>
          
          <button
            type="submit"
            disabled={mutation.isLoading}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3.5 px-4 rounded-xl font-bold transition-all shadow-md shadow-blue-500/20 active:scale-[0.98] mt-4 disabled:opacity-70 disabled:cursor-not-allowed flex justify-center items-center"
          >
            {mutation.isLoading ? "Creating Account..." : "Create Account"}
          </button>

          <div className="mt-4 text-center text-sm text-gray-600">
             Already have an account?{" "}
             <Link className="text-blue-600 font-bold hover:underline transition-all" to="/sign-in">
               Sign in
             </Link>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Register;