import RecommendationTool from "@/components/recommendation-tool";

export default function RecommendationsPage() {
  return (
    <div className="space-y-6">
       <h1 className="font-headline text-3xl md:text-4xl text-primary">
          Personalized Recommendations
        </h1>
        <p className="text-lg text-foreground/80 max-w-2xl">
          Enter some of your favorite movies, artists, or genres, and let our AI create a personalized list of recommendations just for you.
        </p>
      <RecommendationTool />
    </div>
  );
}
