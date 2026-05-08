import React, { useState, useEffect } from 'react';
import { Camera, TrendingUp, Users, Book, ShoppingBag, Calendar, Bell, Home, MessageCircle, PieChart, Heart, MapPin, Search, Plus, Star, Award, Zap, Sun, Moon, Wind, Droplets, Apple, Activity, FileText, ChevronRight, Clock, AlertCircle } from 'lucide-react';

// 맘맘(MomMom) 앱 분석:
// 1. 아이와 갈 곳 추천 (장소 기반)
// 2. 육아용품 쇼핑 & 국민템 랭킹
// 3. 육아 꿀팁 큐레이션
// 4. 커뮤니티 (지역별, 주제별)
// 5. 위치 기반 시설 정보

// Eczemaless 앱 분석:
// 1. AI 피부 사진 분석 (증상 심각도 측정)
// 2. 트리거 추적 (음식, 환경, 제품, 활동, 알레르기)
// 3. AI 음식 트래커 (사진으로 알레르기 성분 감지)
// 4. 치료 루틴 관리 및 알림
// 5. 인사이트 그래프 (증상-트리거-치료 상관관계)
// 6. 날씨 데이터 자동 연동
// 7. 의사와 공유 가능한 리포트

const AtopyCareApp = () => {
  const [currentTab, setCurrentTab] = useState('home');
  const [showNotification, setShowNotification] = useState(false);
  
  useEffect(() => {
    // 웰컴 알림
    setTimeout(() => setShowNotification(true), 1000);
    setTimeout(() => setShowNotification(false), 4000);
  }, []);

  // 탭 구조
  const tabs = [
    { id: 'home', icon: Home, label: '홈' },
    { id: 'track', icon: Camera, label: 'AI분석' },
    { id: 'community', icon: Users, label: '커뮤니티' },
    { id: 'insights', icon: PieChart, label: '인사이트' },
    { id: 'shop', icon: ShoppingBag, label: '스토어' }
  ];

  return (
    <div className="app-container">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+KR:wght@300;400;500;700;900&family=Darker+Grotesque:wght@300;400;500;700;900&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'Noto Sans KR', sans-serif;
          background: linear-gradient(135deg, #fdfbfb 0%, #f6f9fc 100%);
          overflow-x: hidden;
        }
        
        .app-container {
          max-width: 430px;
          margin: 0 auto;
          background: white;
          min-height: 100vh;
          box-shadow: 0 0 60px rgba(0,0,0,0.08);
          position: relative;
          overflow: hidden;
        }
        
        /* 네비게이션 바 */
        .nav-bar {
          display: flex;
          justify-content: space-around;
          padding: 12px 0;
          background: white;
          border-bottom: 1px solid #f0f0f0;
          position: sticky;
          top: 0;
          z-index: 100;
          backdrop-filter: blur(10px);
        }
        
        .nav-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          padding: 8px 16px;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          border-radius: 12px;
          position: relative;
        }
        
        .nav-item:hover {
          background: #f8f9fa;
        }
        
        .nav-item.active {
          color: #4f46e5;
        }
        
        .nav-item.active::after {
          content: '';
          position: absolute;
          bottom: -12px;
          left: 50%;
          transform: translateX(-50%);
          width: 4px;
          height: 4px;
          background: #4f46e5;
          border-radius: 50%;
        }
        
        .nav-label {
          font-size: 11px;
          font-weight: 500;
        }
        
        /* 홈 화면 */
        .home-content {
          padding: 24px 20px 100px;
        }
        
        .hero-section {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 24px;
          padding: 32px 24px;
          color: white;
          margin-bottom: 24px;
          position: relative;
          overflow: hidden;
        }
        
        .hero-section::before {
          content: '';
          position: absolute;
          top: -50%;
          right: -10%;
          width: 200px;
          height: 200px;
          background: rgba(255,255,255,0.1);
          border-radius: 50%;
          animation: float 6s ease-in-out infinite;
        }
        
        @keyframes float {
          0%, 100% { transform: translateY(0) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(10deg); }
        }
        
        .hero-title {
          font-size: 28px;
          font-weight: 900;
          margin-bottom: 12px;
          font-family: 'Darker Grotesque', sans-serif;
          letter-spacing: -0.5px;
        }
        
        .hero-subtitle {
          font-size: 15px;
          opacity: 0.95;
          line-height: 1.6;
          font-weight: 400;
        }
        
        .quick-actions {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
          margin-bottom: 32px;
        }
        
        .action-card {
          background: white;
          border-radius: 20px;
          padding: 24px 20px;
          border: 2px solid #f0f0f0;
          cursor: pointer;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          position: relative;
          overflow: hidden;
        }
        
        .action-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: linear-gradient(135deg, #667eea22 0%, #764ba222 100%);
          opacity: 0;
          transition: opacity 0.3s;
        }
        
        .action-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 12px 24px rgba(102, 126, 234, 0.15);
          border-color: #667eea;
        }
        
        .action-card:hover::before {
          opacity: 1;
        }
        
        .action-icon {
          width: 48px;
          height: 48px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 12px;
          position: relative;
          z-index: 1;
        }
        
        .action-title {
          font-size: 16px;
          font-weight: 700;
          margin-bottom: 6px;
          color: #1a1a1a;
          position: relative;
          z-index: 1;
        }
        
        .action-desc {
          font-size: 13px;
          color: #666;
          line-height: 1.4;
          position: relative;
          z-index: 1;
        }
        
        .section-title {
          font-size: 20px;
          font-weight: 800;
          margin-bottom: 16px;
          color: #1a1a1a;
          display: flex;
          align-items: center;
          gap: 8px;
        }
        
        .today-weather {
          background: linear-gradient(135deg, #ffecd2 0%, #fcb69f 100%);
          border-radius: 20px;
          padding: 20px;
          margin-bottom: 24px;
          display: flex;
          justify-content: space-between;
          align-items: center;
        }
        
        .weather-info h3 {
          font-size: 16px;
          font-weight: 700;
          margin-bottom: 8px;
          color: #333;
        }
        
        .weather-detail {
          display: flex;
          gap: 16px;
          font-size: 13px;
          color: #666;
        }
        
        .weather-icon {
          font-size: 48px;
        }
        
        .routine-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        
        .routine-item {
          background: white;
          border: 2px solid #f0f0f0;
          border-radius: 16px;
          padding: 16px;
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
          transition: all 0.3s;
        }
        
        .routine-item:hover {
          border-color: #667eea;
          transform: translateX(4px);
        }
        
        .routine-checkbox {
          width: 24px;
          height: 24px;
          border: 2px solid #d0d0d0;
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        
        .routine-item.done .routine-checkbox {
          background: #667eea;
          border-color: #667eea;
        }
        
        .routine-text {
          flex: 1;
        }
        
        .routine-title {
          font-size: 15px;
          font-weight: 600;
          color: #1a1a1a;
          margin-bottom: 4px;
        }
        
        .routine-time {
          font-size: 12px;
          color: #999;
        }
        
        /* AI 분석 화면 */
        .track-content {
          padding: 24px 20px 100px;
        }
        
        .camera-section {
          background: linear-gradient(135deg, #a8edea 0%, #fed6e3 100%);
          border-radius: 24px;
          padding: 40px 24px;
          text-align: center;
          margin-bottom: 24px;
          position: relative;
          overflow: hidden;
        }
        
        .camera-section::before {
          content: '';
          position: absolute;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          width: 300px;
          height: 300px;
          background: radial-gradient(circle, rgba(255,255,255,0.3) 0%, transparent 70%);
          animation: pulse 3s ease-in-out infinite;
        }
        
        @keyframes pulse {
          0%, 100% { transform: translate(-50%, -50%) scale(1); opacity: 0.5; }
          50% { transform: translate(-50%, -50%) scale(1.1); opacity: 0.8; }
        }
        
        .camera-icon {
          width: 80px;
          height: 80px;
          background: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 16px;
          box-shadow: 0 8px 24px rgba(0,0,0,0.1);
          cursor: pointer;
          transition: all 0.3s;
          position: relative;
          z-index: 1;
        }
        
        .camera-icon:hover {
          transform: scale(1.05);
          box-shadow: 0 12px 32px rgba(0,0,0,0.15);
        }
        
        .camera-title {
          font-size: 22px;
          font-weight: 800;
          margin-bottom: 8px;
          color: #1a1a1a;
          position: relative;
          z-index: 1;
        }
        
        .camera-subtitle {
          font-size: 14px;
          color: #666;
          position: relative;
          z-index: 1;
        }
        
        .trigger-categories {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 12px;
          margin-bottom: 24px;
        }
        
        .trigger-card {
          background: white;
          border: 2px solid #f0f0f0;
          border-radius: 16px;
          padding: 20px 16px;
          text-align: center;
          cursor: pointer;
          transition: all 0.3s;
        }
        
        .trigger-card:hover {
          border-color: #667eea;
          transform: translateY(-2px);
        }
        
        .trigger-icon {
          width: 56px;
          height: 56px;
          background: linear-gradient(135deg, #667eea22 0%, #764ba222 100%);
          border-radius: 16px;
          display: flex;
          align-items: center;
          justify-content: center;
          margin: 0 auto 12px;
        }
        
        .trigger-name {
          font-size: 14px;
          font-weight: 600;
          color: #1a1a1a;
          margin-bottom: 4px;
        }
        
        .trigger-count {
          font-size: 12px;
          color: #999;
        }
        
        /* 커뮤니티 화면 */
        .community-content {
          padding: 20px 0 100px;
        }
        
        .search-bar {
          padding: 0 20px 20px;
          position: sticky;
          top: 65px;
          background: white;
          z-index: 50;
        }
        
        .search-input {
          width: 100%;
          padding: 14px 16px 14px 44px;
          border: 2px solid #f0f0f0;
          border-radius: 14px;
          font-size: 15px;
          transition: all 0.3s;
          position: relative;
        }
        
        .search-input:focus {
          outline: none;
          border-color: #667eea;
        }
        
        .search-icon {
          position: absolute;
          left: 36px;
          top: 34px;
          color: #999;
        }
        
        .category-tabs {
          display: flex;
          gap: 8px;
          padding: 0 20px 20px;
          overflow-x: auto;
          -webkit-overflow-scrolling: touch;
        }
        
        .category-tabs::-webkit-scrollbar {
          display: none;
        }
        
        .category-tab {
          padding: 10px 20px;
          background: white;
          border: 2px solid #f0f0f0;
          border-radius: 20px;
          font-size: 14px;
          font-weight: 600;
          white-space: nowrap;
          cursor: pointer;
          transition: all 0.3s;
        }
        
        .category-tab:hover,
        .category-tab.active {
          background: #667eea;
          color: white;
          border-color: #667eea;
        }
        
        .post-list {
          padding: 0 20px;
        }
        
        .post-card {
          background: white;
          border: 2px solid #f0f0f0;
          border-radius: 20px;
          padding: 20px;
          margin-bottom: 12px;
          cursor: pointer;
          transition: all 0.3s;
        }
        
        .post-card:hover {
          border-color: #667eea;
          transform: translateY(-2px);
          box-shadow: 0 8px 16px rgba(102, 126, 234, 0.1);
        }
        
        .post-header {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 12px;
        }
        
        .author-avatar {
          width: 40px;
          height: 40px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          font-weight: 700;
          font-size: 16px;
        }
        
        .author-info {
          flex: 1;
        }
        
        .author-name {
          font-size: 14px;
          font-weight: 700;
          color: #1a1a1a;
          margin-bottom: 2px;
        }
        
        .post-time {
          font-size: 12px;
          color: #999;
        }
        
        .post-badge {
          padding: 4px 12px;
          background: #667eea22;
          color: #667eea;
          border-radius: 12px;
          font-size: 11px;
          font-weight: 600;
        }
        
        .post-title {
          font-size: 16px;
          font-weight: 700;
          color: #1a1a1a;
          margin-bottom: 8px;
          line-height: 1.4;
        }
        
        .post-preview {
          font-size: 14px;
          color: #666;
          line-height: 1.6;
          margin-bottom: 12px;
        }
        
        .post-footer {
          display: flex;
          gap: 16px;
          font-size: 13px;
          color: #999;
        }
        
        .post-stat {
          display: flex;
          align-items: center;
          gap: 4px;
        }
        
        /* 인사이트 화면 */
        .insights-content {
          padding: 24px 20px 100px;
        }
        
        .chart-card {
          background: white;
          border: 2px solid #f0f0f0;
          border-radius: 20px;
          padding: 24px;
          margin-bottom: 16px;
        }
        
        .chart-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 20px;
        }
        
        .chart-title {
          font-size: 18px;
          font-weight: 700;
          color: #1a1a1a;
        }
        
        .chart-period {
          font-size: 13px;
          color: #667eea;
          font-weight: 600;
        }
        
        .severity-chart {
          height: 200px;
          display: flex;
          align-items: flex-end;
          gap: 8px;
          margin-bottom: 16px;
        }
        
        .chart-bar {
          flex: 1;
          background: linear-gradient(to top, #667eea, #a8a4ff);
          border-radius: 8px 8px 0 0;
          position: relative;
          transition: all 0.3s;
          cursor: pointer;
        }
        
        .chart-bar:hover {
          opacity: 0.8;
          transform: scaleY(1.02);
        }
        
        .chart-label {
          position: absolute;
          bottom: -24px;
          left: 50%;
          transform: translateX(-50%);
          font-size: 11px;
          color: #999;
          white-space: nowrap;
        }
        
        .insight-summary {
          display: grid;
          grid-template-columns: repeat(3, 1fr);
          gap: 12px;
          margin-bottom: 24px;
        }
        
        .summary-card {
          background: white;
          border: 2px solid #f0f0f0;
          border-radius: 16px;
          padding: 16px;
          text-align: center;
        }
        
        .summary-value {
          font-size: 28px;
          font-weight: 900;
          color: #667eea;
          margin-bottom: 4px;
          font-family: 'Darker Grotesque', sans-serif;
        }
        
        .summary-label {
          font-size: 12px;
          color: #666;
          font-weight: 500;
        }
        
        .correlation-list {
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        
        .correlation-item {
          background: white;
          border: 2px solid #f0f0f0;
          border-radius: 16px;
          padding: 16px;
          display: flex;
          align-items: center;
          gap: 12px;
        }
        
        .correlation-icon {
          width: 48px;
          height: 48px;
          background: linear-gradient(135deg, #ffecd222 0%, #fcb69f22 100%);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        
        .correlation-info {
          flex: 1;
        }
        
        .correlation-name {
          font-size: 15px;
          font-weight: 600;
          color: #1a1a1a;
          margin-bottom: 4px;
        }
        
        .correlation-impact {
          font-size: 13px;
          color: #666;
        }
        
        .correlation-value {
          font-size: 18px;
          font-weight: 700;
          color: #f97316;
        }
        
        /* 스토어 화면 */
        .shop-content {
          padding: 24px 20px 100px;
        }
        
        .product-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 16px;
          margin-bottom: 24px;
        }
        
        .product-card {
          background: white;
          border: 2px solid #f0f0f0;
          border-radius: 20px;
          overflow: hidden;
          cursor: pointer;
          transition: all 0.3s;
        }
        
        .product-card:hover {
          border-color: #667eea;
          transform: translateY(-4px);
          box-shadow: 0 12px 24px rgba(102, 126, 234, 0.15);
        }
        
        .product-image {
          width: 100%;
          height: 160px;
          background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 48px;
        }
        
        .product-info {
          padding: 16px;
        }
        
        .product-badge {
          display: inline-block;
          padding: 4px 10px;
          background: #10b98122;
          color: #10b981;
          border-radius: 8px;
          font-size: 11px;
          font-weight: 700;
          margin-bottom: 8px;
        }
        
        .product-name {
          font-size: 14px;
          font-weight: 700;
          color: #1a1a1a;
          margin-bottom: 6px;
          line-height: 1.3;
        }
        
        .product-price {
          font-size: 18px;
          font-weight: 900;
          color: #667eea;
          margin-bottom: 4px;
          font-family: 'Darker Grotesque', sans-serif;
        }
        
        .product-rating {
          display: flex;
          align-items: center;
          gap: 4px;
          font-size: 12px;
          color: #999;
        }
        
        /* 하단 탭바 */
        .bottom-tab-bar {
          position: fixed;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          max-width: 430px;
          width: 100%;
          background: white;
          border-top: 1px solid #f0f0f0;
          padding: 8px 0 12px;
          display: flex;
          justify-content: space-around;
          box-shadow: 0 -4px 12px rgba(0,0,0,0.05);
        }
        
        .tab-button {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 4px;
          padding: 8px 16px;
          cursor: pointer;
          border-radius: 12px;
          transition: all 0.3s;
          border: none;
          background: transparent;
          color: #999;
        }
        
        .tab-button:hover {
          background: #f8f9fa;
        }
        
        .tab-button.active {
          color: #667eea;
        }
        
        .tab-label {
          font-size: 11px;
          font-weight: 600;
        }
        
        /* 알림 토스트 */
        .notification-toast {
          position: fixed;
          top: 20px;
          left: 50%;
          transform: translateX(-50%);
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          color: white;
          padding: 16px 24px;
          border-radius: 16px;
          box-shadow: 0 8px 24px rgba(102, 126, 234, 0.3);
          font-size: 14px;
          font-weight: 600;
          z-index: 1000;
          animation: slideDown 0.3s ease-out;
          max-width: 90%;
        }
        
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
          }
          to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
          }
        }
        
        .floating-add-button {
          position: fixed;
          bottom: 90px;
          right: calc(50% - 195px);
          width: 60px;
          height: 60px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          box-shadow: 0 8px 24px rgba(102, 126, 234, 0.4);
          cursor: pointer;
          transition: all 0.3s;
          border: none;
        }
        
        .floating-add-button:hover {
          transform: scale(1.1) rotate(90deg);
          box-shadow: 0 12px 32px rgba(102, 126, 234, 0.5);
        }
      `}</style>

      {/* 알림 토스트 */}
      {showNotification && (
        <div className="notification-toast">
          🎉 아토케어에 오신 것을 환영합니다!
        </div>
      )}

      {/* 상단 네비게이션 */}
      <nav className="nav-bar">
        {tabs.map(tab => {
          const Icon = tab.icon;
          return (
            <div
              key={tab.id}
              className={`nav-item ${currentTab === tab.id ? 'active' : ''}`}
              onClick={() => setCurrentTab(tab.id)}
            >
              <Icon size={22} />
              <span className="nav-label">{tab.label}</span>
            </div>
          );
        })}
      </nav>

      {/* 메인 콘텐츠 */}
      {currentTab === 'home' && (
        <div className="home-content">
          <div className="hero-section">
            <h1 className="hero-title">아토케어</h1>
            <p className="hero-subtitle">
              AI 기반 아토피 관리부터 안전한 제품 추천까지<br/>
              우리 아이의 건강한 피부를 위한 모든 것
            </p>
          </div>

          <div className="quick-actions">
            <div className="action-card" onClick={() => setCurrentTab('track')}>
              <div className="action-icon">
                <Camera size={24} color="white" />
              </div>
              <div className="action-title">증상 기록</div>
              <div className="action-desc">AI로 피부 상태 분석</div>
            </div>

            <div className="action-card" onClick={() => setCurrentTab('community')}>
              <div className="action-icon">
                <Users size={24} color="white" />
              </div>
              <div className="action-title">커뮤니티</div>
              <div className="action-desc">같은 고민 나누기</div>
            </div>

            <div className="action-card">
              <div className="action-icon">
                <Book size={24} color="white" />
              </div>
              <div className="action-title">전문 정보</div>
              <div className="action-desc">검증된 케어 가이드</div>
            </div>

            <div className="action-card" onClick={() => setCurrentTab('shop')}>
              <div className="action-icon">
                <ShoppingBag size={24} color="white" />
              </div>
              <div className="action-title">안심 스토어</div>
              <div className="action-desc">합리적 가격 제품</div>
            </div>
          </div>

          <div className="today-weather">
            <div className="weather-info">
              <h3>오늘의 피부 환경</h3>
              <div className="weather-detail">
                <span>🌡️ 22°C</span>
                <span>💧 45%</span>
                <span>🌤️ 맑음</span>
              </div>
            </div>
            <div className="weather-icon">☀️</div>
          </div>

          <h2 className="section-title">
            <Calendar size={24} />
            오늘의 케어 루틴
          </h2>
          <div className="routine-list">
            <div className="routine-item done">
              <div className="routine-checkbox">✓</div>
              <div className="routine-text">
                <div className="routine-title">아침 보습제 도포</div>
                <div className="routine-time">08:00 완료</div>
              </div>
            </div>
            <div className="routine-item">
              <div className="routine-checkbox"></div>
              <div className="routine-text">
                <div className="routine-title">점심 약 복용</div>
                <div className="routine-time">12:00 예정</div>
              </div>
            </div>
            <div className="routine-item">
              <div className="routine-checkbox"></div>
              <div className="routine-text">
                <div className="routine-title">저녁 보습제 도포</div>
                <div className="routine-time">20:00 예정</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {currentTab === 'track' && (
        <div className="track-content">
          <div className="camera-section">
            <div className="camera-icon">
              <Camera size={40} color="#667eea" />
            </div>
            <h2 className="camera-title">피부 상태 촬영</h2>
            <p className="camera-subtitle">
              AI가 증상 심각도를 자동으로 분석합니다
            </p>
          </div>

          <h2 className="section-title">
            <Zap size={24} />
            트리거 추적
          </h2>
          <div className="trigger-categories">
            <div className="trigger-card">
              <div className="trigger-icon">
                <Apple size={28} color="#667eea" />
              </div>
              <div className="trigger-name">음식</div>
              <div className="trigger-count">3개 기록</div>
            </div>
            <div className="trigger-card">
              <div className="trigger-icon">
                <Sun size={28} color="#667eea" />
              </div>
              <div className="trigger-name">환경</div>
              <div className="trigger-count">5개 기록</div>
            </div>
            <div className="trigger-card">
              <div className="trigger-icon">
                <Activity size={28} color="#667eea" />
              </div>
              <div className="trigger-name">활동</div>
              <div className="trigger-count">2개 기록</div>
            </div>
            <div className="trigger-card">
              <div className="trigger-icon">
                <ShoppingBag size={28} color="#667eea" />
              </div>
              <div className="trigger-name">제품</div>
              <div className="trigger-count">4개 기록</div>
            </div>
          </div>

          <h2 className="section-title">
            <Clock size={24} />
            최근 기록
          </h2>
          <div className="routine-list">
            <div className="routine-item">
              <div className="routine-checkbox">📸</div>
              <div className="routine-text">
                <div className="routine-title">팔꿈치 증상 촬영</div>
                <div className="routine-time">2시간 전 · 중간 단계</div>
              </div>
            </div>
            <div className="routine-item">
              <div className="routine-checkbox">🍎</div>
              <div className="routine-text">
                <div className="routine-title">사과 섭취 기록</div>
                <div className="routine-time">5시간 전</div>
              </div>
            </div>
            <div className="routine-item">
              <div className="routine-checkbox">💊</div>
              <div className="routine-text">
                <div className="routine-title">스테로이드 연고 도포</div>
                <div className="routine-time">어제 · 저녁</div>
              </div>
            </div>
          </div>
        </div>
      )}

      {currentTab === 'community' && (
        <div className="community-content">
          <div className="search-bar">
            <Search className="search-icon" size={20} />
            <input 
              type="text" 
              className="search-input" 
              placeholder="궁금한 내용을 검색해보세요"
            />
          </div>

          <div className="category-tabs">
            <div className="category-tab active">전체</div>
            <div className="category-tab">육아 팁</div>
            <div className="category-tab">제품 리뷰</div>
            <div className="category-tab">병원 후기</div>
            <div className="category-tab">식단 공유</div>
            <div className="category-tab">Q&A</div>
          </div>

          <div className="post-list">
            <div className="post-card">
              <div className="post-header">
                <div className="author-avatar">민</div>
                <div className="author-info">
                  <div className="author-name">민서맘</div>
                  <div className="post-time">2시간 전</div>
                </div>
                <div className="post-badge">인증</div>
              </div>
              <div className="post-title">
                겨울철 보습제 추천 부탁드려요!
              </div>
              <div className="post-preview">
                5살 아이인데 겨울만 되면 건조해서 가려워해요. 순한 보습제 추천 부탁드립니다...
              </div>
              <div className="post-footer">
                <div className="post-stat">
                  <Heart size={16} />
                  <span>24</span>
                </div>
                <div className="post-stat">
                  <MessageCircle size={16} />
                  <span>18</span>
                </div>
              </div>
            </div>

            <div className="post-card">
              <div className="post-header">
                <div className="author-avatar">수</div>
                <div className="author-info">
                  <div className="author-name">수연이엄마</div>
                  <div className="post-time">5시간 전</div>
                </div>
                <div className="post-badge">베스트</div>
              </div>
              <div className="post-title">
                우리 아이 3개월 만에 좋아진 방법 공유!
              </div>
              <div className="post-preview">
                여러 병원 다니면서 힘들었는데 꾸준한 생활습관 관리로 많이 좋아졌어요. 제가 한 방법들 공유합니다...
              </div>
              <div className="post-footer">
                <div className="post-stat">
                  <Heart size={16} />
                  <span>156</span>
                </div>
                <div className="post-stat">
                  <MessageCircle size={16} />
                  <span>89</span>
                </div>
              </div>
            </div>

            <div className="post-card">
              <div className="post-header">
                <div className="author-avatar">현</div>
                <div className="author-info">
                  <div className="author-name">현우아빠</div>
                  <div className="post-time">1일 전</div>
                </div>
              </div>
              <div className="post-title">
                강남 소아과 피부 전문의 추천 받아요
              </div>
              <div className="post-preview">
                이사 온지 얼마 안되서 병원을 잘 몰라서요. 강남권에 아토피 잘 보시는 선생님 계시면...
              </div>
              <div className="post-footer">
                <div className="post-stat">
                  <Heart size={16} />
                  <span>12</span>
                </div>
                <div className="post-stat">
                  <MessageCircle size={16} />
                  <span>31</span>
                </div>
              </div>
            </div>

            <div className="post-card">
              <div className="post-header">
                <div className="author-avatar">지</div>
                <div className="author-info">
                  <div className="author-name">지훈맘</div>
                  <div className="post-time">2일 전</div>
                </div>
                <div className="post-badge">전문가</div>
              </div>
              <div className="post-title">
                [전문가 칼럼] 아토피와 음식 알레르기의 관계
              </div>
              <div className="post-preview">
                안녕하세요, 소아청소년과 전문의입니다. 오늘은 많은 부모님들이 궁금해하시는 아토피와 음식 알레르기의 관계에 대해...
              </div>
              <div className="post-footer">
                <div className="post-stat">
                  <Heart size={16} />
                  <span>203</span>
                </div>
                <div className="post-stat">
                  <MessageCircle size={16} />
                  <span>45</span>
                </div>
              </div>
            </div>
          </div>

          <button className="floating-add-button">
            <Plus size={28} />
          </button>
        </div>
      )}

      {currentTab === 'insights' && (
        <div className="insights-content">
          <div className="insight-summary">
            <div className="summary-card">
              <div className="summary-value">7.2</div>
              <div className="summary-label">평균 심각도</div>
            </div>
            <div className="summary-card">
              <div className="summary-value">12</div>
              <div className="summary-label">기록 일수</div>
            </div>
            <div className="summary-card">
              <div className="summary-value">85%</div>
              <div className="summary-label">루틴 완수율</div>
            </div>
          </div>

          <div className="chart-card">
            <div className="chart-header">
              <h3 className="chart-title">증상 심각도 추이</h3>
              <span className="chart-period">최근 7일</span>
            </div>
            <div className="severity-chart">
              <div className="chart-bar" style={{height: '60%'}}>
                <span className="chart-label">월</span>
              </div>
              <div className="chart-bar" style={{height: '75%'}}>
                <span className="chart-label">화</span>
              </div>
              <div className="chart-bar" style={{height: '55%'}}>
                <span className="chart-label">수</span>
              </div>
              <div className="chart-bar" style={{height: '80%'}}>
                <span className="chart-label">목</span>
              </div>
              <div className="chart-bar" style={{height: '45%'}}>
                <span className="chart-label">금</span>
              </div>
              <div className="chart-bar" style={{height: '40%'}}>
                <span className="chart-label">토</span>
              </div>
              <div className="chart-bar" style={{height: '35%'}}>
                <span className="chart-label">일</span>
              </div>
            </div>
          </div>

          <h2 className="section-title">
            <TrendingUp size={24} />
            주요 트리거 분석
          </h2>
          <div className="correlation-list">
            <div className="correlation-item">
              <div className="correlation-icon">
                <Droplets size={24} color="#f97316" />
              </div>
              <div className="correlation-info">
                <div className="correlation-name">낮은 습도</div>
                <div className="correlation-impact">증상 악화와 높은 상관관계</div>
              </div>
              <div className="correlation-value">92%</div>
            </div>

            <div className="correlation-item">
              <div className="correlation-icon">
                <Apple size={24} color="#f97316" />
              </div>
              <div className="correlation-info">
                <div className="correlation-name">유제품 섭취</div>
                <div className="correlation-impact">섭취 후 12시간 내 증상 증가</div>
              </div>
              <div className="correlation-value">78%</div>
            </div>

            <div className="correlation-item">
              <div className="correlation-icon">
                <Wind size={24} color="#f97316" />
              </div>
              <div className="correlation-info">
                <div className="correlation-name">미세먼지 높음</div>
                <div className="correlation-impact">외출 후 가려움 증가</div>
              </div>
              <div className="correlation-value">65%</div>
            </div>
          </div>

          <div className="chart-card">
            <div className="chart-header">
              <h3 className="chart-title">치료 효과성</h3>
              <span className="chart-period">지난 30일</span>
            </div>
            <div className="routine-list">
              <div className="routine-item">
                <div className="routine-checkbox">💊</div>
                <div className="routine-text">
                  <div className="routine-title">스테로이드 연고</div>
                  <div className="routine-time">증상 개선 효과: 높음</div>
                </div>
                <Star size={20} color="#fbbf24" fill="#fbbf24" />
              </div>
              <div className="routine-item">
                <div className="routine-checkbox">🧴</div>
                <div className="routine-text">
                  <div className="routine-title">세라마이드 보습제</div>
                  <div className="routine-time">증상 개선 효과: 중간</div>
                </div>
                <Star size={20} color="#fbbf24" fill="#fbbf24" />
              </div>
            </div>
          </div>
        </div>
      )}

      {currentTab === 'shop' && (
        <div className="shop-content">
          <div className="hero-section" style={{marginBottom: '24px'}}>
            <h2 className="hero-title" style={{fontSize: '24px'}}>안심 스토어</h2>
            <p className="hero-subtitle">
              성분 검증된 제품만 엄선<br/>
              과대 마케팅 없는 합리적 가격
            </p>
          </div>

          <h2 className="section-title">
            <Award size={24} />
            이달의 추천 제품
          </h2>
          <div className="product-grid">
            <div className="product-card">
              <div className="product-image">🧴</div>
              <div className="product-info">
                <span className="product-badge">검증완료</span>
                <div className="product-name">세라마이드 베이비 로션</div>
                <div className="product-price">24,900원</div>
                <div className="product-rating">
                  <Star size={14} color="#fbbf24" fill="#fbbf24" />
                  <span>4.8 (234)</span>
                </div>
              </div>
            </div>

            <div className="product-card">
              <div className="product-image">🧼</div>
              <div className="product-info">
                <span className="product-badge">검증완료</span>
                <div className="product-name">저자극 클렌저</div>
                <div className="product-price">18,500원</div>
                <div className="product-rating">
                  <Star size={14} color="#fbbf24" fill="#fbbf24" />
                  <span>4.9 (512)</span>
                </div>
              </div>
            </div>

            <div className="product-card">
              <div className="product-image">🛁</div>
              <div className="product-info">
                <span className="product-badge">검증완료</span>
                <div className="product-name">저자극 입욕제</div>
                <div className="product-price">15,900원</div>
                <div className="product-rating">
                  <Star size={14} color="#fbbf24" fill="#fbbf24" />
                  <span>4.7 (189)</span>
                </div>
              </div>
            </div>

            <div className="product-card">
              <div className="product-image">👕</div>
              <div className="product-info">
                <span className="product-badge">검증완료</span>
                <div className="product-name">유기농 면 내의</div>
                <div className="product-price">32,000원</div>
                <div className="product-rating">
                  <Star size={14} color="#fbbf24" fill="#fbbf24" />
                  <span>4.6 (98)</span>
                </div>
              </div>
            </div>
          </div>

          <h2 className="section-title">
            <ShoppingBag size={24} />
            카테고리
          </h2>
          <div className="trigger-categories">
            <div className="trigger-card">
              <div className="trigger-icon">
                <ShoppingBag size={28} color="#667eea" />
              </div>
              <div className="trigger-name">보습 케어</div>
            </div>
            <div className="trigger-card">
              <div className="trigger-icon">
                <ShoppingBag size={28} color="#667eea" />
              </div>
              <div className="trigger-name">세정 제품</div>
            </div>
            <div className="trigger-card">
              <div className="trigger-icon">
                <ShoppingBag size={28} color="#667eea" />
              </div>
              <div className="trigger-name">의류/침구</div>
            </div>
            <div className="trigger-card">
              <div className="trigger-icon">
                <ShoppingBag size={28} color="#667eea" />
              </div>
              <div className="trigger-name">생활용품</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AtopyCareApp;
