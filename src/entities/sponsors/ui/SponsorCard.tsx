import { Sponsor } from '../model';
import Image from 'next/image';
import Link from 'next/link';

interface SponsorCardProps {
  sponsor: Sponsor;
}

export const SponsorCard = ({ sponsor }: SponsorCardProps) => {
  const content = (
    <div className="flex flex-col items-center justify-center p-6 bg-[#5f5f5f]/10 rounded-[30px] border-[1px] border-[#5f5f5f]/40 hover:bg-[#5f5f5f]/20 transition-all duration-300">
      <div className="relative w-16 h-16 mb-2">
        <Image 
          src={sponsor.logo} 
          alt={`${sponsor.name} logo`} 
          fill 
          className="object-contain"
        />
      </div>
      <span className="text-white text-sm mt-2">{sponsor.name}</span>
    </div>
  );

  if (sponsor.url) {
    return (
      <Link href={sponsor.url} target="_blank" rel="noopener noreferrer">
        {content}
      </Link>
    );
  }

  return content;
}; 