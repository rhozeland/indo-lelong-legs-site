import BadgePill from '../components/ui/badge-pill';

interface FeaturesContentProps {
  theme: {
    bg: string;
    text: string;
    accent: string;
    gradient: string;
    shadow: string;
  };
}

function FeaturesContent({ theme }: FeaturesContentProps) {
  const features = [
    {
      title: "Community Driven",
      description: "Built by and for the community. Every holder has a voice in our future.",
      emoji: "👥"
    },
    {
      title: "Secure & Transparent",
      description: "Smart contracts audited and verified. Full transparency in all transactions.",
      emoji: "🔒"
    },
    {
      title: "Fast Transactions",
      description: "Built on Solana blockchain for lightning-fast and low-cost transactions.",
      emoji: "⚡"
    },
    {
      title: "Meme Culture",
      description: "Celebrating the fun side of crypto with hilarious branding and community.",
      emoji: "😂"
    },
    {
      title: "Growing Ecosystem",
      description: "Partnerships and integrations with major exchanges and platforms.",
      emoji: "🌱"
    },
    {
      title: "Longest Legs",
      description: "The most unique mascot in crypto - standing tall with the longest legs!",
      emoji: "🦵"
    }
  ];

  return (
    <div className="space-y-0">
      {/* Hero Section */}
      <div className="h-screen flex flex-col justify-center max-w-5xl mx-auto text-center px-8">
        <div className="mb-12 relative">
          <BadgePill theme={theme} emoji="✨" text="FEATURES" />
          <h1 className={`text-[64px] font-['Ranchers'] font-normal leading-none mb-8 ${theme.text}`}>
            WHY CHOOSE<br />
            LELONG?
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover what makes Indo LeLongLegs the most exciting meme coin in the crypto space.
          </p>
        </div>
      </div>

      {/* Features Grid Section */}
      <div className="max-w-6xl mx-auto py-16 px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className={`${theme.bg} rounded-3xl p-8 text-white text-center shadow-2xl transform hover:scale-105 transition-transform duration-300 ${
                index % 2 === 0 ? '-rotate-2' : 'rotate-2'
              }`}
            >
              <div className="text-6xl mb-4">{feature.emoji}</div>
              <h3 className="text-2xl font-['Ranchers'] font-bold mb-4">{feature.title}</h3>
              <p className="text-lg opacity-90">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Call to Action Section */}
      <div className={`bg-gradient-to-r ${theme.gradient} py-16 px-8`}>
        <div className="max-w-4xl mx-auto text-center text-white">
          <h2 className="text-5xl font-['Ranchers'] font-bold mb-6">
            Ready to Join the Movement?
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Get your LELONG tokens today and become part of the longest-legged community in crypto!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-orange-500 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition-colors duration-200">
              Buy LELONG
            </button>
            <button className="border-2 border-white text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-orange-500 transition-colors duration-200">
              Join Community
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default FeaturesContent;

