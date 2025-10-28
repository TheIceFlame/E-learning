import {useState} from "react";
import {Link} from "react-router-dom";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import authBg from "@/assets/images/auth-bg.png";
import {useTranslation} from "react-i18next";

const SignUp = () => {
    const {t, i18n: {changeLanguage, language}} = useTranslation();
    const [currentLanguage, setCurrentLanguage] = useState(language)
    const handleChangeLanguage = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const newLanguage = e.target.value;
        setCurrentLanguage(newLanguage);
        changeLanguage(newLanguage);
        localStorage.setItem("language", newLanguage); // ✅ Save language
    };
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        console.log("Sign up:", {fullName, email, username, password});
    };

    return (
        <div className="min-h-screen flex" dir={currentLanguage === "ar" ? "rtl" : "ltr"}>
            <div className="flex-1 flex items-center justify-center p-8 bg-gray-50 relative">
                <div className={currentLanguage === "ar" ? 'right-4 top-4 absolute' : 'left-4 top-4 absolute'}>
                    <select
                        value={currentLanguage}
                        onChange={handleChangeLanguage}
                        className="bg-white px-4 py-2 border-primary border-2 text-primary rounded-xl"
                    >
                        <option value="ar">Ar</option>
                        <option value="en">En</option>
                    </select>
                </div>
                <div className="w-full max-w-2xl bg-white rounded-2xl shadow-lg overflow-hidden">
                    <div className="bg-teal-700 text-white flex flex-col px-8 py-12 rounded-t-2xl">
                        <h2 className="text-3xl font-bold mb-1">{t("signup.title")}</h2>
                        <p className="text-sm">{t("signup.subtitle")}</p>
                    </div>

                    {/* Content */}
                    <div className="p-8">
                        <div className="flex mb-6 border-b bg-gray-100 rounded-xl p-2">
                            <Link to="/signin" className="flex-1 w-full">
                                <button
                                    className="w-full py-2 text-center text-gray-500  ">
                                    {t("signup.signin")}
                                </button>
                            </Link>
                            <Link to="/signup" className="flex-1 w-full">
                                <button
                                    className="w-full py-2 text-center font-semibold bg-white rounded-xl special-br">
                                    {t("signup.createAccount")}
                                </button>
                            </Link>
                        </div>

                        {/* Form */}
                        <form onSubmit={handleSubmit} className="space-y-5">
                            <div>
                                <label className="block text-sm font-medium mb-2  text-gray-700">
                                    {t("signup.fullName")}
                                </label>
                                <Input
                                    type="text"
                                    placeholder={t("signup.fullNamePlaceholder")}
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    className=" border-gray-300"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2  text-gray-700">
                                    {t("signup.email")}
                                </label>
                                <Input
                                    type="email"
                                    placeholder={t("signup.emailPlaceholder")}
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className=" border-gray-300"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2  text-gray-700">
                                    {t("signup.username")}
                                </label>
                                <Input
                                    type="text"
                                    placeholder={t("signup.usernamePlaceholder")}
                                    value={username}
                                    onChange={(e) => setUsername(e.target.value)}
                                    className=" border-gray-300"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium mb-2  text-gray-700">
                                    {t("signup.password")}
                                </label>
                                <Input
                                    type="password"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className=" border-gray-300"
                                    required
                                />
                                <p className="text-xs text-gray-500  mt-1">
                                    {t("signup.passwordHint")}
                                </p>
                            </div>

                            <Button
                                type="submit"
                                className="w-full bg-teal-700 hover:bg-[#238276] text-white"
                                size="lg"
                            >
                                {t("signup.submit")}
                            </Button>

                            <p className="text-center text-sm text-gray-600">
                                {t("signup.alreadyHaveAccount")}{" "}
                                <Link
                                    to="/signin"
                                    className="text-teal-700 hover:underline font-medium"
                                >
                                    {t("signup.loginHere")}
                                </Link>
                            </p>
                        </form>
                    </div>
                </div>
            </div>

            {/* Left Side - Image */}
            <div
                className="hidden lg:flex flex-1 bg-cover bg-center relative"
                style={{backgroundImage: `url(${authBg})`}}
            >
                <div
                    className="absolute inset-0 bg-gradient-to-b from-black/50 to-black/70 flex items-end justify-center p-12">
                    <div className="text-center text-white max-w-2xl">
                        <h2 className="text-4xl font-bold mb-4 leading-tight">
                            {t("signup.welcomeTitle")}
                            <br/>
                            {t("signup.welcomeSubtitle")}
                        </h2>
                        <p className="text-lg opacity-90">{t("signup.welcomeText")}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SignUp;
