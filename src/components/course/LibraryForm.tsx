import * as React from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useTranslation } from "react-i18next";
import {Plus} from "lucide-react";
import {Link} from "react-router-dom";

const LibraryForm = () => {
    const { t, i18n } = useTranslation();
    const currentLanguage = i18n.language;

    const [resources, setResources] = React.useState<{ title: string; link: string }[]>([]);
    const [newResource, setNewResource] = React.useState({ title: "", link: "" });

    const handleAddResource = () => {
        if (!newResource.title.trim()) return;
        setResources([...resources, newResource]);
        setNewResource({ title: "", link: "" });
    };

    return (
        <div
            className="w-full max-w-3xl mx-auto p-6 rounded-2xl space-y-6"
            dir={currentLanguage === "ar" ? "rtl" : "ltr"}
        >

            <div className="space-y-4">
                <div>
                    <label className="block mb-1 text-sm font-medium text-gray-700">
                        {t("libraryForm.libraryName")} <span className="text-red-500">*</span>
                    </label>
                    <Input placeholder={t("libraryForm.libraryNamePlaceholder")} />
                </div>

                <div>
                    <label className="block mb-1 text-sm font-medium text-gray-700">
                        {t("libraryForm.description")}
                    </label>
                    <Textarea placeholder={t("libraryForm.descriptionPlaceholder")} />
                </div>

                <div>
                    <label className="block mb-1 text-sm font-medium text-gray-700">
                        {t("libraryForm.category")}
                    </label>
                    <Input placeholder={t("libraryForm.categoryPlaceholder")} />
                </div>
            </div>

            <h2 className="text-lg font-semibold mb-4">{t("libraryForm.resourcesHeader")}</h2>
            <div className="border border-gray-200 rounded-xl p-5">


                <div className="space-y-3">
                    <h3 className="text-sm font-medium text-gray-600">{t("libraryForm.addResource")}</h3>

                    <div>
                        <label className="block mb-1 text-sm text-gray-700">{t("libraryForm.resourceTitle")}</label>
                        <Input
                            placeholder={t("libraryForm.resourceTitlePlaceholder")}
                            value={newResource.title}
                            onChange={(e) => setNewResource({ ...newResource, title: e.target.value })}
                        />
                    </div>

                    <div>
                        <label className="block mb-1 text-sm text-gray-700">{t("libraryForm.resourceLink")}</label>
                        <Input
                            placeholder={t("libraryForm.resourceLinkPlaceholder")}
                            value={newResource.link}
                            onChange={(e) => setNewResource({ ...newResource, link: e.target.value })}
                        />
                    </div>

                    <Button type="button" variant="outline" className="w-full border-2 border-primary text-primary hover:bg-primary" onClick={handleAddResource}>
                        <Plus/> {t("libraryForm.addResourceButton")}
                    </Button>
                </div>


                {resources.length > 0 && (
                    <div className="mt-6 space-y-2">
                        {resources.map((res, i) => (
                            <div
                                key={i}
                                className="flex flex-col sm:flex-row sm:items-center justify-between border rounded-lg p-3 bg-gray-50"
                            >
                                <span className="font-medium text-gray-800">{res.title}</span>
                                {res.link && (
                                    <a
                                        href={res.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-primary hover:underline text-sm"
                                    >
                                        {t("libraryForm.openLink")}
                                    </a>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>


            <div className="flex justify-start gap-3 border-t pt-4">
                <Link to={'/'} className="w-full">
                    <Button variant="outline" className="w-full hover:bg-transparent hover:text-black">{t("libraryForm.cancel")}</Button>
                </Link>
                <Button className="bg-gray-800 hover:bg-gray-700 text-white w-full">{t("libraryForm.completeRequired")}</Button>
            </div>
        </div>
    );
};

export default LibraryForm;