import LoginForm from "@/components/auth/login-form";

export default function LoginPage() {
    return (
        <div className="min-h-screen bg-[#040816] flex items-center justify-center p-6">

            <div className="w-full max-w-md rounded-[32px] border border-white/10 bg-[#0b1320]/80 backdrop-blur-2xl p-8">

                <h1 className="text-3xl font-semibold text-white mb-2">
                    Welcome Back
                </h1>

                <p className="text-white/40 mb-8">
                    Login to AI Lead Command Center
                </p>

                <LoginForm />

            </div>

        </div>
    );
}