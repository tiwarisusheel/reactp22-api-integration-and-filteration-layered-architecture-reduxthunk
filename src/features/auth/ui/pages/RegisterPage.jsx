import { useAuth } from "../../hooks/useAuthHook";



function Register() {

  const {navigate, register, handleSubmit, errors, registerForm} = useAuth();
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4 py-8">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 shadow-lg">

        <h1 className="mb-2 text-center text-3xl font-bold text-gray-800">
          Create Account
        </h1>

        <p className="mb-8 text-center text-gray-500">
          Enter your details to get started.
        </p>

        <form onSubmit={handleSubmit(registerForm)}>
          <div className="mb-5">
            <label className="mb-2 block font-medium text-gray-700">
              Full Name
            </label>
            <input
              {...register("name", {
                required:"Name is required",
              })}
              type="text"
              placeholder="Enter your full name"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500"
            />
            {errors.name && <p className="bg-red-700">{errors.name.message}</p>}
          </div>

          <div className="mb-5">
            <label className="mb-2 block font-medium text-gray-700">
              Email Address
            </label>
            <input
              {...register("email", {
                required:"Email is required",
              })}
              type="email"
              placeholder="Enter your email"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500"
            />
            {errors.email && <p className="bg-red-700">{errors.email.message}</p> }
          </div>

          <div className="mb-5">
            <label className="mb-2 block font-medium text-gray-700">
              Password
            </label>
            <input
              {...register("password", {
                required:"Password is required",
                minLength:{
                  value:8,
                  message:"Minimum 8 characters are required"
                }
              })}
              type="password"
              placeholder="Create a password"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500"
            />
            {errors.password && <p className="bg-red-700" >{errors.password.message}</p>}
          </div>

          {/* <div className="mb-6">
            <label className="mb-2 block font-medium text-gray-700">
              Confirm Password
            </label>
            <input
              type="password"
              placeholder="Confirm your password"
              className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-indigo-500"
            />
          </div> */}

          <button
            type="submit"
            className="w-full rounded-lg bg-indigo-600 py-3 font-semibold text-white transition hover:bg-indigo-700"
          >
            Create Account
          </button>
        </form>

        <p className="mt-6 text-center text-sm text-gray-600">
          Already have an account?{" "}
          <button
            onClick={()=> navigate("/")}
            className="font-semibold text-indigo-600 hover:text-indigo-700"
          >
            Login
          </button>
        </p>

      </div>
    </div>
  );
}

export default Register;
