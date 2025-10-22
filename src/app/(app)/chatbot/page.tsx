import Chatbot from "@/components/chatbot";

export default function ChatbotPage() {
  return (
    <div className="space-y-6">
       <h1 className="font-headline text-3xl md:text-4xl text-primary">
          Trợ lý FilmVerse
        </h1>
        <p className="text-lg text-foreground/80 max-w-2xl">
          Hỏi tôi để nhận đề xuất phim hoặc nhạc! Tôi ở đây để giúp bạn tìm bộ phim hoặc bản nhạc hoàn hảo tiếp theo.
        </p>
      <Chatbot />
    </div>
  );
}
