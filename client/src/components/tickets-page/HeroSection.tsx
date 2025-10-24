import BadgePill from '../ui/badge-pill';

interface HeroSectionProps {
  theme: {
    bg: string;
    text: string;
    accent: string;
    gradient: string;
    shadow: string;
  };
}

function HeroSection({ theme }: HeroSectionProps) {
  return (
    <div className="h-screen flex flex-col justify-center max-w-5xl mx-auto text-center">
      <div className="mb-12 relative">
        <BadgePill theme={theme} emoji="💰" text="TOKENOMICS" />
        <h1 className={`text-[64px] font-['Ranchers'] font-normal leading-none mb-8 ${theme.text}`}>
          TOKEN<br />
          DISTRIBUTION<br />
          & DETAILS
        </h1>
        <p className={`text-xl ${theme.text} mb-12 leading-relaxed max-w-3xl mx-auto`}>
          Transparent tokenomics designed for long-term growth and community benefit.
        </p>
      </div>

      <div className="flex justify-center items-center">
        <div className="relative w-full max-w-2xl">
          <div className="bg-white rounded-2xl shadow-2xl p-8">
            <div className="space-y-6">
              <div className="flex justify-between items-center pb-4 border-b-2 border-gray-200">
                <span className="text-lg font-bold text-gray-800">Total Supply</span>
                <span className={`text-2xl font-['Ranchers'] ${theme.text}`}>1,000,000,000</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b-2 border-gray-200">
                <span className="text-lg font-bold text-gray-800">Blockchain</span>
                <span className={`text-2xl font-['Ranchers'] ${theme.text}`}>SOLANA</span>
              </div>
              <div className="flex justify-between items-center pb-4 border-b-2 border-gray-200">
                <span className="text-lg font-bold text-gray-800">Contract Type</span>
                <span className={`text-2xl font-['Ranchers'] ${theme.text}`}>SPL-20</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-lg font-bold text-gray-800">Status</span>
                <span className={`text-2xl font-['Ranchers'] ${theme.text}`}>LIVE</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HeroSection;

