import { useState } from "react";
import { MessageCircle, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {CiCircleQuestion, CiTimer} from "react-icons/ci";
import {PiRobot} from "react-icons/pi";
import {IoMdBook} from "react-icons/io";
import {LiaCertificateSolid} from "react-icons/lia";
import {useTranslation} from "react-i18next";

export default function ChatWidget() {
    const [open, setOpen] = useState(false);
    const { t } = useTranslation();
    return (
        <>

            <div className="fixed bottom-8 left-8 z-50">
                <Button
                    size="lg"
                    onClick={() => setOpen(!open)}
                    className="rounded-full w-14 h-14 shadow-lg px-0  text-white"
                >
                    {open ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
                </Button>
            </div>


            {open && (
                <div className="fixed bottom-28 left-8 w-1/4 bg-white rounded-2xl shadow-2xl z-50 border border-gray-200 overflow-hidden animate-in fade-in slide-in-from-bottom-5 ">

                    {/* Header */}
                    <div className="bg-thirdly-op-100 text-white px-4 py-3 flex items-center justify-between">
                        <div className="flex items-center gap-3">

                            <div className="relative bg-white/20 p-2 rounded-lg">
                                <span className="text-xl">💬</span>

                                <div className="absolute top-0 right-0 w-3 h-3 bg-green-400 rounded-full border-2 border-[#4F46E5]"></div>
                            </div>

                            <div>
                                <h2 className="font-bold text-sm">{t("ai_name")}</h2>
                                <p className="text-xs text-white/80">{t("ai_role")}</p>
                            </div>
                        </div>


                        <button className="text-white hover:text-white/80 transition">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                        </button>
                    </div>

                    <div className="p-4 space-y-4 ">


                        <div className="flex flex-row justify-start items-start gap-2">
                            <div className="colorful-bg flex justify-center items-center rounded-full px-3 py-3">
                                <PiRobot className="text-purple text-2xl" />

                            </div>
                            <div className="flex flex-col">
                                <div className="bg-gray-300 p-3 rounded-xl rounded-tr-none text-sm self-end float-right clear-both">
                                    <p className="leading-relaxed text-black">{t("welcome_message")}
                                    </p>
                                </div>
                                <div className="text-xs text-gray-400 mt-1 flex justify-end">
                                    <span>02:15</span>
                                </div>
                            </div>
                        </div>


                        <div className="pt-2 clear-both">
                            <h3 className="text-sm font-semibold text-gray-600 flex items-center justify-start gap-1">
                                <span className="text-gray-700 text-lg"><CiCircleQuestion /></span>
                                <span>{t("quick_questions")}</span>
                            </h3>
                        </div>


                        <div className="space-y-2">
                            <div className="w-full border border-gray-200 rounded-lg px-3 py-3 text-sm  text-gray-800 bg-white shadow-sm hover:bg-indigo-50/50 transition duration-150">
                                {t("q_beginner_courses")}
                            </div>
                            <div className="w-full border border-gray-200 rounded-lg px-3 py-3 text-sm  text-gray-800 bg-white shadow-sm hover:bg-indigo-50/50 transition duration-150">
                                {t("q_duration")}
                            </div>
                            <div className="w-full border border-gray-200 rounded-lg px-3 py-3 text-sm  text-gray-800 bg-white shadow-sm hover:bg-indigo-50/50 transition duration-150">
                                {t("q_certificates")}
                            </div>
                        </div>

                    </div>


                    <div className="p-4 pt-0 border-t ">

                        <div className="flex items-center gap-2 py-2">
                            <input
                                type="text"
                                placeholder={t("input_placeholder")}
                                className="w-full border border-gray-300 rounded-lg px-4 py-2 text-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-[#4F46E5] focus:border-[#4F46E5]"
                            />

                            <button className="text-white p-2.5 rounded-lg shadow-md transition duration-150 R-P">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <g clip-path="url(#clip0_173_2846)">
                                        <path d="M9.69119 14.4538C9.71652 14.5169 9.76055 14.5708 9.81737 14.6082C9.87419 14.6455 9.94109 14.6646 10.0091 14.6629C10.0771 14.6611 10.1429 14.6386 10.1977 14.5984C10.2526 14.5582 10.2938 14.5021 10.3159 14.4378L14.6492 1.77112C14.6705 1.71205 14.6746 1.64813 14.6609 1.58683C14.6473 1.52553 14.6164 1.46939 14.572 1.42498C14.5276 1.38056 14.4715 1.34972 14.4102 1.33605C14.3489 1.32238 14.2849 1.32645 14.2259 1.34779L1.55919 5.68112C1.49485 5.70319 1.4388 5.7444 1.39857 5.79924C1.35833 5.85407 1.33584 5.9199 1.33409 5.9879C1.33235 6.05589 1.35145 6.12278 1.38883 6.17961C1.4262 6.23643 1.48007 6.28046 1.54319 6.30579L6.82986 8.42579C6.99698 8.4927 7.14882 8.59276 7.27623 8.71994C7.40364 8.84712 7.50398 8.99879 7.57119 9.16579L9.69119 14.4538Z" stroke="white" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
                                        <path d="M14.5697 1.42969L7.27637 8.72235" stroke="white" stroke-width="1.33333" stroke-linecap="round" stroke-linejoin="round"/>
                                    </g>
                                    <defs>
                                        <clipPath id="clip0_173_2846">
                                            <rect width="16" height="16" fill="white"/>
                                        </clipPath>
                                    </defs>
                                </svg>
                            </button>
                        </div>


                        <div className="mt-4 flex items-center justify-between gap-2 overflow-x-auto pb-1 w-full f">
                            <div className="flex items-center gap-1 border border-indigo-400 bg-indigo-50 text-indigo-700 text-xs px-3 py-1.5 rounded-full hover:bg-indigo-100 transition whitespace-nowrap">
                                <span className="text-base"><IoMdBook /></span>
                                {t("chip_beginner")}
                            </div>
                            <div className="flex items-center gap-1 border border-green-400 text-green-700 text-xs px-3 py-1.5 rounded-full hover:bg-green-50 transition whitespace-nowrap text-cyan-500 border-cyan-500">
                                <span className="text-base"><LiaCertificateSolid /></span>
                                {t("chip_certificates")}
                            </div>
                            <div className="flex items-center gap-1 border border-orange-400 text-orange-700 text-xs px-3 py-1.5 rounded-full hover:bg-orange-50 transition whitespace-nowrap text-destructive border-destructive">
                                <span className="text-base"><CiTimer /></span>
                                {t("chip_duration")}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
}
