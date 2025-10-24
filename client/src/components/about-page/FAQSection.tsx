import { useState } from 'react';
import BadgePill from '../ui/badge-pill';

interface FAQSectionProps {
  theme: {
    bg: string;
    text: string;
    accent: string;
    gradient: string;
    shadow: string;
  };
}

function FAQSection({ theme }: FAQSectionProps) {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqData = [
    {
      id: 1,
      question: "What is Indo LeLongLegs?",
      answer: "Indo LeLongLegs is a community-driven meme coin on the Solana blockchain. It's all about having fun, building community, and celebrating the longest legs in crypto!"
    },
    {
      id: 2,
      question: "How do I buy LELONG tokens?",
      answer: "You can buy LELONG tokens on various decentralized exchanges (DEX) that support Solana. Use your favorite Solana wallet and swap SOL for LELONG tokens."
    },
    {
      id: 3,
      question: "Is this a safe investment?",
      answer: "Like all meme coins, LELONG carries risks. Do your own research (DYOR) and only invest what you can afford to lose. We're transparent about our tokenomics and community-driven development."
    },
    {
      id: 4,
      question: "What's the total supply?",
      answer: "The total supply of LELONG is 1 billion tokens. This fixed supply helps maintain scarcity and value for long-term holders."
    },
    {
      id: 5,
      question: "How can I join the community?",
      answer: "Join our Discord, follow us on Twitter, and become part of the LELONG family! We have an active community of meme enthusiasts and crypto lovers."
    },
    {
      id: 6,
      question: "What makes LELONG different?",
      answer: "Our unique branding with the longest legs in crypto, combined with a fun and welcoming community, sets us apart. We're not just a meme coin - we're a movement!"
    },
    {
      id: 7,
      question: "Is there a roadmap?",
      answer: "Yes! We have plans for community governance, exchange listings, and exciting partnerships. Check our website for the latest updates on our development roadmap."
    },
    {
      id: 8,
      question: "How do I stay updated?",
      answer: "Follow our official Twitter, join our Discord server, and check our website regularly for announcements. We keep our community informed every step of the way!"
    }
  ];

  const toggleFAQ = (id: number) => {
    setOpenFAQ(openFAQ === id ? null : id);
  };

  return (
    <div className="max-w-5xl mx-auto py-16 px-8">
      <div className="text-center mb-12">
        <BadgePill theme={theme} emoji="❓" text="FAQ" />
        <h2 className={`text-5xl md:text-6xl font-['Ranchers'] ${theme.text} mb-8 drop-shadow-lg`}>
          QUESTIONS?<br />
          WE'VE GOT ANSWERS
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-1 gap-6 auto-rows-min">
        {faqData.map((faq) => (
          <div 
            key={faq.id}
            className="bg-gradient-to-r from-gray-50 to-gray-100 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
            style={{ alignSelf: 'start' }}
          >
            <button
              onClick={() => toggleFAQ(faq.id)}
              className={`w-full p-6 text-left flex justify-between items-center ${theme.bg} text-white hover:opacity-90 transition-opacity duration-200`}
            >
              <h3 className="text-lg md:text-xl font-bold pr-4">{faq.question}</h3>
              <div className={`text-2xl transform transition-transform duration-300 flex-shrink-0 ${openFAQ === faq.id ? 'rotate-45' : ''}`}>
                {openFAQ === faq.id ? '×' : '+'}
              </div>
            </button>
            <div className={`transition-all duration-300 ease-in-out ${openFAQ === faq.id ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
              <div className="p-6 bg-white">
                <p className="text-gray-700 text-lg leading-relaxed">{faq.answer}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default FAQSection;

