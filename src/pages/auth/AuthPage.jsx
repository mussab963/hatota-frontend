import { useState } from "react";

import AuthHeader from "./components/AuthHeader";
import AuthCard from "./components/AuthCard";
import AccountTypeSelector from "./components/AccountTypeSelector";
import LoginForm from "./components/LoginForm";
import RegisterForm from "./components/RegisterForm";
import SocialLogin from "./components/SocialLogin";

export default function AuthPage({ mode = "login" }) {
    const [accountType, setAccountType] = useState("PARENT");

    const isLogin = mode === "login";

    return (
        <div className="w-full space-y-2">
            <AuthHeader />

            <AuthCard mode={mode}>
                <AccountTypeSelector
                    value={accountType}
                    onChange={setAccountType}
                />

                {isLogin ? (
                    <LoginForm />
                ) : (
                    <RegisterForm accountType={accountType} />
                )}

                <SocialLogin />
            </AuthCard>
        </div>
    );
}
