import { Button } from '../ui/button';
import BadgePill from '../ui/badge-pill';

interface PricingSectionProps {
  theme: {
    bg: string;
    text: string;
    accent: string;
    gradient: string;
    shadow: string;
  };
}

function PricingSection({ theme }: PricingSectionProps) {
  return (
    <div className="h-full flex flex-col justify-center max-w-5xl mx-auto py-16 px-8">
      <div className="text-center mb-16">
        <BadgePill theme={theme} emoji="📊" text="ALLOCATION" />
        <h2 className={`text-[64px] font-['Ranchers'] font-normal leading-none mb-8 ${theme.text}`}>
          TOKEN<br />
          ALLOCATION
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
        <div className="bg-white rounded-3xl shadow-2xl p-10 hover:shadow-3xl transition-all duration-300 hover:scale-105 transform border-4 border-orange-200 relative flex flex-col">
          <h3 className="text-4xl font-['Ranchers'] text-gray-800 mb-6">🦵 Community</h3>
          <div className={`text-7xl font-['Ranchers'] text-orange-500 mb-6`}>40%</div>
          <ul className="space-y-4 text-gray-700 mb-8 text-lg flex-grow">
            <li className="flex items-center gap-3">👥 Community rewards</li>
            <li className="flex items-center gap-3">🎁 Airdrops & giveaways</li>
            <li className="flex items-center gap-3">💎 Holder benefits</li>
            <li className="flex items-center gap-3">🌱 Ecosystem growth</li>
          </ul>
          <Button className={`w-full bg-orange-500 hover:bg-orange-600 hover:scale-105 transform transition-all duration-300 text-white py-4 rounded-2xl font-bold text-xl shadow-lg mt-auto`}>
            Learn More
          </Button>
        </div>

        <div className={`bg-white rounded-3xl shadow-2xl p-10 border-4 border-purple-200 hover:shadow-3xl transition-all duration-300 hover:scale-105 transform relative overflow-hidden flex flex-col`}>
          <div className="absolute top-4 right-4">
            <span className={`bg-purple-600 text-white px-4 py-2 rounded-full text-sm font-bold`}>
              🔥 DEVELOPMENT
            </span>
          </div>
          
          <h3 className="text-4xl font-['Ranchers'] text-gray-800 mb-6">🚀 Development</h3>
          <div className={`text-7xl font-['Ranchers'] text-purple-600 mb-6`}>35%</div>
          <ul className="space-y-4 text-gray-700 mb-8 text-lg flex-grow">
            <li className="flex items-center gap-3">✅ Core development</li>
            <li className="flex items-center gap-3">🛠️ Infrastructure</li>
            <li className="flex items-center gap-3">📱 Platform features</li>
            <li className="flex items-center gap-3">🔒 Security & audits</li>
            <li className="flex items-center gap-3">📈 Liquidity pools</li>
          </ul>
          <Button className={`w-full bg-purple-600 hover:bg-purple-700 hover:scale-105 transform transition-all duration-300 text-white py-4 rounded-2xl font-bold text-xl shadow-lg mt-auto`}>
            Learn More
          </Button>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-10 hover:shadow-3xl transition-all duration-300 hover:scale-105 transform border-4 border-blue-200 relative flex flex-col">
          <h3 className="text-4xl font-['Ranchers'] text-gray-800 mb-6">🤝 Marketing</h3>
          <div className={`text-7xl font-['Ranchers'] text-blue-600 mb-6`}>15%</div>
          <ul className="space-y-4 text-gray-700 mb-8 text-lg flex-grow">
            <li className="flex items-center gap-3">📢 Marketing campaigns</li>
            <li className="flex items-center gap-3">🎯 Community outreach</li>
            <li className="flex items-center gap-3">🤳 Social media</li>
            <li className="flex items-center gap-3">🎪 Events & partnerships</li>
          </ul>
          <Button className={`w-full bg-blue-600 hover:bg-blue-700 hover:scale-105 transform transition-all duration-300 text-white py-4 rounded-2xl font-bold text-xl shadow-lg mt-auto`}>
            Learn More
          </Button>
        </div>

        <div className="bg-white rounded-3xl shadow-2xl p-10 hover:shadow-3xl transition-all duration-300 hover:scale-105 transform border-4 border-green-200 relative flex flex-col">
          <h3 className="text-4xl font-['Ranchers'] text-gray-800 mb-6">💰 Reserves</h3>
          <div className={`text-7xl font-['Ranchers'] text-green-600 mb-6`}>10%</div>
          <ul className="space-y-4 text-gray-700 mb-8 text-lg flex-grow">
            <li className="flex items-center gap-3">🏦 Treasury reserves</li>
            <li className="flex items-center gap-3">📊 Stability fund</li>
            <li className="flex items-center gap-3">🔐 Emergency fund</li>
            <li className="flex items-center gap-3">🌍 Future initiatives</li>
          </ul>
          <Button className={`w-full bg-green-600 hover:bg-green-700 hover:scale-105 transform transition-all duration-300 text-white py-4 rounded-2xl font-bold text-xl shadow-lg mt-auto`}>
            Learn More
          </Button>
        </div>
      </div>
    </div>
  );
}

export default PricingSection;

