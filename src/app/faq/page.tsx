"use client"
import { HackathonFAQ } from "@/entities/hackathon/ui";
import { withLayout } from "@/shared/ui/layout";
import { useTranslation } from "react-i18next";

function FAQPage() {
  const { t } = useTranslation();
  
  const faqData = [
    {
      question: t("faq.questions.what_is_wrap.question"),
      answer: t("faq.questions.what_is_wrap.answer")
    },
    {
      question: t("faq.questions.how_to_participate.question"),
      answer: t("faq.questions.how_to_participate.answer")
    },
    {
      question: t("faq.questions.benefits.question"),
      answer: t("faq.questions.benefits.answer")
    },
    {
      question: t("faq.questions.teams.question"),
      answer: t("faq.questions.teams.answer")
    },
    {
      question: t("faq.questions.after_hackathon.question"),
      answer: t("faq.questions.after_hackathon.answer")
    }
  ];

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8">{t("faq.title")}</h1>
        <HackathonFAQ withTitle={false} faq={faqData} />
      </div>
    </div>
  );
}

export default withLayout(FAQPage)