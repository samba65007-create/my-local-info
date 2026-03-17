import Link from 'next/link';

// 데이터 타입 정의 (TypeScript를 사용하면 데이터의 형태를 미리 정해두어 실수를 방지할 수 있습니다.)
interface Event {
  id: string;
  name: string;
  category: string;
  startDate: string;
  endDate: string;
  location: string;
  target: string;
  summary: string;
  link: string;
}

interface Benefit {
  id: string;
  name: string;
  category: string;
  startDate: string;
  endDate: string;
  location: string;
  target: string;
  summary: string;
  link: string;
}

// Next.js 최신 방식(App Router)에서 데이터를 서버에서 불러오는 함수입니다.
async function getLocalData() {
  // 실제 배포 환경이나 로컬 환경에 맞게 절대 주소를 구성합니다.
  const baseUrl = process.env.NODE_ENV === 'development' 
    ? 'http://localhost:3000' 
    : 'https://my-local-info.pages.dev'; // 나중에 실제 도메인으로 변경하세요
    
  try {
    const res = await fetch(`${baseUrl}/data/local-info.json`, { 
      // 캐시를 설정해서 다음 로딩 시 빠르게 가져오도록 합니다 (1시간 단위 갱신 등)
      next: { revalidate: 3600 } 
    });
    
    if (!res.ok) {
      throw new Error('데이터를 불러오지 못했습니다.');
    }
    
    return res.json();
  } catch (error) {
    console.error("데이터 로딩 에러:", error);
    // 에러 발생 시 빈 배열 반환
    return { events: [], benefits: [] };
  }
}

export default async function Home() {
  // 컴포넌트가 화면에 그려지기 전에 데이터를 먼저 가져옵니다.
  const data = await getLocalData();
  const events: Event[] = data.events || [];
  const benefits: Benefit[] = data.benefits || [];

  return (
    <div className="space-y-12">
      {/* 1. 상단 환영 배너 (따뜻하고 친근한 주황/노랑 그라데이션) */}
      <section className="bg-gradient-to-r from-orange-400 to-amber-500 text-white rounded-3xl p-8 sm:p-12 text-center shadow-lg">
        <h1 className="text-3xl sm:text-4xl font-extrabold mb-4">이번 달 성남시 소식 🍊</h1>
        <p className="text-lg opacity-90">우리 동네 가족 나들이 행사부터 놓치기 아까운 지원금까지 한눈에!</p>
      </section>

      {/* 2. 주요 콘텐츠 영역 반반 나누기 (모바일은 1줄, PC는 2줄) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        
        {/* 왼쪽: 행사/축제 관련 정보 */}
        <section>
          <div className="flex justify-between items-end mb-6 border-b-2 border-orange-100 pb-2">
            <h2 className="text-2xl font-bold flex items-center gap-2 text-gray-800">🎈 주요 행사/축제</h2>
            <Link href="/blog" className="text-sm font-medium text-orange-600 hover:text-orange-800 hover:underline">
              더 많은 소식 보기
            </Link>
          </div>
          
          <div className="space-y-4">
            {events.length > 0 ? (
              events.map((evt) => (
                <Link href={`/details/${evt.id}`} key={evt.id} className="block relative bg-white border border-orange-50 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
                  <div className="flex justify-between items-start mb-2">
                    <span className="inline-block bg-orange-100 text-orange-700 text-xs font-bold px-3 py-1 rounded-full">{evt.category}</span>
                    <span className="text-xs text-gray-400 font-medium bg-gray-50 px-2 py-1 rounded-md">{evt.location}</span>
                  </div>
                  <h3 className="font-bold text-lg mb-2 text-gray-900">{evt.name}</h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">{evt.summary}</p>
                  
                  <div className="flex justify-between items-center text-xs text-gray-500 pt-3 border-t border-gray-50">
                    <span>📅 {evt.startDate === evt.endDate ? evt.startDate : `${evt.startDate} ~ ${evt.endDate.split('.')[2]}일`}</span>
                    <span>👪 {evt.target}</span>
                  </div>
                </Link>
              ))
            ) : (
              <div className="text-center py-10 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                <p className="text-gray-500">현재 등록된 행사 정보가 없습니다.</p>
              </div>
            )}
          </div>
        </section>

        {/* 오른쪽: 지원금/혜택 관련 정보 */}
        <section>
          <div className="flex justify-between items-end mb-6 border-b-2 border-emerald-100 pb-2">
            <h2 className="text-2xl font-bold flex items-center gap-2 text-gray-800">💰 놓치기 쉬운 혜택</h2>
          </div>
          
          <div className="space-y-4">
            {benefits.length > 0 ? (
              benefits.map((bnf) => (
                <Link href={`/details/${bnf.id}`} key={bnf.id} className="block relative bg-white border border-emerald-50 p-5 rounded-2xl shadow-sm hover:shadow-md transition-all hover:-translate-y-1">
                  <div className="flex justify-between items-start mb-2">
                    <span className="inline-block bg-emerald-100 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full">{bnf.category}</span>
                    <span className="text-xs text-gray-400 font-medium bg-gray-50 px-2 py-1 rounded-md">{bnf.location}</span>
                  </div>
                  <h3 className="font-bold text-lg mb-2 text-gray-900">{bnf.name}</h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">{bnf.summary}</p>
                  
                  <div className="flex justify-between items-center text-xs text-gray-500 pt-3 border-t border-gray-50">
                    <span>📅 기한: {bnf.endDate}</span>
                    <span className="text-emerald-600 font-medium">🎯 {bnf.target}</span>
                  </div>
                </Link>
              ))
            ) : (
              <div className="text-center py-10 bg-gray-50 rounded-2xl border border-dashed border-gray-200">
                <p className="text-gray-500">현재 등록된 혜택 정보가 없습니다.</p>
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}
