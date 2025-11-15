"use client"
import { FaqItem } from "@/shared/api/generated";
import { Button } from "@/shared/ui";
import { useState } from "react";

export const HackathonFAQ = ({faq, withTitle = true} : {faq: FaqItem[], withTitle?: boolean}) => {
  const [openItems, setOpenItems] = useState<{[key: number]: boolean}>({});

  const toggleItem = (index: number) => {
    setOpenItems(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      {withTitle && <h2 className="text-white text-2xl font-bold mb-2">Frequently Asked Questions</h2>}
      {faq.map((item, index) => (
        <div 
          key={index}
          className="border border-[#5F5F5F]/50 rounded-xl smooth-corners-sm overflow-hidden bg-[#5F5F5F]/10"
        >
          <Button
            onClick={() => toggleItem(index)}
            className="w-full flex !justify-between items-center p-4 text-left text-white hover:bg-[#5F5F5F]/20 transition-all duration-300"
          >
            <span className="font-medium">{item.question}</span>
            <span className="text-xl transition-transform duration-300" style={{ transform: openItems[index] ? 'rotate(180deg)' : 'rotate(0deg)' }}>
              ↓
            </span>
          </Button>
          
          <div 
            className="overflow-hidden transition-all duration-300"
            style={{
              maxHeight: openItems[index] ? '500px' : '0px',
              opacity: openItems[index] ? 1 : 0
            }}
          >
            <div className="p-4 text-white/80 border-t border-[#5F5F5F]/30">
              {item.answer}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}