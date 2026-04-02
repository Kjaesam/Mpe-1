import React from 'react';

const MaehyeonPE = () => {
  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* 1. 연구학교 상단 알림 바 */}
      <div className="bg-indigo-900 text-white py-2 px-4 text-center">
        <p className="text-sm font-medium tracking-tight">
          <span className="bg-yellow-400 text-indigo-900 px-2 py-0.5 rounded-full text-xs font-bold mr-2">연구학교</span>
          [경기도교육청 지정] 학생선택중심 체육교육과정 기반 학교체육일상화 및 지역연계 스포츠 플랫폼 구축
        </p>
      </div>

      {/* 2. 네비게이션 헤더 */}
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-black italic">M</div>
            <h1 className="text-xl font-black text-slate-800 tracking-tighter uppercase">Maehyeon <span className="text-indigo-600">PE</span></h1>
          </div>
          <nav className="hidden md:flex gap-6 text-sm font-bold text-slate-500">
            <a href="#" className="text-indigo-600">HOME</a>
            <a href="#" className="hover:text-slate-800">NOTICE</a>
            <a href="#" className="hover:text-slate-800">LEAGUE</a>
            <a href="#" className="hover:text-slate-800">PLATFORM</a>
            <a href="#" className="hover:text-slate-800">GALLERY</a>
          </nav>
          <button className="p-2 bg-slate-100 rounded-full md:hidden">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path></svg>
          </button>
        </div>
      </header>

      {/* 3. 메인 히어로 섹션 */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h2 className="text-5xl md:text-7xl font-black text-slate-900 mb-6 tracking-tighter italic uppercase">
            Maehyeon <br /><span className="text-indigo-600 text-outline">Sports Center</span>
          </h2>
          <p className="text-lg md:text-xl text-slate-500 font-medium max-w-2xl mx-auto mb-10">
            매현중학교는 학교스포츠클럽 활성화를 통해 학생 주도성을 강화하고 지역사회와 연계한 <br className="hidden md:block" /> 미래형 학교 체육 모델을 만들어간다.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="bg-indigo-600 text-white px-8 py-4 rounded-2xl font-black text-lg hover:bg-indigo-700 transition shadow-xl shadow-indigo-200">
              매현 학교스포츠클럽 활동
            </button>
            <button className="bg-white text-slate-900 border-2 border-slate-200 px-8 py-4 rounded-2xl font-black text-lg hover:bg-slate-50 transition">
              오아시스 활동
            </button>
          </div>
        </div>
        {/* 배경 장식 요소 */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-50 rounded-full blur-3xl -z-10 opacity-50"></div>
      </section>

      {/* 4. 대시보드 그리드 (gmpeaz 스타일 카드) */}
      <main className="max-w-7xl mx-auto px-4 pb-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* 리그 순위표 카드 */}
          <div className="md:col-span-2 bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
            <div className="flex justify-between items-end mb-8">
              <div>
                <h3 className="text-sm font-black text-indigo-600 uppercase mb-1">League Standing</h3>
                <p className="text-3xl font-black italic">매현 리그 현황</p>
              </div>
              <button className="text-slate-400 font-bold hover:text-indigo-600">전체보기 +</button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-slate-400 border-b border-slate-100 uppercase text-xs">
                    <th className="pb-4 font-black">순위</th>
                    <th className="pb-4 font-black">팀 (학급)</th>
                    <th className="pb-4 font-black text-center">경기</th>
                    <th className="pb-4 font-black text-center">승</th>
                    <th className="pb-4 font-black text-center">승점</th>
                  </tr>
                </thead>
                <tbody className="text-sm font-bold">
                  {[1, 2, 3, 4].map((i) => (
                    <tr key={i} className="border-b border-slate-50 hover:bg-slate-50 transition">
                      <td className="py-4 font-black text-indigo-600">{i}</td>
                      <td className="py-4 italic">3학년 {i}반</td>
                      <td className="py-4 text-center">12</td>
                      <td className="py-4 text-center text-slate-500">8</td>
                      <td className="py-4 text-center font-black">24</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* 공지사항 & 링크 카드 */}
          <div className="space-y-6">
            <div className="bg-indigo-600 rounded-[2rem] p-8 text-white shadow-xl shadow-indigo-100">
              <h3 className="text-xl font-black mb-4">공지사항</h3>
              <ul className="space-y-4 text-sm opacity-90">
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>체육 수행평가 안내</span>
                  <span className="font-mono">03.30</span>
                </li>
                <li className="flex justify-between border-b border-white/10 pb-2">
                  <span>스포츠클럽 대진표</span>
                  <span className="font-mono">03.28</span>
                </li>
                <li className="flex justify-between">
                  <span>연구학교 설문 참여</span>
                  <span className="font-mono">03.25</span>
                </li>
              </ul>
            </div>
            
            <div className="bg-white rounded-[2rem] p-8 shadow-sm border border-slate-100">
              <h3 className="text-xl font-black mb-4 italic">지역연계 플랫폼</h3>
              <p className="text-sm text-slate-500 mb-6 font-medium">우리 마을 체육 시설을 확인하고 함께 운동을 합시다.</p>
              <button className="w-full bg-slate-900 text-white py-3 rounded-xl font-bold hover:bg-slate-800 transition">지도 바로가기</button>
            </div>
          </div>

        </div>
      </main>

      {/* 5. 푸터 */}
      <footer className="bg-white border-t border-slate-200 py-12 px-4">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="text-center md:text-left">
            <h4 className="font-black italic text-slate-800">MAEHYEON PE</h4>
            <p className="text-xs text-slate-400 mt-1">연구학교: 학생 주도성 강화 플랫폼 구축 과제</p>
          </div>
          <div className="flex gap-4 text-xs font-bold text-slate-400">
            <a href="#">이용약관</a>
            <a href="#">개인정보처리방침</a>
            <a href="#">학교홈페이지</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MaehyeonPE;
