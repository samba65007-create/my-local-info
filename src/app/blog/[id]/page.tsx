export default function BlogPostPage({ params }: { params: { id: string } }) {
  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">블로그 상세 글 (ID: {params.id})</h1>
      <p>블로그 본문 내용이 여기에 표시됩니다.</p>
    </div>
  );
}
