export default function Footer() {
  const today = new Date().toLocaleDateString('ko-KR');
  return (
    <footer className="bg-gray-100 text-gray-500 text-center py-6 mt-8">
      <div className="max-w-5xl mx-auto px-4">
        <p>© {new Date().getFullYear()} 성남시 생활 정보. All rights reserved.</p>
        <p className="text-sm mt-2">이 사이트는 공공데이터포털 정보를 기반으로 수집/제작되었습니다.</p>
        <p className="text-xs text-gray-400 mt-1">마지막 업데이트: {today}</p>
      </div>
    </footer>
  );
}
