import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

function App() {
  const initialSettings = {
    companyName: '',
    companyWebsite: '',
    businessDescription: '',
    products: '',
    blogContent: '',
    targetAudience: '',
    keywords: '',
    supervisor: '',
    otherSpecifications: '',
    structuredDataType: '',
    authorSchema: '',
    breadcrumbsEnabled: false,
    authorExperience: '',
    authorQualifications: '',
    externalLinks: '',
    authorSocialMedia: '',
    updateFrequency: '',
    freshnessImportant: false,
    headingStructure: '',
    faqEnabled: false,
    faqContent: '',
    parentArticleUrl: '',
    relatedArticles: '',
    articlePosition: '',
    contentLevel: '初心者向け',
    technicalTermsLevel: '低',
    explanationDetail: '標準',
    competitorUrls: '',
    chatgptCitation: '',
    perplexityCitation: '',
    differentiationPoints: '',
    imagesEnabled: false,
    videosEnabled: false,
    infographicsEnabled: false,
    imageAltTexts: '',
    ctaType: '',
    ctaDestination: '',
    contactFormUrl: '',
    productPageUrl: ''
  };

  const [settings, setSettings] = useState(() => {
    try {
      const savedSettings = localStorage.getItem('blogSettings');
      return savedSettings ? JSON.parse(savedSettings) : initialSettings;
    } catch (error) {
      console.warn('localStorageからの読み込みエラー:', error);
      return initialSettings;
    }
  });

  const [isSaved, setIsSaved] = useState(false);
  const [activeTab, setActiveTab] = useState('basic');
  const [showSuccess, setShowSuccess] = useState(false);
  const [progress, setProgress] = useState(0);
  const [particles, setParticles] = useState([]);

  // パーティクル生成
  useEffect(() => {
    const newParticles = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 4 + 2,
      duration: Math.random() * 20 + 10
    }));
    setParticles(newParticles);
  }, []);

  // プログレスバーの計算
  useEffect(() => {
    const filledFields = Object.values(settings).filter(
      value => value !== '' && value !== false
    ).length;
    const totalFields = Object.keys(settings).length;
    setProgress((filledFields / totalFields) * 100);
  }, [settings]);

  useEffect(() => {
    try {
      localStorage.setItem('blogSettings', JSON.stringify(settings));
    } catch (error) {
      console.warn('localStorageへの保存エラー:', error);
    }
  }, [settings]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setSettings(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    setIsSaved(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSaved(true);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const handleReset = () => {
    if (window.confirm('すべての設定をリセットしますか？')) {
      setSettings(initialSettings);
      localStorage.removeItem('blogSettings');
      setIsSaved(false);
    }
  };

  const handleExportJson = () => {
    const dataStr = JSON.stringify(settings, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'blog-settings.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handleImportJson = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        try {
          const importedSettings = JSON.parse(event.target.result);
          setSettings(importedSettings);
          setIsSaved(false);
          setShowSuccess(true);
          setTimeout(() => setShowSuccess(false), 3000);
        } catch (error) {
          alert('JSONファイルの読み込みに失敗しました。');
          console.error('JSON読み込みエラー:', error);
        }
      };
      reader.readAsText(file);
    }
  };

  // タブアニメーション設定
  const tabVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration: 0.5, ease: "easeOut" }
    },
    exit: { 
      opacity: 0, 
      y: -20,
      transition: { duration: 0.3 }
    }
  };

  const buttonVariants = {
    hover: { 
      scale: 1.05,
      boxShadow: "0 10px 30px rgba(0,0,0,0.3)",
      transition: { duration: 0.2 }
    },
    tap: { scale: 0.95 }
  };

  const inputVariants = {
    focus: { 
      scale: 1.02,
      borderColor: "#667eea",
      boxShadow: "0 0 20px rgba(102, 126, 234, 0.3)",
      transition: { duration: 0.2 }
    }
  };

  return (
    <div className="App">
      {/* バックグラウンドパーティクル */}
      <div className="particles">
        {particles.map(particle => (
          <motion.div
            key={particle.id}
            className="particle"
            style={{
              left: `${particle.x}%`,
              top: `${particle.y}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`,
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          />
        ))}
      </div>

      {/* 成功通知 */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            className="success-notification"
            initial={{ opacity: 0, y: -100, scale: 0.3 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5, transition: { duration: 0.2 } }}
            transition={{ type: "spring", stiffness: 500, damping: 25 }}
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 0.5 }}
            >
              ✓
            </motion.div>
            保存成功！
          </motion.div>
        )}
      </AnimatePresence>

      <motion.header 
        className="App-header"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.h1
          animate={{ 
            backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
          }}
          transition={{ duration: 5, repeat: Infinity, ease: "linear" }}
          style={{ backgroundSize: "200% 200%" }}
        >
          SEO・GEO・LLMO特化ブログ記事設定管理システム
        </motion.h1>
        <motion.p 
          className="subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          AIブログ記事作成のための初期設定を一元管理
        </motion.p>

        {/* プログレスバー */}
        <motion.div className="progress-container">
          <motion.div 
            className="progress-bar"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: "easeOut" }}
          />
          <motion.span 
            className="progress-text"
            key={progress}
            initial={{ scale: 1.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {Math.round(progress)}% 完了
          </motion.span>
        </motion.div>
      </motion.header>

      <motion.div 
        className="container"
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        {/* タブナビゲーション */}
        <div className="tabs">
          {[
            { id: 'basic', icon: '📋', label: '基本情報' },
            { id: 'technical', icon: '⚙️', label: '技術的SEO設定' },
            { id: 'content', icon: '📝', label: 'コンテンツ戦略' },
            { id: 'media', icon: '🎨', label: 'メディア・CTA' }
          ].map((tab, index) => (
            <motion.button
              key={tab.id}
              className={activeTab === tab.id ? 'tab active' : 'tab'}
              onClick={() => setActiveTab(tab.id)}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.95 }}
            >
              <motion.span
                animate={activeTab === tab.id ? { rotate: 360 } : {}}
                transition={{ duration: 0.5 }}
                style={{ display: 'inline-block', marginRight: '8px' }}
              >
                {tab.icon}
              </motion.span>
              {tab.label}
            </motion.button>
          ))}
        </div>

        <form onSubmit={handleSubmit}>
          <AnimatePresence mode="wait">
            {/* 基本情報タブ */}
            {activeTab === 'basic' && (
              <motion.div
                key="basic"
                className="tab-content"
                variants={tabVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <motion.h2
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  基本情報
                </motion.h2>
                
                <motion.div 
                  className="form-section"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <h3>1. 企業情報</h3>
                  
                  <div className="form-group">
                    <label htmlFor="companyName">企業名 *</label>
                    <motion.input
                      type="text"
                      id="companyName"
                      name="companyName"
                      value={settings.companyName}
                      onChange={handleChange}
                      required
                      placeholder="例: 株式会社サンプル"
                      whileFocus="focus"
                      variants={inputVariants}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="companyWebsite">企業HP *</label>
                    <motion.input
                      type="url"
                      id="companyWebsite"
                      name="companyWebsite"
                      value={settings.companyWebsite}
                      onChange={handleChange}
                      required
                      placeholder="https://example.com"
                      whileFocus="focus"
                      variants={inputVariants}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="businessDescription">事業内容 *</label>
                    <motion.textarea
                      id="businessDescription"
                      name="businessDescription"
                      value={settings.businessDescription}
                      onChange={handleChange}
                      required
                      rows="4"
                      placeholder="事業内容を詳しく記述してください"
                      whileFocus="focus"
                      variants={inputVariants}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="products">取扱商品 *</label>
                    <motion.textarea
                      id="products"
                      name="products"
                      value={settings.products}
                      onChange={handleChange}
                      required
                      rows="3"
                      placeholder="商品名を改行区切りで入力"
                      whileFocus="focus"
                      variants={inputVariants}
                    />
                  </div>
                </motion.div>

                <motion.div 
                  className="form-section"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <h3>2. ブログ記事情報</h3>
                  
                  <div className="form-group">
                    <label htmlFor="blogContent">ブログの内容 *</label>
                    <motion.textarea
                      id="blogContent"
                      name="blogContent"
                      value={settings.blogContent}
                      onChange={handleChange}
                      required
                      rows="4"
                      placeholder="ブログ記事で扱うテーマや内容"
                      whileFocus="focus"
                      variants={inputVariants}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="targetAudience">ターゲット *</label>
                    <motion.textarea
                      id="targetAudience"
                      name="targetAudience"
                      value={settings.targetAudience}
                      onChange={handleChange}
                      required
                      rows="3"
                      placeholder="例: 30代〜40代の経営者、マーケティング担当者"
                      whileFocus="focus"
                      variants={inputVariants}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="keywords">設定するキーワード *</label>
                    <motion.input
                      type="text"
                      id="keywords"
                      name="keywords"
                      value={settings.keywords}
                      onChange={handleChange}
                      required
                      placeholder="例: SEO対策, コンテンツマーケティング, LLMO"
                      whileFocus="focus"
                      variants={inputVariants}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="supervisor">監修者 *</label>
                    <motion.input
                      type="text"
                      id="supervisor"
                      name="supervisor"
                      value={settings.supervisor}
                      onChange={handleChange}
                      required
                      placeholder="監修者の氏名と肩書"
                      whileFocus="focus"
                      variants={inputVariants}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="otherSpecifications">その他指定事項</label>
                    <motion.textarea
                      id="otherSpecifications"
                      name="otherSpecifications"
                      value={settings.otherSpecifications}
                      onChange={handleChange}
                      rows="3"
                      placeholder="特別な要望や注意事項があれば記入"
                      whileFocus="focus"
                      variants={inputVariants}
                    />
                  </div>
                </motion.div>
              </motion.div>
            )}

            {/* 技術的SEO設定タブ */}
            {activeTab === 'technical' && (
              <motion.div
                key="technical"
                className="tab-content"
                variants={tabVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <motion.h2
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  技術的SEO設定
                </motion.h2>

                <motion.div 
                  className="form-section"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <h3>3. 構造化データの設定</h3>
                  
                  <div className="form-group">
                    <label htmlFor="structuredDataType">Schema.orgのタイプ *</label>
                    <motion.select
                      id="structuredDataType"
                      name="structuredDataType"
                      value={settings.structuredDataType}
                      onChange={handleChange}
                      required
                      whileFocus="focus"
                      variants={inputVariants}
                    >
                      <option value="">選択してください</option>
                      <option value="Article">Article</option>
                      <option value="BlogPosting">BlogPosting</option>
                      <option value="NewsArticle">NewsArticle</option>
                      <option value="FAQPage">FAQPage</option>
                      <option value="HowTo">HowTo</option>
                    </motion.select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="authorSchema">著者情報のスキーマ</label>
                    <motion.textarea
                      id="authorSchema"
                      name="authorSchema"
                      value={settings.authorSchema}
                      onChange={handleChange}
                      rows="3"
                      placeholder='例: {"@type": "Person", "name": "山田太郎"}'
                      whileFocus="focus"
                      variants={inputVariants}
                    />
                  </div>

                  <div className="form-group checkbox-group">
                    <motion.input
                      type="checkbox"
                      id="breadcrumbsEnabled"
                      name="breadcrumbsEnabled"
                      checked={settings.breadcrumbsEnabled}
                      onChange={handleChange}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                    />
                    <label htmlFor="breadcrumbsEnabled">パンくずリストの構造化データを設定</label>
                  </div>
                </motion.div>

                <motion.div 
                  className="form-section"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <h3>4. E-E-A-Tの証明要素</h3>
                  
                  <div className="form-group">
                    <label htmlFor="authorExperience">執筆者の経験・実績</label>
                    <motion.textarea
                      id="authorExperience"
                      name="authorExperience"
                      value={settings.authorExperience}
                      onChange={handleChange}
                      rows="3"
                      placeholder="執筆者の関連する経験や実績を記述"
                      whileFocus="focus"
                      variants={inputVariants}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="authorQualifications">専門性を示す資格・認証</label>
                    <motion.input
                      type="text"
                      id="authorQualifications"
                      name="authorQualifications"
                      value={settings.authorQualifications}
                      onChange={handleChange}
                      placeholder="例: SEO検定1級, Google Analytics認定資格"
                      whileFocus="focus"
                      variants={inputVariants}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="externalLinks">外部からの被リンクや引用元</label>
                    <motion.textarea
                      id="externalLinks"
                      name="externalLinks"
                      value={settings.externalLinks}
                      onChange={handleChange}
                      rows="2"
                      placeholder="権威性のある外部サイトのURL（改行区切り）"
                      whileFocus="focus"
                      variants={inputVariants}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="authorSocialMedia">著者のソーシャルメディアリンク</label>
                    <motion.input
                      type="text"
                      id="authorSocialMedia"
                      name="authorSocialMedia"
                      value={settings.authorSocialMedia}
                      onChange={handleChange}
                      placeholder="X(Twitter), LinkedIn等のURL"
                      whileFocus="focus"
                      variants={inputVariants}
                    />
                  </div>
                </motion.div>

                <motion.div 
                  className="form-section"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <h3>5. コンテンツ更新方針</h3>
                  
                  <div className="form-group">
                    <label htmlFor="updateFrequency">更新頻度</label>
                    <motion.select
                      id="updateFrequency"
                      name="updateFrequency"
                      value={settings.updateFrequency}
                      onChange={handleChange}
                      whileFocus="focus"
                      variants={inputVariants}
                    >
                      <option value="">選択してください</option>
                      <option value="weekly">週次</option>
                      <option value="monthly">月次</option>
                      <option value="quarterly">四半期ごと</option>
                      <option value="yearly">年次</option>
                      <option value="asNeeded">必要に応じて</option>
                    </motion.select>
                  </div>

                  <div className="form-group checkbox-group">
                    <motion.input
                      type="checkbox"
                      id="freshnessImportant"
                      name="freshnessImportant"
                      checked={settings.freshnessImportant}
                      onChange={handleChange}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                    />
                    <label htmlFor="freshnessImportant">情報の鮮度が重要なコンテンツ（QDF対応）</label>
                  </div>
                </motion.div>
              </motion.div>
            )}

            {/* コンテンツ戦略タブ */}
            {activeTab === 'content' && (
              <motion.div
                key="content"
                className="tab-content"
                variants={tabVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <motion.h2
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  コンテンツ戦略
                </motion.h2>

                <motion.div 
                  className="form-section"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <h3>6. 記事構造の設計</h3>
                  
                  <div className="form-group">
                    <label htmlFor="headingStructure">見出し構造の方針</label>
                    <motion.textarea
                      id="headingStructure"
                      name="headingStructure"
                      value={settings.headingStructure}
                      onChange={handleChange}
                      rows="3"
                      placeholder="各見出しに簡潔な結論(100〜200字)を配置する等の方針"
                      whileFocus="focus"
                      variants={inputVariants}
                    />
                  </div>

                  <div className="form-group checkbox-group">
                    <motion.input
                      type="checkbox"
                      id="faqEnabled"
                      name="faqEnabled"
                      checked={settings.faqEnabled}
                      onChange={handleChange}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                    />
                    <label htmlFor="faqEnabled">FAQセクションを含める</label>
                  </div>

                  <AnimatePresence>
                    {settings.faqEnabled && (
                      <motion.div 
                        className="form-group"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <label htmlFor="faqContent">FAQ内容</label>
                        <motion.textarea
                          id="faqContent"
                          name="faqContent"
                          value={settings.faqContent}
                          onChange={handleChange}
                          rows="4"
                          placeholder="Q&A形式で記述（改行区切り）"
                          whileFocus="focus"
                          variants={inputVariants}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                <motion.div 
                  className="form-section"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <h3>7. 内部リンク戦略</h3>
                  
                  <div className="form-group">
                    <label htmlFor="parentArticleUrl">親記事のURL</label>
                    <motion.input
                      type="url"
                      id="parentArticleUrl"
                      name="parentArticleUrl"
                      value={settings.parentArticleUrl}
                      onChange={handleChange}
                      placeholder="トピッククラスター構造の親記事"
                      whileFocus="focus"
                      variants={inputVariants}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="relatedArticles">関連記事URL</label>
                    <motion.textarea
                      id="relatedArticles"
                      name="relatedArticles"
                      value={settings.relatedArticles}
                      onChange={handleChange}
                      rows="3"
                      placeholder="関連記事のURL（改行区切り）"
                      whileFocus="focus"
                      variants={inputVariants}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="articlePosition">サイト全体での記事の位置づけ</label>
                    <motion.textarea
                      id="articlePosition"
                      name="articlePosition"
                      value={settings.articlePosition}
                      onChange={handleChange}
                      rows="2"
                      placeholder="例: 初心者向けガイドの入門編"
                      whileFocus="focus"
                      variants={inputVariants}
                    />
                  </div>
                </motion.div>

                <motion.div 
                  className="form-section"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                >
                  <h3>8. コンテンツの複雑度レベル</h3>
                  
                  <div className="form-group">
                    <label htmlFor="contentLevel">想定する読者レベル *</label>
                    <motion.select
                      id="contentLevel"
                      name="contentLevel"
                      value={settings.contentLevel}
                      onChange={handleChange}
                      required
                      whileFocus="focus"
                      variants={inputVariants}
                    >
                      <option value="初心者向け">初心者向け</option>
                      <option value="中級者向け">中級者向け</option>
                      <option value="上級者向け">上級者向け</option>
                    </motion.select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="technicalTermsLevel">専門用語の使用度合い</label>
                    <motion.select
                      id="technicalTermsLevel"
                      name="technicalTermsLevel"
                      value={settings.technicalTermsLevel}
                      onChange={handleChange}
                      whileFocus="focus"
                      variants={inputVariants}
                    >
                      <option value="低">低（専門用語を極力使わない）</option>
                      <option value="中">中（一般的な専門用語は使用）</option>
                      <option value="高">高（専門的な内容を詳細に）</option>
                    </motion.select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="explanationDetail">説明の詳細度</label>
                    <motion.select
                      id="explanationDetail"
                      name="explanationDetail"
                      value={settings.explanationDetail}
                      onChange={handleChange}
                      whileFocus="focus"
                      variants={inputVariants}
                    >
                      <option value="簡潔">簡潔（要点のみ）</option>
                      <option value="標準">標準（適度な説明）</option>
                      <option value="詳細">詳細（丁寧な解説）</option>
                    </motion.select>
                  </div>
                </motion.div>

                <motion.div 
                  className="form-section"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <h3>9. 競合分析情報</h3>
                  
                  <div className="form-group">
                    <label htmlFor="competitorUrls">競合記事のURL</label>
                    <motion.textarea
                      id="competitorUrls"
                      name="competitorUrls"
                      value={settings.competitorUrls}
                      onChange={handleChange}
                      rows="3"
                      placeholder="同じキーワードで上位表示されている記事（改行区切り）"
                      whileFocus="focus"
                      variants={inputVariants}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="chatgptCitation">ChatGPTでの引用状況</label>
                    <motion.input
                      type="text"
                      id="chatgptCitation"
                      name="chatgptCitation"
                      value={settings.chatgptCitation}
                      onChange={handleChange}
                      placeholder="調査結果を記入"
                      whileFocus="focus"
                      variants={inputVariants}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="perplexityCitation">Perplexityでの引用状況</label>
                    <motion.input
                      type="text"
                      id="perplexityCitation"
                      name="perplexityCitation"
                      value={settings.perplexityCitation}
                      onChange={handleChange}
                      placeholder="調査結果を記入"
                      whileFocus="focus"
                      variants={inputVariants}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="differentiationPoints">差別化ポイント</label>
                    <motion.textarea
                      id="differentiationPoints"
                      name="differentiationPoints"
                      value={settings.differentiationPoints}
                      onChange={handleChange}
                      rows="3"
                      placeholder="競合との差別化要素を記述"
                      whileFocus="focus"
                      variants={inputVariants}
                    />
                  </div>
                </motion.div>
              </motion.div>
            )}

            {/* メディア・CTAタブ */}
            {activeTab === 'media' && (
              <motion.div
                key="media"
                className="tab-content"
                variants={tabVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                <motion.h2
                  initial={{ x: -50, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  メディア・CTA設定
                </motion.h2>

                <motion.div 
                  className="form-section"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                >
                  <h3>10. メディア要素</h3>
                  
                  <div className="form-group checkbox-group">
                    <motion.input
                      type="checkbox"
                      id="imagesEnabled"
                      name="imagesEnabled"
                      checked={settings.imagesEnabled}
                      onChange={handleChange}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                    />
                    <label htmlFor="imagesEnabled">画像を使用</label>
                  </div>

                  <div className="form-group checkbox-group">
                    <motion.input
                      type="checkbox"
                      id="videosEnabled"
                      name="videosEnabled"
                      checked={settings.videosEnabled}
                      onChange={handleChange}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                    />
                    <label htmlFor="videosEnabled">動画を使用</label>
                  </div>

                  <div className="form-group checkbox-group">
                    <motion.input
                      type="checkbox"
                      id="infographicsEnabled"
                      name="infographicsEnabled"
                      checked={settings.infographicsEnabled}
                      onChange={handleChange}
                      whileHover={{ scale: 1.2 }}
                      whileTap={{ scale: 0.9 }}
                    />
                    <label htmlFor="infographicsEnabled">インフォグラフィックを使用</label>
                  </div>

                  <AnimatePresence>
                    {settings.imagesEnabled && (
                      <motion.div 
                        className="form-group"
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <label htmlFor="imageAltTexts">画像のalt属性指示</label>
                        <motion.textarea
                          id="imageAltTexts"
                          name="imageAltTexts"
                          value={settings.imageAltTexts}
                          onChange={handleChange}
                          rows="3"
                          placeholder="各画像に設定するalt属性の内容"
                          whileFocus="focus"
                          variants={inputVariants}
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                <motion.div 
                  className="form-section"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <h3>11. CTA(行動喚起)の設定</h3>
                  
                  <div className="form-group">
                    <label htmlFor="ctaType">CTAのタイプ</label>
                    <motion.select
                      id="ctaType"
                      name="ctaType"
                      value={settings.ctaType}
                      onChange={handleChange}
                      whileFocus="focus"
                      variants={inputVariants}
                    >
                      <option value="">選択してください</option>
                      <option value="contact">お問い合わせ</option>
                      <option value="download">資料請求・ダウンロード</option>
                      <option value="product">商品ページ</option>
                      <option value="consultation">無料相談</option>
                      <option value="trial">無料トライアル</option>
                      <option value="newsletter">ニュースレター登録</option>
                    </motion.select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="ctaDestination">記事末尾での誘導先</label>
                    <motion.input
                      type="text"
                      id="ctaDestination"
                      name="ctaDestination"
                      value={settings.ctaDestination}
                      onChange={handleChange}
                      placeholder="誘導先のページ名やURL"
                      whileFocus="focus"
                      variants={inputVariants}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contactFormUrl">問い合わせフォームURL</label>
                    <motion.input
                      type="url"
                      id="contactFormUrl"
                      name="contactFormUrl"
                      value={settings.contactFormUrl}
                      onChange={handleChange}
                      placeholder="https://example.com/contact"
                      whileFocus="focus"
                      variants={inputVariants}
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="productPageUrl">商品ページURL</label>
                    <motion.input
                      type="url"
                      id="productPageUrl"
                      name="productPageUrl"
                      value={settings.productPageUrl}
                      onChange={handleChange}
                      placeholder="https://example.com/products"
                      whileFocus="focus"
                      variants={inputVariants}
                    />
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* フォームアクション */}
          <motion.div 
            className="form-actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <motion.button 
              type="button" 
              onClick={handleReset} 
              className="btn-reset"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              🔄 すべてリセット
            </motion.button>
            <motion.button 
              type="button" 
              onClick={handleExportJson} 
              className="btn-export"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              📥 JSON出力
            </motion.button>
            <motion.label 
              htmlFor="importJson" 
              className="btn-import"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              📤 JSON読み込み
              <input
                type="file"
                id="importJson"
                accept=".json"
                onChange={handleImportJson}
                style={{ display: 'none' }}
              />
            </motion.label>
            <motion.button 
              type="submit" 
              className="btn-submit"
              variants={buttonVariants}
              whileHover="hover"
              whileTap="tap"
            >
              {isSaved ? '✓ 保存済み' : '💾 設定を保存'}
            </motion.button>
          </motion.div>
        </form>

        {/* 設定プレビュー */}
        <motion.div 
          className="preview-section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <motion.h2
            animate={{ 
              textShadow: [
                "0 0 10px rgba(104, 211, 145, 0.5)",
                "0 0 20px rgba(104, 211, 145, 0.8)",
                "0 0 10px rgba(104, 211, 145, 0.5)"
              ]
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            現在の設定プレビュー
          </motion.h2>
          <motion.pre 
            className="settings-preview"
            initial={{ scale: 0.95 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.3 }}
          >
            {JSON.stringify(settings, null, 2)}
          </motion.pre>
        </motion.div>
      </motion.div>
    </div>
  );
}

export default App;
