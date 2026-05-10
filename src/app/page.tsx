import Image from "next/image";

export default function Home() {
  return (
    <main>
      <div className="glow-bg"></div>
      <div className="glow-bg-2"></div>
      
      <section className="hero">
        <div className="hero-badge">
          <span></span> 차세대 AI 페어 프로그래머
        </div>
        
        <h1>
          개발의 무중력 상태,<br/> <span className="text-gradient">Antigravity</span>
        </h1>
        
        <p>
          Google Deepmind 팀이 설계한 강력한 에이전트형 AI 코딩 어시스턴트입니다. 
          귀하의 코드베이스를 깊이 이해하고, 자율적으로 문제를 해결하며 개발 워크플로우를 혁신합니다.
        </p>
        
        <div className="hero-actions">
          <a href="#features" className="cta-button">
            핵심 기능 살펴보기
          </a>
          <a href="#how-it-works" className="secondary-button">
            작동 방식
          </a>
        </div>
      </section>

      <section id="features" className="section-container">
        <div className="section-header">
          <h2>놀라운 <span className="text-gradient">기능들</span></h2>
          <p>단순한 자동 완성을 넘어, 스스로 생각하고 행동하는 AI</p>
        </div>
        
        <div className="features-grid">
          <div className="glass-card">
            <div className="card-icon">🧠</div>
            <h3>지능적인 컨텍스트 이해</h3>
            <p>프로젝트의 모든 파일, 문서, 대화 기록을 분석하여 정확하고 맥락에 맞는 해결책을 제시합니다.</p>
          </div>
          
          <div className="glass-card">
            <div className="card-icon">⚡</div>
            <h3>에이전트 기반 자율 실행</h3>
            <p>복잡한 아키텍처 변경부터 디버깅, 코드 생성까지 개발자를 대신하여 직접 코드를 작성하고 실행합니다.</p>
          </div>
          
          <div className="glass-card">
            <div className="card-icon">🎨</div>
            <h3>디자인 및 웹 UI 구축</h3>
            <p>최신 웹 디자인 트렌드와 미학적 원칙을 반영하여 픽셀 퍼펙트한 UI와 매력적인 웹 애플리케이션을 완성합니다.</p>
          </div>
        </div>
      </section>

      <section id="how-it-works" className="section-container">
        <div className="section-header">
          <h2>어떻게 <span className="text-gradient">작동하나요?</span></h2>
          <p>Antigravity와의 완벽한 페어 프로그래밍 경험</p>
        </div>
        
        <div className="workflow-steps">
          <div className="workflow-step">
            <div className="step-number">1</div>
            <div className="step-content">
              <h3>요청 및 분석</h3>
              <p>자연어로 필요한 작업을 설명하면, Antigravity가 코드베이스를 스캔하고 최적의 구현 계획을 세웁니다.</p>
            </div>
          </div>
          <div className="workflow-step">
            <div className="step-number">2</div>
            <div className="step-content">
              <h3>계획 수립 및 검토</h3>
              <p>수정할 파일과 실행할 명령어를 포함한 구현 계획(Implementation Plan)을 작성하여 개발자의 승인을 기다립니다.</p>
            </div>
          </div>
          <div className="workflow-step">
            <div className="step-number">3</div>
            <div className="step-content">
              <h3>자율 실행 및 검증</h3>
              <p>승인된 계획에 따라 코드를 작성하고 터미널 명령어를 실행하며, 테스트를 통해 올바르게 동작하는지 스스로 검증합니다.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section container">
        <div className="cta-card glass-card">
          <h2>지금 바로 시작하세요</h2>
          <p>개발 속도의 한계를 뛰어넘고, 진정한 코드 창작의 자유를 경험해 보세요.</p>
          <div style={{ marginTop: '2rem' }}>
            <a href="#" className="cta-button">
              Antigravity 설치하기
            </a>
          </div>
        </div>
      </section>
      
      <footer>
        <div className="container">
          <div className="footer-content">
            <p>© {new Date().getFullYear()} Google Deepmind. All rights reserved.</p>
            <div className="footer-links">
              <a href="#">개인정보 처리방침</a>
              <a href="#">이용약관</a>
              <a href="#">지원팀 문의</a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
