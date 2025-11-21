import { BaseLayout } from '../components/BaseLayout';
import { wingsOfDefianceStory } from '../data/wings-of-defiance';

export function WingsOfDefiance() {
  return (
    <BaseLayout title="WINGS OF DEFIANCE CAMPAIGN" showBackButton>
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header Image */}
          <div className="bg-stone-800 border-2 border-yellow-500 rounded-lg overflow-hidden mb-8">
            <img
              src="/images/WingsOfDefiance.png"
              alt="Wings of Defiance"
              className="w-full h-auto"
            />
          </div>

          {/* Header */}
          <div className="bg-stone-800 border-2 border-yellow-500 rounded-lg p-8 mb-8">
            <div className="flex items-center gap-4 mb-4">
              <img
                src="/rpcd/images/ra.png"
                alt="Rebel Alliance"
                className="w-16 h-16"
              />
              <div>
                <h1 className="font-heading text-4xl text-yellow-500 mb-2">
                  WINGS OF DEFIANCE
                </h1>
                <p className="text-stone-400 font-mono text-sm">
                  CLASSIFIED ARCHIVE // ALLIANCE EYES ONLY
                </p>
              </div>
            </div>
            <div className="border-t-2 border-red-500 pt-4 mt-4">
              <p className="text-stone-300 leading-relaxed">
                This archive contains the complete mission logs and campaign history of the elite Rebel Alliance unit known as the Wings of Defiance. Their courage and sacrifice in the fight against the Empire stand as a testament to the power of hope and resistance.
              </p>
            </div>
          </div>

          {/* Story Content */}
          <div className="bg-stone-800 border-2 border-yellow-500 rounded-lg p-8">
            <div className="prose prose-invert prose-stone max-w-none">
              <div className="text-stone-300 whitespace-pre-wrap leading-relaxed text-justify">
                {wingsOfDefianceStory}
              </div>
            </div>
          </div>

          {/* Footer Note */}
          <div className="mt-8 text-center">
            <p className="text-stone-500 text-sm font-mono">
              May the Force be with us // For the Rebellion
            </p>
          </div>
        </div>
      </div>
    </BaseLayout>
  );
}
