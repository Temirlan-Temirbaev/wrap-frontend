import { Certificate } from "@/shared/api/generated"
import Image from "next/image";
import { useTranslation } from "react-i18next";

interface CertificatesProps {
    certificates: Certificate[];
}

const getCertificateUrl = (id: string) => {
    return `${process.env.NEXT_PUBLIC_SHARE_STATIC_URL}${id}`
}

export const Certificates = ({certificates} : CertificatesProps) => {
    const formatDate = (dateString: string) => {
        const date = new Date(dateString);
        return date.toLocaleDateString();
    };
    const { t } = useTranslation();

    return (
        <div className="w-full">
            <h2 className="text-2xl font-bold text-white mb-6">{t("user.certificates.title")}</h2>
            {certificates && certificates.length === 0 ? (
                <div className="flex justify-center items-center h-20">
                    <p className="text-white/60">{t("user.certificates.no_certificates")}</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                    {certificates && certificates.reverse().map((certificate, index) => (
                        <div 
                            key={index} 
                            className="bg-[#5F5F5F]/10 rounded-[30px] smooth-corners-md border-[1px] border-[#5F5F5F]/50 overflow-hidden flex flex-col"
                        >
                            
                            <div className="p-5 flex flex-col gap-2">
                                <h3 className="text-[18px] text-white font-semibold">{certificate.name}</h3>
                                <div className="flex items-center gap-2">
                                    <span className="text-white/60 text-sm">{t("user.certificates.issued_at")}</span>
                                    <span className="text-white text-sm">{formatDate(certificate.given_at)}</span>
                                </div>
                                <a 
                                    href={getCertificateUrl(certificate.img)} 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className="text-[#99FFBB] text-sm mt-2 underline cursor-pointer hover:text-[#7aee9c] transition-colors duration-200"
                                >
                                    {t("user.certificates.view_certificate")}
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}