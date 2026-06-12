import { useContext, useState } from "react";
import { ShipWheelIcon } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import StreamContext from "../context/StreamContext";
import image from "../assets/login.png";
import logo from "../assets/streamify.png";

const SignUpPage = () => {
  const { signUp, showSuccess, showError } = useContext(StreamContext);
  const navigate = useNavigate();

  const [error, setError] = useState();
  const [signupData, setSignupData] = useState({
    name: "",
    email: "",
    password: "",
  });

  const handleSignup = async (e) => {
    e.preventDefault();
    const data = await signUp(signupData);

    if (data.success) {
      showSuccess(data.message)
      navigate("/login");
    }
    else {
      showError(data.message)
      setError(data.message);
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-linear-to-br from-base-300 via-base-200 to-base-300 p-4">
      <div className="relative w-full max-w-5xl">
        <div className="absolute -inset-1 bg-linear-to-r from-primary via-secondary to-accent rounded-2xl blur opacity-40 animate-pulse"></div>
        <div className="relative flex flex-col lg:flex-row bg-base-100/80 backdrop-blur-xl border border-base-300 rounded-2xl shadow-2xl overflow-hidden">
          <div className="w-full lg:w-1/2 p-10">
            <div className="flex items-center gap-2 mb-6">
              <img src={logo} alt="NexChat" className="w-14 h-14 rounded-full border-none shadow-lg ring-primary/30 object-contain" />
              <h1 className="text-2xl font-bold bg-linear-to-r from-primary to-secondary bg-clip-text text-transparent">
                NexChat
              </h1>
            </div>
            {error && (
              <div className="alert alert-error mb-4 text-sm">
                {error}
              </div>
            )}

            <h2 className="text-2xl font-bold mb-1">Create Account</h2>
            <p className="text-sm opacity-70 mb-6">
              Start your journey with NexChat
            </p>

            <form onSubmit={handleSignup} className="space-y-5">
              <div className="relative">
                <input type="text" id="name" placeholder=" " value={signupData.name} onChange={(e) => setSignupData({ ...signupData, name: e.target.value })} className="peer w-full h-14 rounded-xl border border-base-300 bg-base-100 p-4 text-sm focus:border-primary focus:outline-none" required />
                <label htmlFor="name" className="absolute left-3 bg-base-100 px-1 text-gray-400 transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:-top-2 peer-focus:text-xs peer-focus:text-primary peer-valid:-top-2 peer-valid:text-xs">
                  Full Name
                </label>
              </div>
              <div className="relative">
                <input type="email" id="email" placeholder=" " value={signupData.email} onChange={(e) => setSignupData({ ...signupData, email: e.target.value })} className="peer w-full h-14 rounded-xl border border-base-300 bg-base-100 p-4 text-sm focus:border-primary focus:outline-none" required />
                <label htmlFor="email" className="absolute left-3 bg-base-100 px-1 text-gray-400 transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:-top-2 peer-focus:text-xs peer-focus:text-primary peer-valid:-top-2 peer-valid:text-xs">
                  Email Address
                </label>
              </div>

              <div className="relative">
                <input type="password" id="password" placeholder=" " value={signupData.password} onChange={(e) => setSignupData({ ...signupData, password: e.target.value })} className="peer w-full h-14 rounded-xl border border-base-300 bg-base-100 p-4 text-sm focus:border-primary focus:outline-none" required />
                <label htmlFor="password" className="absolute left-3 bg-base-100 px-1 text-gray-400 transition-all duration-200 peer-placeholder-shown:top-4 peer-placeholder-shown:text-sm peer-focus:-top-2 peer-focus:text-xs peer-focus:text-primary peer-valid:-top-2 peer-valid:text-xs">
                  Password
                </label>
              </div>

              <label className="flex items-start gap-2 text-xs opacity-70">
                <input type="checkbox" className="checkbox checkbox-sm mt-1" required />
                I agree to the Terms of Service and Privacy Policy
              </label>

              <button type="submit" className="btn w-full text-white bg-linear-to-r from-primary via-secondary to-accent active:scale-95 transition-all shadow-lg">
                Create Account
              </button>

              <p className="text-center text-sm opacity-70">
                Already have an account?{" "}
                <NavLink className="text-primary font-medium" to="/login">
                  Login
                </NavLink>
              </p>
            </form>
          </div>

          <div className="hidden lg:flex w-1/2 items-center justify-center bg-linear-to-br from-primary/10 to-secondary/10 p-10">
            <div className="text-center space-y-5">
              <img src={image} className="w-72 mx-auto" />
              <h3 className="text-xl font-semibold">
                Connect. Learn. Grow.
              </h3>
              <p className="text-sm opacity-70">
                Join thousands of learners and practice languages with real people worldwide.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SignUpPage;