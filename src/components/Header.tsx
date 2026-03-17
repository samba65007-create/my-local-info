import Link from 'next/link';

export default function Header() {
  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-5xl mx-auto flex justify-between items-center p-4">
        <Link href="/" className="text-xl font-bold text-blue-600">
          성남시 생활 정보
        </Link>
        <nav className="flex gap-4">
          <Link href="/" className="text-gray-600 hover:text-blue-600 font-medium">홈</Link>
          <Link href="/blog" className="text-gray-600 hover:text-blue-600 font-medium">정보 블로그</Link>
        </nav>
      </div>
    </header>
  );
}
