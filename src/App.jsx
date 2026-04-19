import React, { useState } from 'react';
import heroImg from './assets/hero.png';
import { 
  Home, 
  Gamepad2, 
  ShieldCheck, 
  Settings, 
  User, 
  Activity, 
  Wifi, 
  Zap,
  Info
} from 'lucide-react';
import './App.css';

function App() {
  const [isAccelerating, setIsAccelerating] = useState(false);

  return (
    <div className="maika-container">
      {/* Background with Character (Using local hero.png) */}
      <div className="maika-bg">
        <img src={heroImg} className="hero-character" alt="Character" />
        <div className="maika-character-mask"></div>
      </div>

      {/* Sidebar Navigation */}
      <nav className="maika-sidebar">
        <div className="logo-section">
          <div className="maika-logo">M</div>
        </div>
        <div className="nav-items">
          <button className="nav-item active"><Home size={24} /></button>
          <button className="nav-item"><Gamepad2 size={24} /></button>
          <button className="nav-item"><ShieldCheck size={24} /></button>
          <button className="nav-item"><Activity size={24} /></button>
        </div>
        <div className="bottom-items">
          <button className="nav-item"><Settings size={24} /></button>
          <button className="nav-item profile"><User size={24} /></button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="maika-main">
        {/* Top bar */}
        <header className="maika-header">
          <div className="search-bar">
            <input type="text" placeholder="搜索游戏..." />
          </div>
          <div className="header-actions">
            <span className="node-status"><Wifi size={16} /> 节点：香港 BGP - 极速</span>
            <span className="user-points">⚡ 积分: 888</span>
          </div>
        </header>

        {/* Content Section */}
        <div className="maika-content">
          <div className="acceleration-hero">
            <div className="hero-info">
              <h1>Maika 加速器</h1>
              <p>二次元专属，极速稳定的网络加速体验</p>
              
              <div className="stats-glass">
                <div className="stat-item">
                  <span className="label">延迟</span>
                  <span className="value accent">24 ms</span>
                </div>
                <div className="stat-divider"></div>
                <div className="stat-item">
                  <span className="label">丢包</span>
                  <span className="value">0%</span>
                </div>
                <div className="stat-divider"></div>
                <div className="stat-item">
                  <span className="label">状态</span>
                  <span className="value green">稳定运行</span>
                </div>
              </div>

              <button 
                className={`accelerate-btn ${isAccelerating ? 'active' : ''}`}
                onClick={() => setIsAccelerating(!isAccelerating)}
              >
                <Zap size={28} />
                <span>{isAccelerating ? '停止加速' : '一键加速'}</span>
              </button>
            </div>
          </div>

          {/* Game Selection */}
          <section className="game-section">
            <div className="section-header">
              <h3>最近运行</h3>
              <a href="#">查看全部 {'>'}</a>
            </div>
            <div className="game-grid">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="game-card">
                  <div className="game-banner" style={{background: `linear-gradient(45deg, #2a2a40, #1a1a2e)`}}>
                    <Gamepad2 size={32} strokeWidth={1} />
                  </div>
                  <div className="game-info">
                    <h4>热门游戏 {i}</h4>
                    <span>正在加速</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      </main>
      
      {/* Detail Overlay / Info Panel (Glassmorphism) */}
      <aside className="maika-right-panel">
        <div className="panel-header">
          <h3>公告通知</h3>
        </div>
        <div className="news-list">
          {[1, 2].map(i => (
            <div key={i} className="news-item">
              <div className="news-tag">活动</div>
              <p>Maika 全新 2.0 版本现已上线，欢迎体验！</p>
              <span className="date">2026-04-02</span>
            </div>
          ))}
        </div>
      </aside>
    </div>
  );
}

export default App;
