import { useState } from "react";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { registerThunk } from "../../features/auth/authThunks";
import useAuth from "../../hooks/useAuth";
import { ROLES } from "../../constants";

const RegisterPage = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { loading, error } = useAuth();

  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    password: "",
    role: ROLES.FREELANCER,
  });

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await dispatch(registerThunk(form));
    if (registerThunk.fulfilled.match(result)) navigate("/dashboard");
  };

  return (
    <div className="min-h-screen flex">

      {/* Left dark panel */}
      <div className="hidden lg:flex lg:w-[45%] bg-[#0a0a0a] flex-col justify-between p-12">
        <div>
          <span className="text-xl font-semibold tracking-tight text-white">
            Work<span className="text-blue-500">Lane</span>
          </span>

          <div className="mt-16">
            <h2 className="text-2xl font-medium text-white leading-snug">
              Deliver work.<br />Get paid faster.
            </h2>
            <p className="mt-4 text-sm text-neutral-500 leading-relaxed">
              A structured workspace for freelancers to manage projects,
              share deliverables, and get client approvals — without the
              back-and-forth.
            </p>
          </div>

          <ul className="mt-10 space-y-3">
            {[
              "Scoped client delivery links",
              "Approval and revision tracking",
              "File version history",
              "Activity audit trail",
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-neutral-400">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        </div>

        <p className="text-xs text-neutral-600">
          © 2026 WorkLane. Built for freelancers.
        </p>
      </div>

      {/* Right form panel */}
      <div className="flex-1 flex items-center justify-center bg-neutral-50 px-6 py-12">
        <div className="w-full max-w-sm">

          <div className="lg:hidden mb-8 text-center">
            <span className="text-xl font-semibold tracking-tight text-neutral-900">
              Work<span className="text-blue-600">Lane</span>
            </span>
          </div>

          <h1 className="text-lg font-medium text-neutral-900">
            Create your account
          </h1>
          <p className="mt-1 text-sm text-neutral-500 mb-7">
            Get started with WorkLane for free
          </p>

          {error && (
            <div className="mb-5 text-sm text-red-600 bg-red-50 border border-red-200 rounded-md px-4 py-3">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-neutral-600 mb-1.5">
                  First name
                </label>
                <input
                  type="text"
                  name="firstName"
                  value={form.firstName}
                  onChange={handleChange}
                  required
                  placeholder="John"
                  className="w-full px-3 py-2.5 text-sm border border-neutral-300 rounded-md bg-white text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-neutral-600 mb-1.5">
                  Last name
                </label>
                <input
                  type="text"
                  name="lastName"
                  value={form.lastName}
                  onChange={handleChange}
                  required
                  placeholder="Doe"
                  className="w-full px-3 py-2.5 text-sm border border-neutral-300 rounded-md bg-white text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-600 mb-1.5">
                Email
              </label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                placeholder="you@example.com"
                className="w-full px-3 py-2.5 text-sm border border-neutral-300 rounded-md bg-white text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>

            <div>
              <label className="block text-xs font-medium text-neutral-600 mb-1.5">
                Password
              </label>
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                placeholder="••••••••"
                className="w-full px-3 py-2.5 text-sm border border-neutral-300 rounded-md bg-white text-neutral-900 placeholder-neutral-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
              />
            </div>

            {/* Role selector */}
            <div>
              <label className="block text-xs font-medium text-neutral-600 mb-2">
                I am a...
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[ROLES.FREELANCER, ROLES.CLIENT].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => setForm((prev) => ({ ...prev, role: r }))}
                    className={`py-2.5 text-sm font-medium rounded-md border transition capitalize ${
                      form.role === r
                        ? "border-blue-600 bg-blue-50 text-blue-600"
                        : "border-neutral-300 text-neutral-600 hover:border-neutral-400 bg-white"
                    }`}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-2.5 px-4 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-md transition disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? "Creating account..." : "Create account"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-neutral-500">
            Already have an account?{" "}
            <Link to="/login" className="text-blue-600 font-medium hover:underline">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;