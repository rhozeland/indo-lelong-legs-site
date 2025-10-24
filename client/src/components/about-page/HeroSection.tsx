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
        <BadgePill theme={theme} emoji="🦵" text="ABOUT" />
        <h1 className={`text-[64px] font-['Ranchers'] font-normal leading-none mb-8 ${theme.text}`}>
          INDO LELONG<br />
          LEGS<br />
          MEME COIN
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
          The most hilarious meme coin with the longest legs in the crypto universe. Join the movement!
        </p>
      </div>

      <div className="flex justify-center items-center">
        <div className="relative w-80 h-80 flex items-center justify-center">
          <img 
            src="/logo.png" 
            alt="Indo LeLongLegs Logo" 
            className="w-full h-full object-contain drop-shadow-2xl animate-float"
          />
        </div>
      </div>
    </div>
  );
}

export default HeroSection;

