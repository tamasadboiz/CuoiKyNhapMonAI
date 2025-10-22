import RecommendationTool from "@/components/recommendation-tool";

export default function RecommendationsPage() {
  return (
    <div className="space-y-6">
       <h1 className="font-headline text-3xl md:text-4xl text-primary">
          Đề xuất được cá nhân hóa
        </h1>
        <p className="text-lg text-foreground/80 max-w-2xl">
          Nhập một số bộ phim, nghệ sĩ hoặc thể loại yêu thích của bạn và để AI của chúng tôi tạo một danh sách đề xuất được cá nhân hóa dành riêng cho bạn.
        </p>
      <RecommendationTool />
    </div>
  );
}
