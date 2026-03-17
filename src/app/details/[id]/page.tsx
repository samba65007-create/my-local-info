import Link from 'next/link';
import { notFound } from 'next/navigation';

// Next.js 정적 내보내기를 위한 설정 (빌드 시 렌더링될 페이지 목록을 추출합니다)
export async function generateStaticParams() {
  const baseUrl = process.env.NODE_ENV === 'development' 
    ? 'http://localhost:3000' 
    : 'https://my-local-info.pages.dev';
  
  try {
    const res = await fetch(`${baseUrl}/data/local-info.json`);
    const data = await res.json();
    
    // 경로에 사용될 id 정보들을 모아서 반환합니다.
    const eventsParams = (data.events || []).map((e: any) => ({ id: e.id }));
    const benefitsParams = (data.benefits || []).map((b: any) => ({ id: b.id }));
    
    return [...eventsParams, ...benefitsParams];
  } catch (err) {
    return [];
  }
}

// 데이터를 서버에서 불러오는 함수
async function getLocalData() {
  const baseUrl = process.env.NODE_ENV === 'development' 
    ? 'http://localhost:3000' 
    : 'https://my-local-info.pages.dev';
    
  try {
    const res = await fetch(`${baseUrl}/data/local-info.json`, { 
      next: { revalidate: 3600 } 
    });
    if (!res.ok) throw new Error('데이터 로딩에 실패했습니다.');
    return res.json();
  } catch (error) {
    return { events: [], benefits: [] };
  }
}

// 상세 페이지 화면 표시
export default async function DetailsPage({ params }: { params: any }) {
  // 최신 Next.js 호환을 위해 params를 기다려서 받습니다.
  const resolvedParams = await params;
  const id = resolvedParams.id;
  
  const data = await getLocalData();
  
  // ID로 행사나 지원금 데이터 중 맞는 항목 찾기
  let item = data.events?.find((e: any) => e.id === id);
  let isEvent = true;
  
  if (!item) {
    item = data.benefits?.find((b: any) => b.id === id);
    isEvent = false; // 지원금인 경우
  }
  
  // 해당하는 정보가 없으면 404 페이지를 표시합니다.
  if (!item) {
    return notFound();
  }

  // 테마 색상 설정 (행사는 주황색, 혜택은 에메랄드색)
  const badgeClass = isEvent 
    ? 'bg-orange-100 text-orange-700' 
    : 'bg-emerald-100 text-emerald-800';
  const buttonClass = isEvent
    ? 'bg-orange-600 hover:bg-orange-700'
    : 'bg-emerald-600 hover:bg-emerald-700';

  return (
    <div className="max-w-3xl mx-auto py-8">
      {/* 1. 뒤로가기 버튼 */}
      <Link href="/" className="inline-flex items-center text-gray-500 hover:text-gray-800 mb-6 transition-colors font-medium">
        <span className="mr-2">←</span> 목록으로 돌아가기
      </Link>

      {/* 2. 본문 컨테이너 */}
      <article className="bg-white rounded-3xl p-8 sm:p-12 shadow-sm border border-gray-100">
        
        {/* 헤더 부분 (카테고리 & 행사명) */}
        <div className="mb-8 border-b border-gray-100 pb-8">
          <span className={`inline-block px-3 py-1 rounded-full text-sm font-bold mb-4 ${badgeClass}`}>
            {item.category}
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 leading-tight">
            {item.name}
          </h1>
        </div>

        {/* 요약 정보 구역 */}
        <div className="bg-gray-50 rounded-2xl p-6 mb-8 grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-4 border border-gray-100">
          <div>
            <p className="text-sm text-gray-500 mb-1 flex items-center gap-1">📅 기간</p>
            <p className="font-bold text-gray-800 text-lg">
              {item.startDate === item.endDate ? item.startDate : `${item.startDate} ~ ${item.endDate}`}
            </p>
          </div>
          <div>
            <p className="text-sm text-gray-500 mb-1 flex items-center gap-1">📍 장소</p>
            <p className="font-bold text-gray-800 text-lg">{item.location}</p>
          </div>
          <div className="sm:col-span-2">
            <p className="text-sm text-gray-500 mb-1 flex items-center gap-1">🎯 대상</p>
            <p className="font-bold text-gray-800 text-lg">{item.target}</p>
          </div>
        </div>

        {/* 상세 설명 내용 */}
        <div className="mb-12">
          <h2 className="text-xl font-bold text-gray-800 mb-4 border-l-4 border-gray-300 pl-3">상세 설명</h2>
          <p className="text-gray-600 leading-relaxed whitespace-pre-wrap text-lg bg-gray-50/50 p-6 rounded-2xl">
            {item.summary}
          </p>
        </div>

        {/* 자세히 보기 버튼 (외부 링크) */}
        <div className="flex justify-center pt-8 border-t border-gray-100">
          <a 
            href={item.link}
            target="_blank"
            rel="noopener noreferrer" 
            className={`inline-block text-white font-bold py-4 px-10 rounded-full shadow-md transition-transform hover:-translate-y-1 hover:shadow-lg ${buttonClass}`}
          >
            자세히 보기 →
          </a>
        </div>
      </article>
    </div>
  );
}
