import { SponsorCard } from '@/entities/sponsors/ui';
import { Sponsor } from '@/entities/sponsors/model';
import { useTranslation } from 'react-i18next';

interface SponsorsListProps {
  sponsors: Sponsor[];
  title?: string;
}

export const SponsorsList = ({ sponsors, title }: SponsorsListProps) => {
  const { t } = useTranslation();
  const displayTitle = title || t('home.sponsors.title');

  return (
    <div className="w-full">
      <h2 className="text-3xl font-bold text-white text-center mb-10">{displayTitle}</h2>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {sponsors.map((sponsor) => (
          <SponsorCard key={sponsor.id} sponsor={sponsor} />
        ))}
      </div>
    </div>
  );
}; 