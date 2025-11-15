"use client";

import { useI18n } from "@/shared/providers/i18n-provider";
import { useTranslation } from "react-i18next";

export const LanguageSwitcher = () => {
  const { language, changeLanguage } = useI18n();
  const { t } = useTranslation();

  return (
    <div className="flex items-center gap-2">
      <button
        onClick={() => changeLanguage("en")}
        className={`px-2 py-1 text-sm rounded-md transition-all duration-300 ${
          language === "en"
            ? "bg-[#99FFBB] text-black"
            : "bg-[#5f5f5f]/10 text-white hover:bg-[#5f5f5f]/20"
        }`}
      >
        {t("language.english")}
      </button>
      <button
        onClick={() => changeLanguage("ru")}
        className={`px-2 py-1 text-sm rounded-md transition-all duration-300 ${
          language === "ru"
            ? "bg-[#99FFBB] text-black"
            : "bg-[#5f5f5f]/10 text-white hover:bg-[#5f5f5f]/20"
        }`}
      >
        {t("language.russian")}
      </button>
    </div>
  );
}; 