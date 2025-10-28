import {useState} from "react";
import {Link, useNavigate} from "react-router-dom";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import authBg from "@/assets/images/auth-bg.png";
import {useTranslation} from "react-i18next";
import {useToast} from "@/components/ui/use-toast";

const SignIn = () => {
    const {t, i18n: {changeLanguage, language}} = useTranslation();
    const [currentLanguage, setCurrentLanguage] = useState(language);
    const navigate = useNavigate();
    const {toast} = useToast();

    const handleChangeLanguage = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newLanguage = e.target.value;
        setCurrentLanguage(newLanguage);
        changeLanguage(newLanguage);
        localStorage.setItem("language", newLanguage);
    };

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();


        if (email === "user@gmail.com" && password === "aze") {
            localStorage.setItem("user", JSON.stringify({
                role: "user",
                email: email,
            }));
            navigate("/");
        } else if (email === "instructor@gmail.com" && password === "aze") {
            localStorage.setItem("user", JSON.stringify({
                role: "instructor",
                email: email,
            }));
            navigate("/");
        } else if (email === "admin@gmail.com" && password === "aze") {
            localStorage.setItem("user", JSON.stringify({
                role: "admin",
                email: email,
            }));
            navigate("/admin");
        } else {
            toast({
                variant: "destructive",
                title: t("signin.errorTitle") || "Login failed",
                description: t("signin.errorMessage") || "Invalid email or password. Please try again.",
            });
        }
    };

    return (
        <div className="min-h-screen flex" dir={currentLanguage === "ar" ? "rtl" : "ltr"}>

            <div className="flex-1 flex items-center justify-center bg-gray-50">
                <div className="flex min-h-screen w-full items-center justify-center bg-gray-50 p-4 relative">
                    <div className={currentLanguage === "ar" ? 'right-4 top-4 absolute' : 'left-4 top-4 absolute'}>
                        <select
                            value={currentLanguage}
                            onChange={handleChangeLanguage}
                            className="bg-white text-center py-2 border-primary border-2 text-primary rounded-xl w-14"
                        >
                            <option value="ar">Ar</option>
                            <option value="en">En</option>
                        </select>
                    </div>
                    <div className="w-full max-w-2xl rounded-2xl bg-white shadow-lg overflow-hidden">
                        <div className="bg-teal-700 text-white flex flex-col px-8 py-12 rounded-t-2xl">
                            <h2 className="text-3xl font-bold mb-1">{t("signup.welcomeback")}</h2>
                            <p className="text-sm">{t("signup.welcomebackdescription")}</p>
                        </div>

                        <div className="p-6">
                            <div className="flex mb-6 border-b bg-gray-100 rounded-xl p-2">
                                <Link to="/signin" className="flex-1 w-full">
                                    <button
                                        className="w-full py-2 text-center font-semibold bg-white rounded-xl special-br">
                                        {t("signup.signin")}
                                    </button>
                                </Link>
                                <Link to="/signup" className="flex-1 w-full">
                                    <button className="w-full py-2 text-center text-gray-500 hover:text-teal-700">
                                        {t("signup.createAccount")}
                                    </button>
                                </Link>
                            </div>

                            <form className="space-y-4" onSubmit={handleSubmit}>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        {t("signin.email")}
                                    </label>
                                    <Input
                                        type="email"
                                        placeholder={t("signin.emailPlaceholder")}
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">
                                        {t("signin.password")}
                                    </label>
                                    <Input
                                        type="password"
                                        placeholder="********"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                    />
                                    <div className="flex justify-between items-center mt-1">
                                        <p className="text-xs text-gray-500 text-right">
                                            {t("signup.passwordHint")}
                                        </p>
                                        <a
                                            href="#"
                                            className="text-sm text-teal-600 hover:underline block "
                                        >
                                            {t("signin.forgotPassword")}
                                        </a>
                                    </div>
                                </div>

                                <Button
                                    type="submit"
                                    className="w-full bg-teal-700 hover:bg-teal-800 text-white rounded-lg"
                                >
                                    {t("signin.signin")}
                                </Button>

                                <p className="text-center text-sm mt-4">
                                    {t("signin.noAccount")}{" "}
                                    <a href="#" className="text-teal-700 font-semibold hover:underline">
                                        {t("signin.signupHere")}
                                    </a>
                                </p>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

            <div
                className="hidden lg:flex flex-1 bg-cover bg-center relative"
                style={{backgroundImage: `url(${authBg})`}}
            >
                <div
                    className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/70 flex items-end justify-center p-12">
                    <div className="text-center text-white max-w-2xl">
                        <h2 className="text-4xl font-bold mb-4 leading-tight">
                            {t("signin.welcomeTitle")}
                            <br/>
                            {t("signin.welcomeSubtitle")}
                        </h2>
                        <p className="text-lg opacity-90">{t("signin.welcomeText")}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignIn;
