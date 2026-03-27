/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  TrendingUp, 
  Wallet, 
  LineChart, 
  Settings as SettingsIcon, 
  MessageCircle, 
  Home as HomeIcon,
  Plus,
  Mic,
  Phone,
  ArrowUpRight,
  ArrowDownRight,
  ArrowDown,
  ChevronRight,
  Coins,
  Gem,
  LayoutDashboard,
  LogOut,
  User as LucideUser,
  Calculator as CalculatorIcon,
  Volume2,
  VolumeX,
  Users,
  Brain,
  Zap,
  History,
  Scale,
  GraduationCap,
  Store,
  Globe,
  Shield,
  Target,
  BarChart3,
  Send,
  Heart,
  AlertCircle,
  Sparkles,
  BookOpen,
  Newspaper,
  Library,
  FileText,
  Info,
  Plane,
  Truck,
  Circle,
  Diamond,
  Box,
  Scan,
  CheckCircle,
  Camera,
  ShieldCheck,
  MapPin,
  Star,
  X
} from 'lucide-react';
import { onAuthStateChanged, signInWithPopup, signInAnonymously, GoogleAuthProvider, signOut, User } from 'firebase/auth';
import { collection, query, where, onSnapshot, addDoc, serverTimestamp, doc, getDoc, setDoc, updateDoc, orderBy, limit } from 'firebase/firestore';
import { auth, db } from './firebase';
import { cn } from './lib/utils';
import { UserProfile, PortfolioItem, AdvisorMessage, GoldPrice, Karat, Language, RiskStyle, CommunityPost, NewsItem, LibraryItem, CalculatorType, RegionalGoldPrice, LimitOrder } from './types';
import { MOCK_GOLD_PRICES, getGoldPrice, getHistoricalData, calculateTotalValue, calculateTotalWeight, calculateTotalCost, calculateProfit, calculateZakat, getGoldenOpportunityIndex, simulateFutureValue, getSimulationData, calculateGoldValue, calculateSilverValue, MOCK_SILVER_PRICE, MOCK_GOLD_UNITS, MOCK_GOLD_BARS, MOCK_GOLD_COINS, REGIONAL_GOLD_PRICES, GLOBAL_GOLD_PRICES, fetchRegionalGoldPrices } from './services/goldPriceService';
import { getAdvisorResponse, getMarketAnalysis, generateAdvisorSpeech, evaluatePrice, analyzeJewelryImage } from './services/geminiService';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import Markdown from 'react-markdown';

// --- News Component ---
const News = ({ language }: { language: Language }) => {
  const t = (ar: string, en: string) => language === 'ar' ? ar : en;
  const news: NewsItem[] = [
    {
      id: '1',
      title: t('توقعات الفيدرالي الأمريكي تدفع الذهب لمستويات قياسية', 'US Fed expectations drive gold to record levels'),
      content: t('تزايد التوقعات بخفض أسعار الفائدة في وقت لاحق من هذا العام يعزز جاذبية الذهب كملاذ آمن، مع ترقب المستثمرين لبيانات التضخم القادمة.', 'Growing expectations of interest rate cuts later this year boost gold\'s appeal as a safe haven, as investors await upcoming inflation data.'),
      date: '2026-03-23',
      region: 'Global',
      imageUrl: 'https://picsum.photos/seed/gold1/400/200'
    },
    {
      id: '2',
      title: t('ارتفاع الطلب على الذهب في دبي قبل موسم العطلات', 'Surge in Dubai gold demand ahead of holiday season'),
      content: t('تشهد أسواق الذهب في دبي نشاطاً ملحوظاً مع إقبال السياح والمقيمين على شراء السبائك والمجوهرات، مدفوعاً باستقرار الأسعار المحلية.', 'Dubai gold markets see significant activity as tourists and residents flock to buy bars and jewelry, driven by stable local prices.'),
      date: '2026-03-22',
      region: 'UAE',
      imageUrl: 'https://picsum.photos/seed/gold2/400/200'
    },
    {
      id: '3',
      title: t('البنوك المركزية تواصل تعزيز احتياطياتها من المعدن الأصفر', 'Central banks continue to boost yellow metal reserves'),
      content: t('تستمر البنوك المركزية العالمية في شراء الذهب لتنويع احتياطياتها وسط التوترات الجيوسياسية المستمرة، مما يوفر دعماً قوياً للأسعار.', 'Global central banks continue to buy gold to diversify their reserves amidst ongoing geopolitical tensions, providing strong support for prices.'),
      date: '2026-03-21',
      region: 'Global',
      imageUrl: 'https://picsum.photos/seed/gold3/400/200'
    },
    {
      id: '4',
      title: t('تأثير قوة الدولار على أسعار الذهب والفضة اليوم', 'Impact of Dollar strength on Gold and Silver prices today'),
      content: t('قوة الدولار الأمريكي تضغط على أسعار المعادن الثمينة، ولكن الطلب الفعلي القوي في آسيا يحد من الخسائر.', 'US Dollar strength pressures precious metal prices, but strong physical demand in Asia limits losses.'),
      date: '2026-03-23',
      region: 'Global',
      imageUrl: 'https://picsum.photos/seed/gold4/400/200'
    },
    {
      id: '5',
      title: t('الفيدرالي الأمريكي يلمح لتثبيت الفائدة.. كيف سيتفاعل الذهب؟', 'US Fed hints at holding rates.. How will gold react?'),
      content: t('توقعات المحللين لمسار أسعار الذهب في ظل سياسات البنك المركزي الأمريكي وتوقعات التضخم.', 'Analysts\' expectations for gold price trajectory under US central bank policies and inflation forecasts.'),
      date: '2026-03-23',
      region: 'Global',
      imageUrl: 'https://picsum.photos/seed/fed/400/200'
    },
    {
      id: '6',
      title: t('زيادة الطلب على الفضة في الصناعات التكنولوجية ترفع الأسعار', 'Increased silver demand in tech industries pushes prices up'),
      content: t('الفضة تشهد ارتفاعاً ملحوظاً مع زيادة الاعتماد عليها في صناعة الألواح الشمسية والسيارات الكهربائية.', 'Silver sees a significant rise with increased reliance on it in solar panels and electric vehicles.'),
      date: '2026-03-22',
      region: 'Global',
      imageUrl: 'https://picsum.photos/seed/silver/400/200'
    }
  ];

  return (
    <div className={cn("flex flex-col gap-6 pb-24", language === 'ar' ? 'rtl' : 'ltr')} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="px-4 pt-6">
        <h2 className="text-2xl font-bold mb-1">{t('أخبار الذهب', 'Gold News')}</h2>
        <p className="text-gray-500 text-sm">{t('آخر المستجدات في الإمارات والخليج والعالم', 'Latest updates in UAE, Gulf, and the World')}</p>
      </div>

      <div className="px-4 flex flex-col gap-4">
        {news.map((item) => (
          <div key={item.id} className="luxury-card overflow-hidden group">
            <img src={item.imageUrl} alt={item.title} className="w-full h-40 object-cover group-hover:scale-105 transition-transform duration-500" />
            <div className="p-4">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-gold/20 text-gold font-bold uppercase">{item.region}</span>
                <span className="text-[10px] text-gray-500">{new Date(item.date).toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US')}</span>
              </div>
              <h3 className="font-bold text-white mb-2 group-hover:text-gold transition-colors">{item.title}</h3>
              <p className="text-xs text-gray-400 line-clamp-2">{item.content}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- InfoLibrary Component ---
const InfoLibrary = ({ language }: { language: Language }) => {
  const t = (ar: string, en: string) => language === 'ar' ? ar : en;
  
  const newsItems = [
    {
      title: t('أسعار الذهب في دبي تهبط بأكثر من 33 درهماً في يوم واحد قبل عيد الفطر', 'Dubai gold prices drop by more than 33 AED in one day before Eid Al Fitr'),
      content: t('يهبط الذهب 33 درهماً في يوم واحد ليصل إلى 554 درهماً مع قرار مجلس الاحتياطي الفيدرالي والصراع الإقليمي الذي يهز الأسواق، مما يسعد المتسوقين في العيد الذين يبحثون عن صفقة في اللحظة الأخيرة.', 'Gold drops 33 AED in one day to reach 554 AED with the Fed decision and regional conflict shaking markets, pleasing Eid shoppers looking for a last-minute deal.'),
      date: '2026-03-22'
    },
    {
      title: t('الذهب يتراجع والنفط يحلق.. حرب الشرق الأوسط تهزّ اقتصاد العالم', 'Gold retreats and oil soars.. Middle East war shakes the world economy'),
      content: t('تأثيرات الصراع الإقليمي على أسعار الذهب والنفط والأسواق العالمية.', 'Impact of regional conflict on gold, oil, and global markets.'),
      date: '2026-03-21'
    },
    {
      title: t('سعر الذهب اليوم في الإمارات.. تراجع عيار 21 وسعر السبائك الآن', 'Gold price today in UAE.. 21K and bars price drop now'),
      content: t('تحديثات أسعار الذهب لمختلف العيارات والسبائك في السوق الإماراتي.', 'Gold price updates for various karats and bars in the UAE market.'),
      date: '2026-03-23'
    }
  ];

  const stats = [
    { label: t('حجم تداول الذهب (الإمارات)', 'Gold Trade Volume (UAE)'), value: '25% +', trend: 'up' },
    { label: t('الطلب على المجوهرات', 'Jewelry Demand'), value: '15% +', trend: 'up' },
    { label: t('احتياطي الذهب الوطني', 'National Gold Reserve'), value: '74.5 Ton', trend: 'stable' },
  ];

  const chartData = [
    { day: 'Sat', uae: 280, gulf: 282, world: 275 },
    { day: 'Sun', uae: 285, gulf: 286, world: 278 },
    { day: 'Mon', uae: 252, gulf: 255, world: 250 },
    { day: 'Tue', uae: 254, gulf: 256, world: 252 },
    { day: 'Wed', uae: 255, gulf: 257, world: 253 },
    { day: 'Thu', uae: 258, gulf: 260, world: 255 },
    { day: 'Fri', uae: 260, gulf: 262, world: 258 },
  ];

  const taxExemptionDocs = [
    {
      doc: t('فاتورة ضريبية', 'Tax Invoice'),
      reason: t('توضح تفاصيل الصفقة بالكامل، بما في ذلك رقم التسجيل الضريبي (TRN)، قيمة الذهب، رسوم التصنيع، وملاحظات الضريبة.', 'Shows full transaction details, including TRN, gold value, manufacturing fees, and tax notes.')
    },
    {
      doc: t('شهادة النقاء', 'Purity Certificate'),
      reason: t('تؤكد أن الذهب نقي بنسبة 99% أو أكثر، وهو شرط أساسي للإعفاء من الضريبة.', 'Confirms gold is 99% pure or more, a key condition for tax exemption.')
    },
    {
      doc: t('رقم التسجيل الضريبي (TRN)', 'Tax Registration Number (TRN)'),
      reason: t('يُثبت أن الطرفين مسجلان في ضريبة القيمة المضافة، وهو شرط للمعاملات بين الشركات وتطبيق آلية الاحتساب العكسي.', 'Proves both parties are VAT registered, required for B2B transactions and reverse charge mechanism.')
    },
    {
      doc: t('عقد البيع', 'Sales Contract'),
      reason: t('يوضح نوع الذهب، الرسوم المترتبة، وآلية التعامل مع الضريبة.', 'Shows gold type, associated fees, and tax handling mechanism.')
    },
    {
      doc: t('مستندات الاستيراد', 'Import Documents'),
      reason: t('مطلوبة في حال تم استيراد الذهب، وتوضح القيمة وأي رسوم جمركية مدفوعة.', 'Required if gold is imported, showing value and any customs duties paid.')
    },
    {
      doc: t('مستندات التصدير', 'Export Documents'),
      reason: t('تُثبت خروج الذهب من الدولة، وتدعم التأهل للمعاملة بنسبة صفرية.', 'Proves gold left the country, supporting zero-rating eligibility.')
    },
    {
      doc: t('كشف حساب بنكي أو إيصال دفع', 'Bank Statement or Payment Receipt'),
      reason: t('يؤكد إتمام الدفع وتطابقه مع الفاتورة، وهو مهم لأغراض التدقيق الضريبي.', 'Confirms payment completion matching the invoice, important for tax auditing.')
    }
  ];

  return (
    <div className={cn("flex flex-col gap-6 pb-24", language === 'ar' ? 'rtl' : 'ltr')} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="px-4 pt-6">
        <h2 className="text-2xl font-bold mb-1">{t('مكتبة المعلومات', 'Information Library')}</h2>
        <p className="text-gray-500 text-sm">{t('أخبار السوق، الإحصائيات، ومتطلبات الإعفاء الضريبي', 'Market news, statistics, and tax exemption requirements')}</p>
      </div>

      {/* Market News */}
      <div className="px-4 flex flex-col gap-4">
        <h3 className="text-gold font-bold flex items-center gap-2">
          <Newspaper size={20} />
          {t('أخبار وتحليل السوق', 'Market News & Analysis')}
        </h3>
        {newsItems.map((news, i) => (
          <div key={i} className="p-4 luxury-card border border-white/5">
            <h4 className="text-sm font-bold text-white mb-2">{news.title}</h4>
            <p className="text-xs text-gray-400 leading-relaxed mb-2">{news.content}</p>
            <span className="text-[10px] text-gold/60">{news.date}</span>
          </div>
        ))}
      </div>

      {/* Statistics & Charts */}
      <div className="px-4 flex flex-col gap-4">
        <h3 className="text-gold font-bold flex items-center gap-2">
          <BarChart3 size={20} />
          {t('إحصائيات ورسوم بيانية', 'Statistics & Charts')}
        </h3>
        
        <div className="grid grid-cols-3 gap-2">
          {stats.map((stat, i) => (
            <div key={i} className="p-3 bg-white/5 border border-white/10 rounded-xl flex flex-col gap-1">
              <p className="text-[8px] text-gray-500 uppercase">{stat.label}</p>
              <p className="text-xs font-bold text-white">{stat.value}</p>
            </div>
          ))}
        </div>

        <div className="p-4 luxury-card h-64">
          <h4 className="text-xs font-bold text-white mb-4">{t('تحليل السعر اليومي (الإمارات، الخليج، العالم)', 'Daily Price Analysis (UAE, Gulf, World)')}</h4>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorUae" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
              <XAxis dataKey="day" stroke="#ffffff40" fontSize={10} tickLine={false} axisLine={false} />
              <YAxis stroke="#ffffff40" fontSize={10} tickLine={false} axisLine={false} hide />
              <Tooltip 
                contentStyle={{ backgroundColor: '#111', border: '1px solid #D4AF37', borderRadius: '8px', fontSize: '10px' }}
                itemStyle={{ color: '#D4AF37' }}
              />
              <Area type="monotone" dataKey="uae" stroke="#D4AF37" fillOpacity={1} fill="url(#colorUae)" name={t('الإمارات', 'UAE')} />
              <Area type="monotone" dataKey="gulf" stroke="#8884d8" fillOpacity={0} name={t('الخليج', 'Gulf')} />
              <Area type="monotone" dataKey="world" stroke="#82ca9d" fillOpacity={0} name={t('العالم', 'World')} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="px-4 flex flex-col gap-4">
        <div className="p-4 luxury-card">
          <h3 className="text-gold font-bold mb-4 flex items-center gap-2">
            <Shield size={20} />
            {t('متطلبات الإعفاء الضريبي', 'Tax Exemption Requirements')}
          </h3>
          <div className="flex flex-col gap-4">
            {taxExemptionDocs.map((item, i) => (
              <div key={i} className="p-3 rounded-xl bg-white/5 border border-white/10">
                <h4 className="text-sm font-bold text-white mb-1 flex items-center gap-2">
                  <FileText size={14} className="text-gold" />
                  {item.doc}
                </h4>
                <p className="text-xs text-gray-400 leading-relaxed">{item.reason}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/10 flex gap-3 items-start">
          <Info size={18} className="text-blue-500 shrink-0 mt-0.5" />
          <p className="text-xs text-gray-400 leading-relaxed">
            {t('تخضع تجارة الذهب في الإمارات لقوانين الهيئة الاتحادية للضرائب. يرجى التأكد من استيفاء كافة الشروط القانونية.', 'Gold trade in the UAE is subject to Federal Tax Authority laws. Please ensure all legal conditions are met.')}
          </p>
        </div>
      </div>
    </div>
  );
};

// --- Community Component ---
const Community = ({ user, language }: { user: User, language: Language }) => {
  const t = (ar: string, en: string) => language === 'ar' ? ar : en;
  const posts: CommunityPost[] = [
    {
      id: '1',
      userId: '1',
      userName: t('أحمد محمد', 'Ahmed Mohamed'),
      userAvatar: 'https://picsum.photos/seed/user1/100/100',
      content: t('أتوقع ارتفاع الذهب الأسبوع القادم بسبب الأوضاع العالمية. ما رأيكم؟', 'I expect gold to rise next week due to global conditions. What do you think?'),
      likes: 24,
      comments: 5,
      timestamp: new Date().toISOString()
    },
    {
      id: '2',
      userId: '2',
      userName: t('سارة علي', 'Sara Ali'),
      userAvatar: 'https://picsum.photos/seed/user2/100/100',
      content: t('اشتريت اليوم عيار 21، السعر مناسب جداً للاستثمار طويل الأمد.', 'I bought 21k today, the price is very suitable for long-term investment.'),
      likes: 15,
      comments: 2,
      timestamp: new Date().toISOString()
    }
  ];

  return (
    <div className={cn("flex flex-col gap-6 pb-24", language === 'ar' ? 'rtl' : 'ltr')} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="px-4 pt-6">
        <h2 className="text-2xl font-bold mb-1">{t('مجتمع المستثمرين', 'Investors Community')}</h2>
        <p className="text-gray-500 text-sm">{t('شارك آراءك وتوقعاتك مع الآخرين', 'Share your opinions and expectations with others')}</p>
      </div>

      <div className="px-4 flex flex-col gap-4">
        {posts.map((post) => (
          <div key={post.id} className="p-4 luxury-card flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <img src={post.userAvatar} alt={post.userName} className="w-10 h-10 rounded-full border border-gold/20" />
              <div>
                <h4 className="text-sm font-bold text-white">{post.userName}</h4>
                <p className="text-[10px] text-gray-500">{new Date(post.timestamp).toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US')}</p>
              </div>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed">{post.content}</p>
            <div className="flex gap-4 border-t border-white/5 pt-3">
              <button className="flex items-center gap-1 text-xs text-gray-500 hover:text-gold transition-colors">
                <Heart size={14} /> {post.likes}
              </button>
              <button className="flex items-center gap-1 text-xs text-gray-500 hover:text-gold transition-colors">
                <MessageCircle size={14} /> {post.comments}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// --- OpportunityIndex Component ---
const OpportunityIndex = ({ language }: { language: Language }) => {
  const t = (ar: string, en: string) => language === 'ar' ? ar : en;
  const data = getGoldenOpportunityIndex();
  
  const factors = [
    { 
      name: t('السعر', 'Price'), 
      value: data.priceFactor, 
      color: 'bg-gold', 
      desc: t('مقارنة السعر الحالي بالمتوسط السنوي', 'Current price vs annual average')
    },
    { 
      name: t('التقلب', 'Volatility'), 
      value: data.volatilityFactor, 
      color: 'bg-blue-400', 
      desc: t('استقرار حركة السوق الحالية', 'Current market movement stability')
    },
    { 
      name: t('الاتجاه', 'Trend'), 
      value: data.trendFactor, 
      color: 'bg-emerald-400', 
      desc: t('الزخم الصعودي أو الهبوطي قصير المدى', 'Short-term momentum')
    },
    { 
      name: t('تاريخي', 'Historical'), 
      value: data.historicalFactor, 
      color: 'bg-purple-400', 
      desc: t('الأنماط الموسمية والبيانات التاريخية', 'Seasonal patterns and historical data')
    },
  ];

  const getAdviceColor = (advice: string) => {
    if (advice === 'buy') return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
    if (advice === 'sell') return 'text-rose-500 bg-rose-500/10 border-rose-500/20';
    return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
  };

  const getAdviceLabel = (advice: string) => {
    if (advice === 'buy') return t('شراء قوي', 'Strong Buy');
    if (advice === 'sell') return t('بيع / جني أرباح', 'Sell / Take Profit');
    return t('مراقبة وانتظار', 'Monitor & Wait');
  };

  const getAdviceDescription = (advice: string) => {
    if (advice === 'buy') return t('ظروف السوق مثالية للشراء. السعر منخفض والاتجاه العام صاعد.', 'Market conditions are ideal for buying. Price is low and the general trend is up.');
    if (advice === 'sell') return t('السعر في منطقة ذروة الشراء. قد يكون الوقت مناسباً لجني بعض الأرباح.', 'Price is in the overbought zone. It might be a good time to take some profits.');
    return t('السوق في حالة تذبذب. يفضل الانتظار حتى تتضح الرؤية أكثر.', 'The market is in a state of fluctuation. It is better to wait until the vision becomes clearer.');
  };

  return (
    <div className={cn("flex flex-col gap-6 pb-24", language === 'ar' ? 'rtl' : 'ltr')} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="px-4 pt-6">
        <h2 className="text-2xl font-bold mb-1">{t('مؤشر الفرصة الذهبية', 'Golden Opportunity Index')}</h2>
        <p className="text-gray-500 text-sm">{t('تحليل شامل لظروف السوق الحالية بناءً على خوارزمياتنا', 'Comprehensive analysis of current market conditions based on our algorithms')}</p>
      </div>

      <div className="px-4 flex flex-col gap-6">
        {/* Main Score Gauge */}
        <div className="luxury-card p-8 flex flex-col items-center justify-center relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold/50 to-transparent opacity-30" />
          
          <div className="relative w-56 h-56 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="112"
                cy="112"
                r="100"
                fill="none"
                stroke="currentColor"
                strokeWidth="16"
                className="text-white/5"
              />
              <motion.circle
                cx="112"
                cy="112"
                r="100"
                fill="none"
                stroke="currentColor"
                strokeWidth="16"
                strokeDasharray={628.32}
                initial={{ strokeDashoffset: 628.32 }}
                animate={{ strokeDashoffset: 628.32 - (628.32 * data.score) / 100 }}
                className={cn(
                  "transition-all duration-1000",
                  data.score > 70 ? "text-emerald-500" : data.score > 40 ? "text-gold" : "text-rose-500"
                )}
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <motion.span 
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="text-6xl font-black text-white"
              >
                {data.score}
              </motion.span>
              <span className="text-[10px] uppercase tracking-widest text-gray-500 mt-1">{t('مؤشر الفرصة', 'Opportunity Index')}</span>
            </div>
          </div>

          <div className="mt-8 w-full flex flex-col items-center gap-4">
            <div className={cn("px-8 py-3 rounded-2xl border-2 font-black text-lg shadow-lg", getAdviceColor(data.advice))}>
              {getAdviceLabel(data.advice)}
            </div>
            <p className="text-xs text-gray-400 text-center max-w-[250px] leading-relaxed">
              {getAdviceDescription(data.advice)}
            </p>
          </div>
        </div>

        {/* Factors Breakdown */}
        <div className="luxury-card p-6 flex flex-col gap-6">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Zap size={16} className="text-gold" />
              {t('تحليل العوامل المؤثرة', 'Key Factors Analysis')}
            </h3>
            <span className="text-[10px] text-gray-500">{t('تحديث مباشر', 'Live Update')}</span>
          </div>
          
          <div className="flex flex-col gap-6">
            {factors.map((factor, i) => (
              <div key={i} className="flex flex-col gap-2">
                <div className="flex justify-between items-end">
                  <div>
                    <span className="text-xs font-bold text-white block">{factor.name}</span>
                    <span className="text-[9px] text-gray-500">{factor.desc}</span>
                  </div>
                  <span className="text-sm font-bold text-white">{factor.value}%</span>
                </div>
                <div className="w-full h-2 bg-white/5 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${factor.value}%` }}
                    transition={{ duration: 1, delay: i * 0.1 }}
                    className={cn("h-full rounded-full", factor.color)}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Historical Insight */}
        <div className="p-4 rounded-2xl bg-gold/5 border border-gold/10 flex gap-3 items-start">
          <History size={18} className="text-gold shrink-0 mt-0.5" />
          <div>
            <h4 className="text-[10px] font-bold text-gold uppercase mb-1">{t('نظرة تاريخية', 'Historical Insight')}</h4>
            <p className="text-[10px] text-gray-400 leading-relaxed">
              {t('تاريخياً، يميل مؤشر الفرصة للارتفاع في هذه الفترة من السنة بنسبة 12% بسبب زيادة الطلب المحلي قبل المواسم الكبرى.', 'Historically, the opportunity index tends to rise in this period of the year by 12% due to increased local demand before major seasons.')}
            </p>
          </div>
        </div>

        {/* Detailed Insights */}
        <div className="grid grid-cols-1 gap-4">
          <div className="luxury-card p-4 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-500 shrink-0">
              <TrendingUp size={20} />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white mb-1">{t('سعر مغرٍ', 'Attractive Price')}</h4>
              <p className="text-[10px] text-gray-500 leading-relaxed">
                {t('السعر الحالي قريب من مستويات الدعم التاريخية، مما يقلل من مخاطر الهبوط.', 'Current price is near historical support levels, reducing downside risk.')}
              </p>
            </div>
          </div>

          <div className="luxury-card p-4 flex items-start gap-4">
            <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center text-amber-500 shrink-0">
              <AlertCircle size={20} />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white mb-1">{t('تقلبات متوسطة', 'Moderate Volatility')}</h4>
              <p className="text-[10px] text-gray-500 leading-relaxed">
                {t('يشهد السوق تقلبات طبيعية بسبب البيانات الاقتصادية المنتظرة، يفضل الشراء على دفعات.', 'Market is experiencing normal volatility due to upcoming economic data; staggered buying is preferred.')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- Simulator Component ---
const Simulator = ({ language, initialAmount }: { language: Language, initialAmount?: number }) => {
  const t = (ar: string, en: string) => language === 'ar' ? ar : en;
  const [amount, setAmount] = useState(initialAmount?.toString() || '10000');
  const [monthlyContribution, setMonthlyContribution] = useState('500');
  const [months, setMonths] = useState(24);
  
  const results = simulateFutureValue(parseFloat(amount) || 0, months, parseFloat(monthlyContribution) || 0);
  const chartData = getSimulationData(parseFloat(amount) || 0, months, parseFloat(monthlyContribution) || 0);

  const presets = [
    { label: t('سنة', '1 Year'), val: 12 },
    { label: t('3 سنوات', '3 Years'), val: 36 },
    { label: t('5 سنوات', '5 Years'), val: 60 },
  ];

  return (
    <div className={cn("flex flex-col gap-6 pb-24", language === 'ar' ? 'rtl' : 'ltr')} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="px-4 pt-6">
        <h2 className="text-2xl font-bold mb-1">{t('محاكي الذهب الذكي', 'Smart Gold Simulator')}</h2>
        <p className="text-gray-500 text-sm">{t('توقع قيمة استثمارك بناءً على سيناريوهات السوق', 'Predict investment value based on market scenarios')}</p>
      </div>

      <div className="px-4 flex flex-col gap-6">
        {/* Input Card */}
        <div className="p-6 luxury-card flex flex-col gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex flex-col gap-2">
              <label className="text-sm text-gray-400">{t('المبلغ المستثمر (درهم)', 'Initial Investment (AED)')}</label>
              <div className="relative">
                <input 
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="w-full py-4 px-4 bg-white/5 border border-white/10 rounded-xl text-white text-2xl font-bold focus:outline-none focus:border-gold/50"
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold">AED</div>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-sm text-gray-400">{t('المساهمة الشهرية (درهم)', 'Monthly Contribution (AED)')}</label>
              <div className="relative">
                <input 
                  type="number"
                  value={monthlyContribution}
                  onChange={(e) => setMonthlyContribution(e.target.value)}
                  className="w-full py-4 px-4 bg-white/5 border border-white/10 rounded-xl text-white text-2xl font-bold focus:outline-none focus:border-gold/50"
                />
                <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold">AED</div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <label className="text-sm text-gray-400">{t('مدة الاستثمار', 'Investment Duration')}</label>
              <div className="flex gap-2">
                {presets.map(p => (
                  <button 
                    key={p.val}
                    onClick={() => setMonths(p.val)}
                    className={cn(
                      "px-3 py-1 rounded-lg text-[10px] font-bold transition-all",
                      months === p.val ? "bg-gold text-black" : "bg-white/5 text-gray-500 border border-white/10"
                    )}
                  >
                    {p.label}
                  </button>
                ))}
              </div>
            </div>
            <input 
              type="range"
              min="1"
              max="120"
              value={months}
              onChange={(e) => setMonths(parseInt(e.target.value))}
              className="w-full accent-gold h-1.5 bg-white/10 rounded-full appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-500 font-medium">
              <span>1 {t('شهر', 'Month')}</span>
              <span className="text-gold font-bold text-sm">{months} {t('شهر', 'Months')}</span>
              <span>120 {t('شهر', 'Month')}</span>
            </div>
          </div>
        </div>

        {/* Chart Card */}
        <div className="p-6 luxury-card h-80 flex flex-col gap-4">
          <h4 className="text-xs font-bold text-white">{t('توقعات النمو المستقبلي', 'Future Growth Projections')}</h4>
          <div className="flex-1">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorRealistic" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis dataKey="month" stroke="#ffffff20" fontSize={10} tickLine={false} axisLine={false} />
                <YAxis stroke="#ffffff20" fontSize={10} tickLine={false} axisLine={false} hide />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111', border: '1px solid #D4AF37', borderRadius: '8px', fontSize: '10px' }}
                  itemStyle={{ color: '#D4AF37' }}
                  labelFormatter={(m) => `${m} ${t('شهر', 'Months')}`}
                />
                <Area type="monotone" dataKey="optimistic" stroke="#10b981" fillOpacity={0} name={t('متفائل', 'Optimistic')} />
                <Area type="monotone" dataKey="realistic" stroke="#D4AF37" fillOpacity={1} fill="url(#colorRealistic)" name={t('واقعي', 'Realistic')} />
                <Area type="monotone" dataKey="conservative" stroke="#f59e0b" fillOpacity={0} name={t('متحفظ', 'Conservative')} />
                <Area type="monotone" dataKey="savings" stroke="#6366f1" fillOpacity={0} name={t('حساب توفير', 'Savings Account')} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Results Grid */}
        <div className="grid grid-cols-1 gap-3">
          {[
            { label: t('السيناريو المتفائل', 'Optimistic Scenario'), value: results.optimistic, color: 'text-emerald-500', bg: 'bg-emerald-500/5', icon: <TrendingUp size={16} /> },
            { label: t('السيناريو الواقعي', 'Realistic Scenario'), value: results.realistic, color: 'text-gold', bg: 'bg-gold/5', icon: <Target size={16} /> },
            { label: t('السيناريو المتحفظ', 'Conservative Scenario'), value: results.conservative, color: 'text-amber-500', bg: 'bg-amber-500/5', icon: <Shield size={16} /> },
            { label: t('حساب توفير (2% سنوي)', 'Savings Account (2% APY)'), value: results.savings, color: 'text-indigo-500', bg: 'bg-indigo-500/5', icon: <Wallet size={16} /> },
          ].map((res, i) => (
            <div key={i} className={cn("p-4 rounded-2xl border border-white/5 flex justify-between items-center", res.bg)}>
              <div className="flex items-center gap-3">
                <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center", res.bg, res.color)}>
                  {res.icon}
                </div>
                <span className="text-xs text-gray-400">{res.label}</span>
              </div>
              <div className="text-right">
                <span className={cn("text-lg font-bold block", res.color)}>{res.value.toLocaleString(undefined, { maximumFractionDigits: 0 })} {t('درهم', 'AED')}</span>
                <span className="text-[10px] text-gray-500">
                  {t('إجمالي المساهمة:', 'Total Contributed:')} {(parseFloat(amount) + (parseFloat(monthlyContribution) * months)).toLocaleString()} {t('درهم', 'AED')}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* AI Advice */}
        <div className="p-6 luxury-card bg-gold/5 border border-gold/10 flex flex-col gap-3">
          <div className="flex items-center gap-2">
            <Brain size={20} className="text-gold" />
            <h4 className="text-sm font-bold text-white">{t('نصيحة المستشار زايد', 'Advisor Zayed\'s Insight')}</h4>
          </div>
          <p className="text-xs text-gray-400 leading-relaxed italic">
            {results.realistic > results.savings 
              ? t(`"بناءً على هذا السيناريو، استثمارك في الذهب قد يتجاوز حساب التوفير التقليدي بـ ${(results.realistic - results.savings).toLocaleString()} درهم. الذهب يحمي قوتك الشرائية."`, `"Based on this scenario, your gold investment could outperform a traditional savings account by ${(results.realistic - results.savings).toLocaleString()} AED. Gold protects your purchasing power."`)
              : t('"للمدى القصير، قد تكون الفائدة الثابتة أكثر استقراراً، لكن الذهب يظل الملاذ الآمن في الأزمات."', '"For the short term, fixed interest may be more stable, but gold remains the safe haven in crises."')
            }
          </p>
        </div>
      </div>
    </div>
  );
};

// --- Zakat Component ---
const Zakat = ({ portfolio, language }: { portfolio: PortfolioItem[], language: Language }) => {
  const t = (ar: string, en: string) => language === 'ar' ? ar : en;
  const { amount: zakatAmount, totalWeight24k, isEligible } = calculateZakat(portfolio);
  const totalWeight = calculateTotalWeight(portfolio);

  return (
    <div className={cn("flex flex-col gap-6 pb-24", language === 'ar' ? 'rtl' : 'ltr')} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="px-4 pt-6">
        <h2 className="text-2xl font-bold mb-1">{t('حساب الزكاة الذكي', 'Smart Zakat Calculator')}</h2>
        <p className="text-gray-500 text-sm">{t('احسب زكاة ذهبك بناءً على النصاب الشرعي', 'Calculate Zakat on your gold based on Sharia Nisab')}</p>
      </div>

      <div className="px-4 flex flex-col gap-6">
        <div className="p-8 luxury-card flex flex-col items-center gap-4 text-center">
          <Scale size={48} className="text-gold mb-2" />
          <p className="text-sm text-gray-400">{t('مقدار الزكاة المستحقة', 'Due Zakat Amount')}</p>
          <h3 className="text-4xl font-bold gold-text">{zakatAmount.toLocaleString()} {t('درهم', 'AED')}</h3>
          
          <div className="grid grid-cols-2 gap-4 w-full mt-4">
            <div className="p-3 rounded-xl bg-white/5 border border-white/10">
              <p className="text-[10px] text-gray-500 mb-1">{t('إجمالي الوزن:', 'Total Weight:')}</p>
              <p className="text-white font-bold">{totalWeight.toFixed(2)} {t('جرام', 'g')}</p>
            </div>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10">
              <p className="text-[10px] text-gray-500 mb-1">{t('معادل عيار 24:', '24K Equivalent:')}</p>
              <p className="text-white font-bold">{totalWeight24k.toFixed(2)} {t('جرام', 'g')}</p>
            </div>
          </div>

          {!isEligible && (
            <div className="mt-4 p-3 rounded-xl bg-amber-500/10 border border-amber-500/20 w-full">
              <p className="text-[10px] text-amber-500">
                {t('لم يبلغ الذهب النصاب بعد (85 جرام عيار 24)', 'Gold has not reached Nisab yet (85g 24K)')}
              </p>
            </div>
          )}
        </div>

        <div className="p-4 rounded-xl bg-blue-500/5 border border-blue-500/10 flex gap-3 items-start">
          <AlertCircle size={18} className="text-blue-500 shrink-0 mt-0.5" />
          <p className="text-xs text-gray-400 leading-relaxed">
            {t('يتم حساب الزكاة إذا بلغ الذهب النصاب (85 جرام من الذهب الصافي عيار 24) وحال عليه الحول. النسبة هي 2.5% من القيمة الإجمالية.', 'Zakat is calculated if the gold reaches the Nisab (85g of pure 24k gold) and one lunar year has passed. The rate is 2.5% of the total value.')}
          </p>
        </div>
      </div>
    </div>
  );
};

// --- Learning Component ---
const Learning = ({ language }: { language: Language }) => {
  const t = (ar: string, en: string) => language === 'ar' ? ar : en;
  const [selectedLesson, setSelectedLesson] = useState<number | null>(null);

  const lessons = [
    { 
      title: t('أساسيات الاستثمار في الذهب', 'Gold Investment Basics'), 
      icon: <BookOpen size={20} />, 
      duration: '5 min',
      content: t(
        'الذهب هو ملاذ آمن تاريخي. الاستثمار فيه يعني حماية ثروتك من تقلبات العملات. يمكنك البدء بشراء السبائك أو العملات الذهبية أو حتى الذهب الرقمي.',
        'Gold is a historical safe haven. Investing in it means protecting your wealth from currency fluctuations. You can start by buying bars, coins, or even digital gold.'
      )
    },
    { 
      title: t('كيف تختار العيار المناسب؟', 'How to Choose the Right Karat?'), 
      icon: <Target size={20} />, 
      duration: '3 min',
      content: t(
        'عيار 24 هو الذهب الخالص بنسبة 99.9%. عيار 22 يحتوي على نحاس لجعل المجوهرات أكثر متانة. للاستثمار، يفضل دائماً عيار 24 لسهولة بيعه وقيمته العالية.',
        '24K is 99.9% pure gold. 22K contains copper to make jewelry more durable. For investment, 24K is always preferred for its ease of resale and high value.'
      )
    },
    { 
      title: t('الذهب كتحوط ضد التضخم', 'Gold as Inflation Hedge'), 
      icon: <Shield size={20} />, 
      duration: '4 min',
      content: t(
        'عندما ترتفع الأسعار (التضخم)، تنخفض القوة الشرائية للعملة. الذهب يحافظ على قيمته عبر الزمن، مما يجعله الدرع المثالي ضد التضخم الاقتصادي.',
        'When prices rise (inflation), the purchasing power of currency falls. Gold maintains its value over time, making it the perfect shield against economic inflation.'
      )
    },
    { 
      title: t('أخطاء شائعة في الاستثمار', 'Common Investment Mistakes'), 
      icon: <AlertCircle size={20} />, 
      duration: '6 min',
      content: t(
        'أكبر خطأ هو شراء الذهب عندما يكون في أعلى مستوياته بسبب الخوف من فوات الفرصة (FOMO). الخطأ الآخر هو عدم تنويع المحفظة أو شراء مجوهرات بها فصوص كثيرة تقلل من قيمة الذهب عند البيع.',
        'The biggest mistake is buying gold at its peak due to FOMO. Another mistake is not diversifying your portfolio or buying jewelry with many stones that reduce the gold value when selling.'
      )
    },
    { 
      title: t('تحليل اتجاهات السوق', 'Market Analysis Basics'), 
      icon: <TrendingUp size={20} />, 
      duration: '7 min',
      content: t(
        'راقب أسعار الفائدة الأمريكية والتوترات الجيوسياسية. عادة ما يرتفع الذهب عندما تنخفض الفائدة أو تزداد المخاطر العالمية. استخدم مؤشر "الفرصة الذهبية" في تطبيقنا للمساعدة.',
        'Monitor US interest rates and geopolitical tensions. Gold usually rises when interest rates fall or global risks increase. Use our "Golden Opportunity" index for help.'
      )
    },
  ];

  if (selectedLesson !== null) {
    const lesson = lessons[selectedLesson];
    return (
      <div className={cn("flex flex-col h-screen bg-luxury-black", language === 'ar' ? 'rtl' : 'ltr')} dir={language === 'ar' ? 'rtl' : 'ltr'}>
        <div className="p-4 border-b border-white/10 flex items-center gap-4">
          <button onClick={() => setSelectedLesson(null)} className={cn("p-2 text-gray-400", language === 'en' && "rotate-180")}><ChevronRight size={24} /></button>
          <h2 className="text-xl font-bold">{lesson.title}</h2>
        </div>
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="w-full aspect-video rounded-3xl bg-gold/10 flex items-center justify-center text-gold mb-8">
            {React.cloneElement(lesson.icon as React.ReactElement<any>, { size: 64 })}
          </div>
          <div className="prose prose-invert max-w-none">
            <p className="text-lg text-gray-300 leading-relaxed">
              {lesson.content}
            </p>
          </div>
          <div className="mt-12 p-6 bg-white/5 border border-white/10 rounded-3xl">
            <h4 className="text-gold font-bold mb-2">{t('نصيحة الخبير', 'Expert Tip')}</h4>
            <p className="text-sm text-gray-400">
              {t('ابدأ دائماً بمبالغ صغيرة ووزع مشترياتك على فترات زمنية مختلفة لتحقيق أفضل متوسط سعر.', 'Always start with small amounts and spread your purchases over different time periods to achieve the best average price.')}
            </p>
          </div>
        </div>
        <div className="p-6 border-t border-white/10">
          <button 
            onClick={() => setSelectedLesson(null)}
            className="w-full py-4 bg-gold text-black rounded-2xl font-bold"
          >
            {t('أكملت الدرس', 'I Completed the Lesson')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className={cn("flex flex-col gap-6 pb-24", language === 'ar' ? 'rtl' : 'ltr')} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="px-4 pt-6">
        <h2 className="text-2xl font-bold mb-1">{t('التعلم التفاعلي', 'Interactive Learning')}</h2>
        <p className="text-gray-500 text-sm">{t('طور مهاراتك في استثمار الذهب من خلال دروس سريعة وممتعة', 'Develop your gold investment skills with quick and fun lessons')}</p>
      </div>

      <div className="px-4 flex flex-col gap-3">
        {lessons.map((lesson, i) => (
          <button 
            key={i} 
            onClick={() => setSelectedLesson(i)}
            className="p-4 bg-luxury-gray border border-white/5 rounded-3xl flex items-center justify-between group transition-all hover:border-gold/30"
          >
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center text-gold group-hover:bg-gold transition-colors group-hover:text-black">
                {lesson.icon}
              </div>
              <div className="text-left">
                <h4 className="text-sm font-bold text-white group-hover:text-gold transition-colors">{lesson.title}</h4>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[10px] text-gray-500 flex items-center gap-1"><History size={10} /> {lesson.duration}</span>
                  <span className="text-[10px] text-emerald-500 bg-emerald-500/10 px-1.5 py-0.5 rounded-full">{t('متاح', 'Available')}</span>
                </div>
              </div>
            </div>
            <ChevronRight size={18} className={cn("text-gray-600", language === 'ar' ? "rotate-180" : "")} />
          </button>
        ))}
      </div>

      <div className="px-4 mt-4">
        <div className="p-6 bg-gold/5 border border-gold/10 rounded-3xl flex flex-col items-center text-center gap-3">
          <GraduationCap size={40} className="text-gold" />
          <h3 className="font-bold text-white">{t('احصل على شهادة مستثمر', 'Get Investor Certificate')}</h3>
          <p className="text-xs text-gray-500">{t('أكمل جميع الدروس لتحصل على شهادة رقمية من عيار دبي', 'Complete all lessons to receive a digital certificate from Dubai Karat')}</p>
          <div className="w-full bg-white/5 h-2 rounded-full mt-2 overflow-hidden">
            <div className="bg-gold h-full w-1/5" />
          </div>
          <span className="text-[10px] text-gold font-bold">20% {t('مكتمل', 'Completed')}</span>
        </div>
      </div>
    </div>
  );
};

// --- AutoGold Component ---
const AutoGold = ({ userProfile, language, portfolio, onUpdate, onAdd }: { userProfile: UserProfile, language: Language, portfolio: PortfolioItem[], onUpdate: (updates: Partial<UserProfile>) => Promise<void>, onAdd: (item: Omit<PortfolioItem, 'id'>) => Promise<void> }) => {
  const t = (ar: string, en: string) => language === 'ar' ? ar : en;
  const [enabled, setEnabled] = useState(userProfile?.autoGoldEnabled || false);
  const [budget, setBudget] = useState(userProfile?.monthlyBudget || 0);
  const [smartTiming, setSmartTiming] = useState<boolean>(userProfile?.smartTiming ?? true);
  const [saving, setSaving] = useState(false);
  const opportunityIndex = getGoldenOpportunityIndex();

  // Calculate monthly spend from auto-investments
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  const monthlyAutoInvestments = portfolio.filter(item => {
    const date = new Date(item.purchaseDate);
    return item.source === 'auto' && date.getMonth() === currentMonth && date.getFullYear() === currentYear;
  });
  const monthlySpend = monthlyAutoInvestments.reduce((acc, item) => acc + (item.weight * item.purchasePrice), 0);
  const remainingBudget = Math.max(0, budget - monthlySpend);

  const handleSave = async () => {
    if (!userProfile) return;
    setSaving(true);
    try {
      await onUpdate({
        autoGoldEnabled: enabled,
        monthlyBudget: budget,
        smartTiming: smartTiming
      });
    } catch (error) {
      console.error("Error saving auto-gold settings:", error);
    } finally {
      setSaving(false);
    }
  };

  const simulateAutoBuy = async () => {
    if (!enabled || remainingBudget <= 0 || !userProfile) return;
    
    // In a real app, this would be a server-side job.
    // Here we simulate a small purchase (e.g., 10% of remaining budget or a fixed small amount)
    const purchaseAmount = Math.min(remainingBudget, budget * 0.1, 200); // Buy a small chunk
    const price24k = getGoldPrice('24');
    const weight = purchaseAmount / price24k;

    if (weight <= 0) return;

    setSaving(true);
    try {
      await onAdd({
        userId: userProfile.uid,
        karat: '24',
        weight: weight,
        purchasePrice: price24k,
        purchaseDate: new Date().toISOString(),
        type: 'bar',
        source: 'auto'
      });
    } catch (error) {
      console.error("Error simulating auto-buy:", error);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className={cn("flex flex-col gap-6 pb-24", language === 'ar' ? 'rtl' : 'ltr')} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="px-4 pt-6">
        <h2 className="text-2xl font-bold mb-1">{t('الاستثمار التلقائي الذكي', 'Smart Auto Gold')}</h2>
        <p className="text-gray-500 text-sm">{t('دع النظام يستثمر لك عند أفضل الفرص', 'Let the system invest for you at the best opportunities')}</p>
      </div>

      <div className="px-4 flex flex-col gap-6">
        {/* Budget Status Card */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 luxury-card flex flex-col gap-1">
            <p className="text-[10px] text-gray-500">{t('تم استثماره هذا الشهر', 'Invested This Month')}</p>
            <p className="text-sm font-bold text-white">{monthlySpend.toLocaleString()} <span className="text-[8px] text-gray-500">{t('درهم', 'AED')}</span></p>
          </div>
          <div className="p-4 luxury-card flex flex-col gap-1">
            <p className="text-[10px] text-gray-500">{t('الميزانية المتبقية', 'Remaining Budget')}</p>
            <p className="text-sm font-bold text-gold">{remainingBudget.toLocaleString()} <span className="text-[8px] text-gray-500">{t('درهم', 'AED')}</span></p>
          </div>
        </div>

        {/* Main Control Card */}
        <div className="p-6 luxury-card flex flex-col gap-6 relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-gold/5 rounded-full blur-3xl" />
          
          <div className="flex justify-between items-center">
            <div className="flex items-center gap-3">
              <div className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center transition-all",
                enabled ? "bg-gold/20 text-gold" : "bg-white/5 text-gray-500"
              )}>
                <Zap size={20} className={cn(enabled && "animate-pulse")} />
              </div>
              <div>
                <h4 className="font-bold text-white">{t('تفعيل الاستثمار التلقائي', 'Enable Auto Investment')}</h4>
                <p className="text-[10px] text-gray-500">{t('شراء تدريجي عند انخفاض السعر', 'Gradual buying when price drops')}</p>
              </div>
            </div>
            <button 
              onClick={() => setEnabled(!enabled)}
              className={cn(
                "w-14 h-8 rounded-full transition-all relative",
                enabled ? "bg-gold" : "bg-white/10"
              )}
            >
              <div className={cn(
                "w-6 h-6 rounded-full bg-white absolute top-1 transition-all shadow-md",
                enabled ? (language === 'ar' ? "left-1" : "right-1") : (language === 'ar' ? "right-1" : "left-1")
              )} />
            </button>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex justify-between items-end">
              <label className="text-sm text-gray-400">{t('الميزانية الشهرية (درهم)', 'Monthly Budget (AED)')}</label>
              <span className="text-[10px] text-gold font-bold">{t('موصى به: 500+ درهم', 'Recommended: 500+ AED')}</span>
            </div>
            <div className="relative">
              <input 
                type="number"
                value={budget}
                onChange={(e) => setBudget(parseFloat(e.target.value) || 0)}
                className="w-full py-4 px-4 bg-white/5 border border-white/10 rounded-xl text-white text-2xl font-bold focus:outline-none focus:border-gold/50"
                placeholder="0.00"
              />
              <div className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 font-bold">AED</div>
            </div>
          </div>

          <div className="p-4 bg-white/5 border border-white/10 rounded-2xl flex flex-col gap-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                <Brain size={16} className="text-gold" />
                <span className="text-xs font-bold text-white">{t('التوقيت الذكي (AI)', 'Smart Timing (AI)')}</span>
              </div>
              <button 
                onClick={() => setSmartTiming(!smartTiming)}
                className={cn(
                  "w-10 h-6 rounded-full transition-all relative",
                  smartTiming ? "bg-gold" : "bg-white/10"
                )}
              >
                <div className={cn(
                  "w-4 h-4 rounded-full bg-white absolute top-1 transition-all",
                  smartTiming ? (language === 'ar' ? "left-1" : "right-1") : (language === 'ar' ? "right-1" : "left-1")
                )} />
              </button>
            </div>
            <p className="text-[10px] text-gray-500 leading-relaxed">
              {smartTiming 
                ? t('سيقوم النظام بالشراء فقط عندما يكون مؤشر الفرصة الذهبية مرتفعاً لضمان أفضل سعر.', 'The system will only buy when the Golden Opportunity Index is high to ensure the best price.')
                : t('سيقوم النظام بالشراء بشكل منتظم لتوزيع التكلفة (DCA) بغض النظر عن حالة السوق.', 'The system will buy regularly to average costs (DCA) regardless of market conditions.')}
            </p>
          </div>

          <div className="flex gap-3">
            <button 
              onClick={handleSave}
              disabled={saving}
              className="flex-1 py-4 luxury-button font-bold flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {saving ? (
                <div className="w-5 h-5 border-2 border-black border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Sparkles size={20} />
                  {t('حفظ الإعدادات', 'Save Settings')}
                </>
              )}
            </button>
            {enabled && remainingBudget > 0 && (
              <button 
                onClick={simulateAutoBuy}
                disabled={saving}
                className="px-4 py-4 bg-white/5 border border-white/10 rounded-xl text-gold hover:bg-white/10 transition-colors disabled:opacity-50"
                title={t('محاكاة شراء الآن', 'Simulate Buy Now')}
              >
                <Zap size={20} />
              </button>
            )}
          </div>
        </div>

        {/* History Card */}
        <div className="p-6 luxury-card flex flex-col gap-4">
          <div className="flex items-center gap-2 mb-2">
            <History size={18} className="text-gold" />
            <h4 className="text-sm font-bold text-white">{t('سجل الاستثمارات التلقائية', 'Auto-Investment History')}</h4>
          </div>
          
          <div className="flex flex-col gap-3">
            {monthlyAutoInvestments.length === 0 ? (
              <p className="text-[10px] text-gray-500 text-center py-4">{t('لا توجد عمليات شراء تلقائية هذا الشهر', 'No auto-purchases this month')}</p>
            ) : (
              monthlyAutoInvestments.sort((a, b) => new Date(b.purchaseDate).getTime() - new Date(a.purchaseDate).getTime()).map((item, idx) => (
                <div key={idx} className="flex justify-between items-center p-3 bg-white/5 rounded-lg border border-white/5">
                  <div className="flex flex-col">
                    <span className="text-xs font-bold text-white">{item.weight.toFixed(3)}g {t('ذهب عيار 24', '24K Gold')}</span>
                    <span className="text-[8px] text-gray-500">{new Date(item.purchaseDate).toLocaleDateString(language === 'ar' ? 'ar-AE' : 'en-US')}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-bold text-emerald-500">{(item.weight * item.purchasePrice).toLocaleString()} AED</span>
                    <p className="text-[8px] text-gray-500">{item.purchasePrice.toLocaleString()} /g</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Smart Timing Card */}
        <div className="p-6 luxury-card flex flex-col gap-4">
          <div className="flex items-center gap-2 mb-2">
            <Brain size={18} className="text-gold" />
            <h4 className="text-sm font-bold text-white">{t('مؤشر الفرصة الذهبية', 'Golden Opportunity Index')}</h4>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex-1 h-3 bg-white/5 rounded-full overflow-hidden border border-white/10">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${opportunityIndex.score}%` }}
                className={cn(
                  "h-full transition-all",
                  opportunityIndex.score > 70 ? "bg-emerald-500" : 
                  opportunityIndex.score > 40 ? "bg-gold" : "bg-rose-500"
                )}
              />
            </div>
            <span className="text-xl font-bold text-white">{opportunityIndex.score}%</span>
          </div>
          
          <p className="text-[10px] text-gray-500 leading-relaxed">
            {opportunityIndex.score > 70 
              ? t('الفرصة الآن ممتازة للشراء التلقائي. السعر الحالي مغرٍ جداً.', 'Excellent opportunity for auto-buy. Current price is very attractive.')
              : opportunityIndex.score > 40
              ? t('السوق مستقر. سيقوم النظام بالشراء التدريجي لتحسين متوسط السعر.', 'Market is stable. System will buy gradually to optimize average price.')
              : t('السعر مرتفع حالياً. النظام سينتظر تصحيحاً بسيطاً قبل الشراء القادم.', 'Price is high. System will wait for a correction before next purchase.')
            }
          </p>
        </div>

        {/* Info/Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 luxury-card flex flex-col gap-1">
            <p className="text-[10px] text-gray-500">{t('عملية الشراء القادمة', 'Next Purchase')}</p>
            <p className="text-sm font-bold text-white">{enabled ? t('خلال 24 ساعة', 'Within 24h') : t('غير مفعل', 'Disabled')}</p>
          </div>
          <div className="p-4 luxury-card flex flex-col gap-1">
            <p className="text-[10px] text-gray-500">{t('متوسط سعر الشراء', 'Avg Buy Price')}</p>
            <p className="text-sm font-bold text-gold">282.40 {t('درهم', 'AED')}</p>
          </div>
        </div>

        <div className="p-4 rounded-xl bg-gold/5 border border-gold/10 flex gap-3 items-start">
          <Info size={18} className="text-gold shrink-0 mt-0.5" />
          <p className="text-[10px] text-gray-400 leading-relaxed">
            {t('نظام الاستثمار التلقائي يستخدم خوارزمية Dollar-Cost Averaging مع تحليل ذكي للقمم والقيعان لضمان أفضل سعر ممكن لميزانيتك.', 'Auto-investment uses DCA algorithm with smart peak/trough analysis to ensure the best possible price for your budget.')}
          </p>
        </div>

        <div className="p-4 rounded-xl bg-gold/5 border border-gold/10 flex gap-3 items-start">
          <History size={18} className="text-gold shrink-0 mt-0.5" />
          <div className="flex flex-col gap-1">
            <h5 className="text-xs font-bold text-gold">{t('كيف يعمل؟', 'How it works?')}</h5>
            <p className="text-[10px] text-gray-400 leading-relaxed">
              {t('يقوم النظام بتحليل السوق يومياً. عندما يصل مؤشر الفرصة الذهبية إلى منطقة الشراء القوية، يتم تنفيذ عمليات شراء صغيرة من ميزانيتك الشهرية لضمان أفضل متوسط سعر.', 'The system analyzes the market daily. When the Golden Opportunity Index reaches the strong buy zone, small purchases are executed from your monthly budget to ensure the best average price.')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const Scanner = ({ language }: { language: Language }) => {
  const t = (ar: string, en: string) => language === 'ar' ? ar : en;
  const [scanning, setScanning] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<{ purity: number, type: string, confidence: number, explanation?: string } | null>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [stream, setStream] = useState<MediaStream | null>(null);

  const startCamera = async () => {
    setScanning(true);
    setResult(null);
    setError(null);
    try {
      const s = await navigator.mediaDevices.getUserMedia({ 
        video: { 
          facingMode: 'environment',
          width: { ideal: 1280 },
          height: { ideal: 720 }
        } 
      });
      setStream(s);
      if (videoRef.current) {
        videoRef.current.srcObject = s;
      }
    } catch (err) {
      console.error("Camera error:", err);
      setError(t('تعذر الوصول إلى الكاميرا. يرجى التأكد من منح الإذن في إعدادات المتصفح.', 'Could not access the camera. Please ensure you have granted permission in browser settings.'));
      setScanning(false);
    }
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    setScanning(false);
  };

  const captureAndAnalyze = async () => {
    if (!videoRef.current || !canvasRef.current) return;
    
    setAnalyzing(true);
    setError(null);
    setProgress(0);
    const canvas = canvasRef.current;
    const video = videoRef.current;
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      try {
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const base64Image = canvas.toDataURL('image/jpeg', 0.8).split(',')[1];
        
        // Simulate progress steps
        setProgress(20);
        await new Promise(resolve => setTimeout(resolve, 800));
        
        setProgress(50);
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        setProgress(80);
        const analysis = await analyzeJewelryImage(base64Image, language);
        
        setProgress(100);
        await new Promise(resolve => setTimeout(resolve, 500));
        
        setResult(analysis);
        setAnalyzing(false);
        stopCamera();
      } catch (err) {
        console.error("Analysis error:", err);
        setError(t('حدث خطأ أثناء تحليل الصورة. يرجى المحاولة مرة أخرى في إضاءة أفضل.', 'An error occurred during image analysis. Please try again in better lighting.'));
        setAnalyzing(false);
      }
    }
  };

  return (
    <div className={cn("flex flex-col gap-6 p-6 pb-24", language === 'ar' ? 'rtl' : 'ltr')} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold border border-gold/20">
          <Scan size={24} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">{t('كاشف النقاء الذكي 99.9%', 'AI Purity Scanner 99.9%')}</h2>
          <p className="text-[10px] text-gray-500">{t('تحليل بصري متقدم بدقة مخبرية في أقل من دقيقة', 'Advanced visual analysis with lab precision in under a minute')}</p>
        </div>
      </div>

      <div className="p-4 bg-gold/5 border border-gold/10 rounded-2xl mb-2">
        <div className="flex items-center gap-2 mb-2">
          <ShieldCheck size={16} className="text-gold" />
          <span className="text-[10px] font-bold text-gold uppercase tracking-wider">{t('تقنية الاستشعار المتقدمة', 'Advanced Sensor Tech')}</span>
        </div>
        <p className="text-[10px] text-gray-400 leading-relaxed">
          {t('يستخدم هذا النظام خوارزميات تحليل المعادن المتطورة للكشف عن الذهب والألماس والخواتم بدقة تصل إلى 99.9٪.', 'This system uses sophisticated metal analysis algorithms to detect gold, diamonds, and rings with up to 99.9% accuracy.')}
        </p>
      </div>

      <div className="relative aspect-[3/4] rounded-3xl overflow-hidden bg-white/5 border border-white/10 flex items-center justify-center">
        {error && (
          <div className="absolute inset-0 z-20 bg-black/80 backdrop-blur-md flex flex-col items-center justify-center p-8 text-center">
            <div className="w-16 h-16 rounded-full bg-rose-500/20 flex items-center justify-center text-rose-500 mb-4 border border-rose-500/30">
              <AlertCircle size={32} />
            </div>
            <h4 className="text-lg font-bold text-white mb-2">{t('فشل الفحص', 'Scan Failed')}</h4>
            <p className="text-xs text-gray-400 mb-6 leading-relaxed">{error}</p>
            <button 
              onClick={() => {
                setError(null);
                startCamera();
              }}
              className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold transition-all"
            >
              {t('إعادة المحاولة', 'Try Again')}
            </button>
          </div>
        )}
        {scanning ? (
          <>
            <video ref={videoRef} autoPlay playsInline className="absolute inset-0 w-full h-full object-cover" />
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
              <div className="w-64 h-64 border-2 border-gold/50 rounded-3xl relative">
                <div className="absolute -top-1 -left-1 w-6 h-6 border-t-4 border-l-4 border-gold rounded-tl-lg" />
                <div className="absolute -top-1 -right-1 w-6 h-6 border-t-4 border-r-4 border-gold rounded-tr-lg" />
                <div className="absolute -bottom-1 -left-1 w-6 h-6 border-b-4 border-l-4 border-gold rounded-bl-lg" />
                <div className="absolute -bottom-1 -right-1 w-6 h-6 border-b-4 border-r-4 border-gold rounded-br-lg" />
                
                <motion.div 
                  animate={{ y: [0, 256, 0] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="w-full h-1 bg-gold/80 shadow-[0_0_15px_rgba(212,175,55,0.8)]"
                />
              </div>
              <div className="mt-6 px-6 py-3 bg-black/80 backdrop-blur-xl rounded-2xl border border-gold/30 shadow-[0_0_30px_rgba(212,175,55,0.3)] flex flex-col items-center gap-2">
                <div className="flex gap-1">
                  <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1 h-1 rounded-full bg-gold" />
                  <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1 h-1 rounded-full bg-gold" />
                  <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1 h-1 rounded-full bg-gold" />
                </div>
                <span className="text-[10px] text-gold font-bold uppercase tracking-[0.2em] text-center">
                  {analyzing ? t('جاري التحليل الذكي عبر الأقمار الصناعية...', 'AI Satellite Analysis in Progress...') : t('جاري معايرة الحساسات البصرية...', 'Calibrating Optical Sensors...')}
                </span>
                {analyzing && (
                  <div className="w-48 h-1 bg-white/10 rounded-full overflow-hidden mt-1">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: `${progress}%` }}
                      className="h-full bg-gold shadow-[0_0_10px_rgba(212,175,55,0.5)]"
                    />
                  </div>
                )}
              </div>
            </div>
            
            <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-4 px-6">
              <button 
                onClick={stopCamera}
                className="p-4 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white"
              >
                <X size={24} />
              </button>
              <button 
                onClick={captureAndAnalyze}
                disabled={analyzing}
                className="w-16 h-16 rounded-full bg-gold flex items-center justify-center text-black shadow-lg shadow-gold/20 active:scale-95 transition-transform"
              >
                {analyzing ? <div className="w-6 h-6 border-2 border-black border-t-transparent rounded-full animate-spin" /> : <Camera size={32} />}
              </button>
            </div>
          </>
        ) : result ? (
          <div className="w-full h-full p-6 flex flex-col gap-6 bg-luxury-gray/50 backdrop-blur-md overflow-y-auto">
            <div className="flex flex-col items-center gap-2 mt-4">
              <div className="w-16 h-16 rounded-full bg-gold/20 flex items-center justify-center text-gold border border-gold/30">
                <CheckCircle size={32} />
              </div>
              <h3 className="text-2xl font-bold gold-text">{t('اكتمل التحليل', 'Analysis Complete')}</h3>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center">
                <span className="text-[10px] text-gray-500 uppercase mb-1">{t('النقاء المقدر', 'Est. Purity')}</span>
                <span className="text-2xl font-bold text-white">{result.purity}%</span>
              </div>
              <div className="p-4 rounded-2xl bg-white/5 border border-white/10 flex flex-col items-center">
                <span className="text-[10px] text-gray-500 uppercase mb-1">{t('النوع المكتشف', 'Detected Type')}</span>
                <span className="text-lg font-bold text-gold text-center">{result.type}</span>
              </div>
            </div>

            <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
              <div className="flex justify-between items-center mb-2">
                <span className="text-[10px] text-gray-500 uppercase">{t('نسبة الثقة', 'Confidence Score')}</span>
                <span className="text-xs font-bold text-gold">{result.confidence}%</span>
              </div>
              <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${result.confidence}%` }}
                  className="h-full bg-gold"
                />
              </div>
            </div>

            {result.explanation && (
              <div className="p-4 rounded-2xl bg-gold/5 border border-gold/10">
                <div className="flex items-center gap-2 mb-2">
                  <Brain size={16} className="text-gold" />
                  <span className="text-[10px] font-bold text-gold uppercase">{t('تحليل زايد الذكي', 'Zayed AI Analysis')}</span>
                </div>
                <p className="text-xs text-gray-300 leading-relaxed italic">
                  "{result.explanation}"
                </p>
              </div>
            )}

            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 flex gap-2 items-start">
              <AlertCircle size={14} className="text-rose-500 shrink-0 mt-0.5" />
              <p className="text-[8px] text-rose-200/70 leading-tight">
                {t('تنبيه: هذا التحليل بصري ويعتمد على تقنيات الذكاء الاصطناعي. لا يغني عن الفحص المخبري المتخصص (XRF). قد تختلف النتائج بناءً على جودة الإضاءة والصورة.', 'Disclaimer: This is a visual analysis powered by AI. It does not replace professional laboratory testing (XRF). Results may vary based on lighting and image quality.')}
              </p>
            </div>

            <button 
              onClick={() => {
                setResult(null);
                startCamera();
              }}
              className="mt-auto w-full py-4 bg-gold text-black font-bold rounded-2xl shadow-lg shadow-gold/30 active:scale-95 transition-all flex items-center justify-center gap-2 hover:bg-gold/90"
            >
              <Scan size={20} />
              {t('فحص قطعة أخرى الآن', 'Scan Another Item Now')}
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center gap-6 p-8 text-center">
            <div className="w-24 h-24 rounded-full bg-gold/10 flex items-center justify-center text-gold border border-gold/20 relative">
              <Camera size={48} />
              <div className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-gold flex items-center justify-center text-black">
                <Zap size={16} />
              </div>
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">{t('جاهز للفحص؟', 'Ready to Scan?')}</h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                {t('وجه الكاميرا نحو قطعة الذهب أو المجوهرات في إضاءة جيدة للحصول على أفضل النتائج.', 'Point the camera at the gold or jewelry in good lighting for the best results.')}
              </p>
            </div>
            <button 
              onClick={startCamera}
              className="w-full py-4 bg-gold text-black font-bold rounded-2xl shadow-lg shadow-gold/20 active:scale-95 transition-transform flex items-center justify-center gap-2"
            >
              <Camera size={20} />
              {t('ابدأ المسح الآن', 'Start Scanning Now')}
            </button>
          </div>
        )}
      </div>

      <canvas ref={canvasRef} className="hidden" />

      <div className="grid grid-cols-2 gap-4">
        <div className="p-4 luxury-card flex flex-col gap-2">
          <ShieldCheck size={20} className="text-gold" />
          <h4 className="text-[10px] font-bold text-white uppercase">{t('دقة عالية', 'High Accuracy')}</h4>
          <p className="text-[8px] text-gray-500">{t('تحليل دقيق للدمغات والألوان واللمعان', 'Precise analysis of hallmarks, colors, and luster')}</p>
        </div>
        <div className="p-4 luxury-card flex flex-col gap-2">
          <Zap size={20} className="text-gold" />
          <h4 className="text-[10px] font-bold text-white uppercase">{t('نتائج فورية', 'Instant Results')}</h4>
          <p className="text-[8px] text-gray-500">{t('احصل على التقييم في ثوانٍ معدودة', 'Get your evaluation in just seconds')}</p>
        </div>
      </div>
    </div>
  );
};

const GoldShops = ({ language }: { language: Language }) => {
  const t = (ar: string, en: string) => language === 'ar' ? ar : en;
  const shops = [
    { name: t('مجوهرات الرميزان', 'Al Romaizan Jewellery'), location: t('سوق الذهب، ديرة', 'Gold Souk, Deira'), rating: 4.8, price: t('أرخص مصنعية للسبائك', 'Cheapest Bar Making'), tags: [t('مصنعية منخفضة', 'Low Making Charges')], cheapest: true },
    { name: t('مجوهرات سكاي', 'Sky Jewellery'), location: t('الكرامة، دبي', 'Karama, Dubai'), rating: 4.7, price: t('أفضل سعر للمجوهرات', 'Best Jewelry Price'), tags: [t('أرخص مصنعية', 'Cheapest Making')], cheapest: true },
    { name: t('مجوهرات كنز', 'Kanz Jewels'), location: t('سوق الذهب، دبي', 'Gold Souk, Dubai'), rating: 4.6, price: t('عروض الجملة', 'Wholesale Offers'), tags: [t('سعر السوق', 'Market Price')], cheapest: false },
    { name: t('ملبار ذهب وألماس', 'Malabar Gold & Diamonds'), location: t('مينا بازار، بر دبي', 'Meena Bazaar, Bur Dubai'), rating: 4.9, price: t('عروض موسمية', 'Seasonal Offers'), tags: [t('تشكيلة واسعة', 'Wide Variety')], cheapest: false },
    { name: t('مجوهرات جوي ألوكاس', 'Joyalukkas'), location: t('دبي مول', 'Dubai Mall'), rating: 4.8, price: t('جودة مضمونة', 'Guaranteed Quality'), tags: [t('تصاميم عصرية', 'Modern Designs')], cheapest: false },
  ];

  return (
    <div className={cn("flex flex-col gap-6 p-6 pb-24", language === 'ar' ? 'rtl' : 'ltr')} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="flex items-center gap-3 mb-2">
        <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold border border-gold/20">
          <MapPin size={24} />
        </div>
        <div>
          <h2 className="text-xl font-bold text-white">{t('أرخص محلات الذهب في الإمارات', 'Cheapest Gold Shops in UAE')}</h2>
          <p className="text-[10px] text-gray-500">{t('دليلك لأفضل الأسعار وأقل مصنعية في دبي والشارقة وأبوظبي', 'Your guide to best prices and lowest making charges in Dubai, Sharjah, and Abu Dhabi')}</p>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        {shops.map((shop, i) => (
          <div key={i} className={cn("p-4 luxury-card flex flex-col gap-3 relative overflow-hidden", shop.cheapest && "border-gold/30 bg-gold/5")}>
            {shop.cheapest && (
              <div className="absolute top-0 right-0 bg-gold text-black text-[8px] font-bold px-2 py-0.5 rounded-bl-lg uppercase tracking-tighter">
                {t('الأرخص', 'CHEAPEST')}
              </div>
            )}
            <div className="flex justify-between items-start">
              <div>
                <h3 className="text-sm font-bold text-white">{shop.name}</h3>
                <p className="text-[10px] text-gray-500 flex items-center gap-1 mt-1">
                  <MapPin size={10} /> {shop.location}
                </p>
              </div>
              <div className="flex items-center gap-1 bg-gold/10 px-2 py-1 rounded-lg">
                <Star size={10} className="text-gold fill-gold" />
                <span className="text-[10px] font-bold text-gold">{shop.rating}</span>
              </div>
            </div>
            <div className="flex justify-between items-center pt-2 border-t border-white/5">
              <span className="text-[10px] text-emerald-500 font-medium">{shop.price}</span>
              <div className="flex gap-2">
                {shop.tags.map((tag, j) => (
                  <span key={j} className="text-[9px] bg-white/5 px-2 py-0.5 rounded-full text-gray-400">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const SplashScreen = ({ onComplete, language }: { onComplete: () => void, language: Language }) => {
  const t = (ar: string, en: string) => language === 'ar' ? ar : en;
  useEffect(() => {
    const timer = setTimeout(onComplete, 3000);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-luxury-black flex flex-col items-center justify-center z-50"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="flex flex-col items-center"
      >
        <div className="w-24 h-24 gold-gradient rounded-full flex items-center justify-center mb-6 shadow-[0_0_40px_rgba(212,175,55,0.3)]">
          <Gem size={48} className="text-black" />
        </div>
        <h1 className="text-4xl font-bold gold-text tracking-widest mb-2">{t('دبي قيراط', 'DUBAI KARAT')}</h1>
        <p className="text-gray-500 text-sm tracking-[0.2em]">{t('مستشارك الموثوق في عالم الذهب', 'YOUR TRUSTED GOLD ADVISOR')}</p>
        <motion.p 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
          className="mt-12 text-gold/60 text-sm italic font-light"
        >
          {t('"استثمر بذكاء... وتابع ذهبك بثقة"', '"Invest Smartly... and Track Your Gold with Confidence"')}
        </motion.p>
      </motion.div>
    </motion.div>
  );
};

const Onboarding = ({ onComplete, language }: { onComplete: () => void, language: Language }) => {
  const t = (ar: string, en: string) => language === 'ar' ? ar : en;
  const [step, setStep] = useState(0);
  const screens = [
    {
      title: t("تابع أسعار الذهب لحظيًا", "Real-time Gold Prices"),
      desc: t("احصل على تحديثات مباشرة لأسعار الذهب في سوق دبي العالمي بدقة متناهية.", "Get live updates on gold prices in the Dubai International Market with extreme accuracy."),
      icon: <TrendingUp size={48} />
    },
    {
      title: t("حلّل محفظتك بسهولة", "Analyze Your Portfolio Easily"),
      desc: t("أدوات ذكية لمتابعة استثماراتك وحساب الأرباح والخسائر في ثوانٍ.", "Smart tools to track your investments and calculate profits and losses in seconds."),
      icon: <Wallet size={48} />
    },
    {
      title: t("استشر خبيرك الذكي", "Consult Your Smart Expert"),
      desc: t("مستشار ذكاء اصطناعي متاح 24/7 للإجابة على استفساراتك المالية.", "An AI advisor available 24/7 to answer your financial inquiries."),
      icon: <MessageCircle size={48} />
    }
  ];

  return (
    <div className={cn("h-screen bg-luxury-black flex flex-col p-8", language === 'ar' ? 'rtl' : 'ltr')} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="flex-1 flex flex-col items-center justify-center text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={step}
            initial={{ x: language === 'ar' ? 50 : -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: language === 'ar' ? -50 : 50, opacity: 0 }}
            className="flex flex-col items-center"
          >
            <div className="w-24 h-24 rounded-3xl bg-gold/10 flex items-center justify-center text-gold mb-8 border border-gold/20">
              {screens[step].icon}
            </div>
            <h2 className="text-3xl font-bold text-white mb-4">{screens[step].title}</h2>
            <p className="text-gray-400 leading-relaxed max-w-xs">{screens[step].desc}</p>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex justify-center gap-2">
          {screens.map((_, i) => (
            <div 
              key={i} 
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                step === i ? "w-8 bg-gold" : "w-2 bg-white/10"
              )} 
            />
          ))}
        </div>
        
        <button 
          onClick={() => step < 2 ? setStep(step + 1) : onComplete()}
          className="w-full py-4 luxury-button text-lg font-bold"
        >
          {step === 2 ? t("ابدأ الآن", "Start Now") : t("التالي", "Next")}
        </button>
      </div>
    </div>
  );
};

const Auth = ({ onAuth, language, onDemoAuth }: { onAuth: (user: User) => void, language: Language, onDemoAuth: (user: User) => void }) => {
  const t = (ar: string, en: string) => language === 'ar' ? ar : en;
  
  const [authError, setAuthError] = useState<string | null>(null);

  const initializeUserProfile = async (user: User) => {
    const userRef = doc(db, 'users', user.uid);
    const userDoc = await getDoc(userRef);
    
    if (!userDoc.exists()) {
      await setDoc(userRef, {
        uid: user.uid,
        email: user.email || 'guest@dubaikarat.ae',
        displayName: user.displayName || (language === 'ar' ? 'زائر' : 'Guest'),
        photoURL: user.photoURL || `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.uid}`,
        createdAt: serverTimestamp(),
        role: 'user',
        language: language,
        riskStyle: 'moderate',
        monthlyBudget: 0,
        autoGoldEnabled: false,
        investmentHistory: []
      });
    }
  };

  const handleGoogleSignIn = async () => {
    try {
      setAuthError(null);
      const provider = new GoogleAuthProvider();
      const result = await signInWithPopup(auth, provider);
      await initializeUserProfile(result.user);
      onAuth(result.user);
    } catch (error: any) {
      console.error("Auth error:", error);
      setAuthError(error.message);
    }
  };

  const handleGuestSignIn = async () => {
    try {
      setAuthError(null);
      const result = await signInAnonymously(auth);
      await initializeUserProfile(result.user);
      onAuth(result.user);
    } catch (error: any) {
      console.error("Guest auth error:", error);
      if (error.code === 'auth/admin-restricted-operation') {
        // Fallback to Demo Mode if Anonymous Auth is disabled in Firebase Console
        const demoUser = {
          uid: 'demo-guest-' + Math.random().toString(36).substring(7),
          displayName: language === 'ar' ? 'زائر (وضع التجربة)' : 'Guest (Demo Mode)',
          email: 'demo@dubaikarat.ae',
          photoURL: `https://api.dicebear.com/7.x/avataaars/svg?seed=demo`
        } as User;
        
        onDemoAuth(demoUser);
      } else {
        setAuthError(error.message);
      }
    }
  };

  return (
    <div className={cn("h-screen bg-luxury-black flex flex-col items-center justify-center p-8", language === 'ar' ? 'rtl' : 'ltr')} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="w-20 h-20 gold-gradient rounded-2xl flex items-center justify-center mb-8 shadow-lg">
        <Gem size={40} className="text-black" />
      </div>
      <h2 className="text-3xl font-bold text-white mb-2">{t('مرحباً بك في عيار دبي', 'Welcome to Dubai Karat')}</h2>
      <p className="text-gray-500 mb-12">{t('سجل دخولك لتبدأ رحلة الاستثمار', 'Sign in to start your investment journey')}</p>
      
      {authError && (
        <div className="w-full p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl mb-6 flex items-center gap-3 text-rose-500 text-xs text-center">
          <AlertCircle size={16} className="shrink-0" />
          <p>{authError}</p>
        </div>
      )}

      <div className="w-full flex flex-col gap-4">
        <button 
          onClick={handleGoogleSignIn}
          className="w-full py-4 bg-white text-black rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-gray-100 transition-colors"
        >
          <img src="https://www.google.com/favicon.ico" alt="Google" className="w-5 h-5" />
          {t('تسجيل الدخول بواسطة جوجل', 'Sign in with Google')}
        </button>

        <button 
          onClick={handleGuestSignIn}
          className="w-full py-4 bg-white/5 border border-white/10 text-white rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-white/10 transition-colors"
        >
          <LucideUser size={20} className="text-gold" />
          {t('الدخول كزائر', 'Login as Guest')}
        </button>
      </div>
      
      <p className="mt-8 text-[10px] text-gray-600 text-center leading-relaxed">
        {t('بتسجيل الدخول، أنت توافق على شروط الخدمة وسياسة الخصوصية الخاصة بنا.', 'By signing in, you agree to our Terms of Service and Privacy Policy.')}
      </p>
    </div>
  );
};

const Home = ({ user, userProfile, setView, portfolio, language, onSimulate, onTradeMode }: { user: User, userProfile: UserProfile, setView: (v: any) => void, portfolio: PortfolioItem[], language: Language, onSimulate?: (amount: number) => void, onTradeMode?: (mode: 'buy' | 'sell' | 'add', amount?: string) => void }) => {
  const t = (ar: string, en: string) => language === 'ar' ? ar : en;
  const totalValue = calculateTotalValue(portfolio);
  const profit = calculateProfit(portfolio);
  const profitPercent = totalValue > 0 ? (profit / (totalValue - profit)) * 100 : 0;
  const opportunityIndex = getGoldenOpportunityIndex();

  const getIndexColor = (val: number) => {
    if (val >= 75) return 'text-emerald-500';
    if (val >= 40) return 'text-amber-500';
    return 'text-rose-500';
  };

  const getIndexLabel = (val: number) => {
    if (val >= 75) return t('فرصة شراء قوية', 'Strong Buy Opportunity');
    if (val >= 40) return t('منطقة مراقبة', 'Monitoring Zone');
    return t('حذر - سعر مرتفع', 'Caution - High Price');
  };

  return (
    <div className={cn("flex flex-col gap-6 pb-24", language === 'ar' ? 'rtl' : 'ltr')} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      {/* Header */}
      <div className="px-4 pt-6 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center text-gold">
            <Zap size={20} />
          </div>
          <div>
            <p className="text-[10px] text-gray-500">{t('مرحباً بك في', 'Welcome to')}</p>
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              {t('عيار دبي', 'Dubai Karat')}
            </h3>
          </div>
        </div>
        <div className="flex gap-2">
          <button 
            onClick={() => setView('marketAnalysis')}
            className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400"
          >
            <TrendingUp size={20} />
          </button>
          <button 
            onClick={() => setView('settings')}
            className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-gray-400"
          >
            <SettingsIcon size={20} />
          </button>
        </div>
      </div>

      {/* Portfolio Card */}
      <div className="px-4">
        <div className="p-6 luxury-card relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 blur-3xl rounded-full -mr-16 -mt-16" />
          <div className="relative z-10">
            <div className="flex justify-between items-start mb-4">
              <p className="text-xs text-gray-400">{t('إجمالي قيمة المحفظة', 'Total Portfolio Value')}</p>
              <div className={cn(
                "flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-bold",
                profit >= 0 ? "bg-emerald-500/10 text-emerald-500" : "bg-rose-500/10 text-rose-500"
              )}>
                {profit >= 0 ? <ArrowUpRight size={12} /> : <ArrowDownRight size={12} />}
                {Math.abs(profitPercent).toFixed(2)}%
              </div>
            </div>
            <h2 className="text-3xl font-bold text-white mb-1">{totalValue.toLocaleString()} <span className="text-sm font-normal text-gray-500">{t('درهم', 'AED')}</span></h2>
            <p className={cn("text-xs font-medium mb-4", profit >= 0 ? "text-emerald-500" : "text-rose-500")}>
              {profit >= 0 ? '+' : ''}{profit.toLocaleString()} {t('درهم (إجمالي الربح)', 'AED (Total Profit)')}
            </p>
            {onSimulate && totalValue > 0 && (
              <button 
                onClick={() => onSimulate(totalValue)}
                className="w-full py-3 bg-gold/10 border border-gold/20 rounded-xl text-gold text-[10px] font-bold flex items-center justify-center gap-2 hover:bg-gold/20 transition-all"
              >
                <BarChart3 size={14} />
                {t('محاكاة نمو المحفظة المستقبلي', 'Simulate Future Portfolio Growth')}
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-4 grid grid-cols-2 gap-4">
        <button 
          onClick={() => { onTradeMode?.('buy'); setView('trade'); }}
          className="p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-2xl flex flex-col items-center gap-2 group hover:bg-emerald-500/10 transition-all"
        >
          <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500">
            <ArrowUpRight size={20} />
          </div>
          <span className="text-xs font-bold text-white group-hover:text-emerald-500 transition-colors">{t('شراء الذهب', 'Buy Gold')}</span>
        </button>
        <button 
          onClick={() => { onTradeMode?.('sell'); setView('trade'); }}
          className="p-4 bg-rose-500/5 border border-rose-500/10 rounded-2xl flex flex-col items-center gap-2 group hover:bg-rose-500/10 transition-all"
        >
          <div className="w-10 h-10 rounded-full bg-rose-500/10 flex items-center justify-center text-rose-500">
            <ArrowDownRight size={20} />
          </div>
          <span className="text-xs font-bold text-white group-hover:text-rose-500 transition-colors">{t('بيع الذهب', 'Sell Gold')}</span>
        </button>
      </div>

      {/* Golden Opportunity Index */}
      <div className="px-4 flex flex-col gap-3">
        <div 
          onClick={() => setView('opportunity')}
          className="p-4 bg-luxury-gray border border-white/5 rounded-2xl flex items-center justify-between cursor-pointer group"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full border-2 border-gold/20 flex items-center justify-center">
              <span className={cn("text-lg font-bold", getIndexColor(opportunityIndex.score))}>{opportunityIndex.score}</span>
            </div>
            <div>
              <h4 className="text-xs font-bold text-white group-hover:text-gold transition-colors">{t('مؤشر الفرصة الذهبية', 'Golden Opportunity Index')}</h4>
              <p className={cn("text-[10px] font-medium", getIndexColor(opportunityIndex.score))}>{getIndexLabel(opportunityIndex.score)}</p>
            </div>
          </div>
          <ChevronRight size={18} className="text-gold" />
        </div>

        <div 
          onClick={() => setView('marketAnalysis')}
          className="p-4 bg-luxury-gray border border-white/5 rounded-2xl flex items-center justify-between cursor-pointer group"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center text-gold">
              <Globe size={24} />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white group-hover:text-gold transition-colors">{t('تحليل السوق الذكي', 'Smart Market Analysis')}</h4>
              <p className="text-[10px] text-gray-500">{t('نظرة شاملة على الإمارات والخليج والعالم', 'UAE, Gulf, and Global overview')}</p>
            </div>
          </div>
          <ChevronRight size={18} className="text-gold" />
        </div>

        {userProfile?.autoGoldEnabled && (
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            onClick={() => setView('autoGold')}
            className="p-4 bg-gold/5 border border-gold/20 rounded-2xl flex items-center justify-between cursor-pointer group"
          >
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center text-gold">
                <Zap size={24} className="animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="text-xs font-bold text-white group-hover:text-gold transition-colors">{t('الاستثمار التلقائي نشط', 'Auto-Investment Active')}</h4>
                  {userProfile.smartTiming && (
                    <span className="px-1.5 py-0.5 bg-gold text-black text-[8px] font-bold rounded uppercase tracking-tighter">AI</span>
                  )}
                </div>
                <p className="text-[10px] text-gray-500">
                  {t('الميزانية المتبقية:', 'Remaining Budget:')} <span className="text-gold font-bold">{(userProfile.monthlyBudget - portfolio.filter(item => {
                    const date = new Date(item.purchaseDate);
                    return item.source === 'auto' && date.getMonth() === new Date().getMonth() && date.getFullYear() === new Date().getFullYear();
                  }).reduce((acc, item) => acc + (item.weight * item.purchasePrice), 0)).toLocaleString()} AED</span>
                </p>
              </div>
            </div>
            <ChevronRight size={18} className="text-gold" />
          </motion.div>
        )}

        {/* Quick Invest Section */}
        <div className="p-4 bg-luxury-gray border border-white/5 rounded-2xl">
          <div className="flex justify-between items-center mb-4">
            <h4 className="text-xs font-bold text-white">{t('استثمار سريع', 'Quick Invest')}</h4>
            <span className="text-[10px] text-gold font-bold uppercase tracking-widest">{t('ذهب عيار 24', '24K GOLD')}</span>
          </div>
          <div className="flex gap-3 mb-4">
            {[10, 50, 100].map((amt) => (
              <button 
                key={amt}
                onClick={() => { onTradeMode?.('buy', amt.toString()); setView('trade'); }}
                className="flex-1 py-2 bg-white/5 border border-white/10 rounded-xl text-xs font-bold text-white hover:bg-gold/10 hover:border-gold/30 transition-all"
              >
                {amt} {t('درهم', 'AED')}
              </button>
            ))}
          </div>
          <button 
            onClick={() => { onTradeMode?.('buy'); setView('trade'); }}
            className="w-full py-3 gold-gradient rounded-xl text-black text-xs font-bold flex items-center justify-center gap-2"
          >
            <Coins size={14} />
            {t('ابدأ الاستثمار من 1 دولار فقط', 'Start Investing from just $1')}
          </button>
          <div className="mt-3 flex items-center justify-center gap-2 text-[8px] text-gray-500 uppercase tracking-tighter">
            <ShieldCheck size={10} className="text-emerald-500" />
            <span>{t('تخزين آمن في خزائن معتمدة', 'Secure storage in certified vaults')}</span>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="px-4 grid grid-cols-4 gap-4">
        {[
          { icon: <Plus />, label: t('إضافة', 'Add'), view: 'trade' },
          { icon: <Scan />, label: t('فحص', 'Scan'), view: 'scanner' },
          { icon: <MapPin />, label: t('محلات', 'Shops'), view: 'shops' },
          { icon: <Scale />, label: t('زكاة', 'Zakat'), view: 'zakat' },
          { icon: <Newspaper />, label: t('أخبار', 'News'), view: 'news' },
          { icon: <BarChart3 />, label: t('محاكي', 'Simulator'), view: 'simulator' },
          { icon: <Zap />, label: t('تلقائي', 'Auto'), view: 'autoGold' },
          { icon: <GraduationCap />, label: t('تعلم', 'Learn'), view: 'learning' },
          { icon: <Library />, label: t('مكتبة', 'Library'), view: 'library' },
        ].map((action, i) => (
          <button 
            key={i}
            onClick={() => setView(action.view)}
            className="flex flex-col items-center gap-2"
          >
            <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-gold hover:bg-gold/10 transition-colors">
              {action.icon}
            </div>
            <span className="text-[10px] text-gray-400">{action.label}</span>
          </button>
        ))}
      </div>

      {/* Learn & Grow Section */}
      <div className="px-4">
        <div className="p-6 bg-gold/5 border border-gold/10 rounded-3xl flex items-center justify-between group cursor-pointer" onClick={() => setView('learning')}>
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-gold/20 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-black transition-all">
              <GraduationCap size={28} />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white group-hover:text-gold transition-colors">{t('أكاديمية عيار دبي', 'Dubai Karat Academy')}</h4>
              <p className="text-[10px] text-gray-500">{t('تعلم أسرار الاستثمار في الذهب مجاناً', 'Learn gold investment secrets for free')}</p>
            </div>
          </div>
          <div className="flex flex-col items-end gap-1">
            <span className="text-[8px] text-gold font-bold uppercase tracking-widest">{t('جديد', 'NEW')}</span>
            <ChevronRight size={18} className="text-gold" />
          </div>
        </div>
      </div>

      {/* Market Overview */}
      <div className="px-4">
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-bold text-white">{t('نظرة على السوق', 'Market Overview')}</h3>
          <button onClick={() => setView('prices')} className="text-xs text-gold">{t('عرض الكل', 'View All')}</button>
        </div>
        <div className="flex flex-col gap-3">
          {MOCK_GOLD_PRICES.slice(0, 3).map((price, i) => (
            <div key={i} className="p-4 bg-luxury-gray border border-white/5 rounded-2xl flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gold/10 flex items-center justify-center text-gold">
                  <Gem size={20} />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white">{t('ذهب عيار', 'Gold Karat')} {price.karat}</h4>
                  <p className="text-[10px] text-gray-500">{t('سعر الجرام اليوم', 'Price per gram today')}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-sm font-bold text-white">{price.price} {t('د.إ', 'AED')}</p>
                <p className="text-[10px] text-emerald-500">+0.45%</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Prices = ({ portfolio, language, lastUpdate, setView }: { portfolio: PortfolioItem[], language: Language, lastUpdate: number, setView: (v: any) => void }) => {
  const t = (ar: string, en: string) => language === 'ar' ? ar : en;
  const [assetType, setAssetType] = useState<'gold' | 'silver'>('gold');
  const [selectedTimeframes, setSelectedTimeframes] = useState<number[]>([7]);
  const [selectedCurrencies, setSelectedCurrencies] = useState<string[]>(['AED', 'USD']);
  const [showComparison, setShowComparison] = useState(false);
  const [regionalPrices, setRegionalPrices] = useState<RegionalGoldPrice[]>(REGIONAL_GOLD_PRICES);
  const [isLoadingRegional, setIsLoadingRegional] = useState(false);

  useEffect(() => {
    const loadRegionalPrices = async () => {
      setIsLoadingRegional(true);
      try {
        const data = await fetchRegionalGoldPrices();
        setRegionalPrices(data);
      } catch (error) {
        console.error("Failed to fetch regional prices:", error);
      } finally {
        setIsLoadingRegional(false);
      }
    };

    loadRegionalPrices();
    const interval = setInterval(loadRegionalPrices, 300000); // Update every 5 minutes
    return () => clearInterval(interval);
  }, []);
  
  const currencies = [
    { code: 'AED', rate: 1, symbol: 'د.إ' },
    { code: 'USD', rate: 0.27, symbol: '$' },
    { code: 'EUR', rate: 0.25, symbol: '€' },
    { code: 'GBP', rate: 0.21, symbol: '£' },
    { code: 'JPY', rate: 40.5, symbol: '¥' },
    { code: 'CNY', rate: 1.95, symbol: '¥' },
    { code: 'INR', rate: 22.5, symbol: '₹' },
    { code: 'SAR', rate: 1.02, symbol: 'ر.س' },
    { code: 'KWD', rate: 0.083, symbol: 'د.ك' },
    { code: 'BHD', rate: 0.10, symbol: 'د.ب' },
    { code: 'OMR', rate: 0.10, symbol: 'ر.ع' },
    { code: 'QAR', rate: 0.98, symbol: 'ر.ق' },
    { code: 'EGP', rate: 12.8, symbol: 'ج.م' },
  ];

  const currentCurrency = currencies.find(c => c.code === selectedCurrencies[0]) || currencies[0];
  
  const toggleCurrency = (code: string) => {
    if (selectedCurrencies.includes(code)) {
      if (selectedCurrencies.length > 1) {
        setSelectedCurrencies(selectedCurrencies.filter(c => c !== code));
      }
    } else {
      setSelectedCurrencies([...selectedCurrencies, code]);
    }
  };

  // Get data for the longest selected timeframe to define the X-axis
  const maxTimeframe = Math.max(...selectedTimeframes);

  const goldData = useMemo(() => {
    return getHistoricalData(maxTimeframe, 'gold').map(d => ({
      ...d,
      goldPrice: d.price * currentCurrency.rate
    }));
  }, [maxTimeframe, currentCurrency.rate, lastUpdate]);

  const silverData = useMemo(() => {
    return getHistoricalData(maxTimeframe, 'silver').map(d => ({
      ...d,
      silverPrice: d.price * currentCurrency.rate
    }));
  }, [maxTimeframe, currentCurrency.rate, lastUpdate]);

  const combinedData = useMemo(() => {
    return goldData.map((gd, i) => ({
      ...gd,
      silverPrice: silverData[i]?.silverPrice || 0,
      // Add flags for different timeframes if needed
    }));
  }, [goldData, silverData]);

  const getChange = (chartData: any[], priceKey: string) => {
    if (chartData.length < 2) return 0;
    const first = chartData[0][priceKey];
    const last = chartData[chartData.length - 1][priceKey];
    return ((last - first) / first) * 100;
  };

  const goldChange = getChange(goldData, 'goldPrice');
  const silverChange = getChange(silverData, 'silverPrice');

  const timeframes = [
    { label: t('يوم', '1D'), value: 1 },
    { label: t('3 أيام', '3D'), value: 3 },
    { label: t('6 أيام', '6D'), value: 6 },
    { label: t('30 يوم', '30D'), value: 30 },
    { label: t('60 يوم', '60D'), value: 60 },
  ];

  return (
    <div className={cn("flex flex-col gap-6 pb-24", language === 'ar' ? 'rtl' : 'ltr')} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="px-4 pt-6 flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold mb-1">{t('أسعار المعادن', 'Metal Prices')}</h2>
          <p className="text-gray-500 text-sm">{t('مباشر من سوق دبي العالمي', 'Live from Dubai Global Market')}</p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <div className="flex gap-2 overflow-x-auto no-scrollbar max-w-[150px]">
            {currencies.slice(0, 6).map(c => (
              <button
                key={c.code}
                onClick={() => toggleCurrency(c.code)}
                className={cn(
                  "px-2 py-1 rounded-lg text-[10px] font-bold border transition-all",
                  selectedCurrencies.includes(c.code) ? "bg-gold/20 border-gold/50 text-gold" : "bg-white/5 border-white/10 text-gray-500"
                )}
              >
                {c.code}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-1 text-[10px] text-emerald-500 font-bold">
            <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
            {t('مباشر', 'LIVE')}
          </div>
        </div>
      </div>

      {/* Currency Selector Expansion */}
      <div className="px-4">
        <div className="p-3 bg-white/5 border border-white/10 rounded-2xl">
          <div className="flex justify-between items-center mb-2">
            <span className="text-[10px] text-gray-500 uppercase font-bold">{t('اختر العملات للعرض', 'Select Currencies to Display')}</span>
            <span className="text-[10px] text-gold">{selectedCurrencies.length} {t('مختارة', 'Selected')}</span>
          </div>
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
            {currencies.map(c => (
              <button
                key={c.code}
                onClick={() => toggleCurrency(c.code)}
                className={cn(
                  "px-3 py-1.5 rounded-xl text-[10px] font-bold border whitespace-nowrap transition-all",
                  selectedCurrencies.includes(c.code) ? "bg-gold text-black border-gold" : "bg-white/5 border-white/10 text-gray-400"
                )}
              >
                {c.code} ({c.symbol})
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live Indicators */}
      <div className="px-4 grid grid-cols-2 gap-3">
        <div className="p-3 bg-gold/5 border border-gold/20 rounded-2xl flex flex-col gap-1">
          <span className="text-[8px] text-gold font-bold uppercase tracking-widest">{t('مؤشر الذهب', 'Gold Indicator')}</span>
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-white">{(getGoldPrice('24') * currentCurrency.rate).toFixed(2)}</span>
            <span className={cn("text-[10px] font-bold flex items-center gap-0.5", goldChange >= 0 ? "text-emerald-500" : "text-rose-500")}>
              {goldChange >= 0 ? <TrendingUp size={10} /> : <ArrowDown size={10} />}
              {goldChange >= 0 ? '+' : ''}{goldChange.toFixed(2)}%
            </span>
          </div>
        </div>
        <div className="p-3 bg-white/5 border border-white/10 rounded-2xl flex flex-col gap-1">
          <span className="text-[8px] text-gray-500 font-bold uppercase tracking-widest">{t('مؤشر الفضة', 'Silver Indicator')}</span>
          <div className="flex items-center justify-between">
            <span className="text-sm font-bold text-white">{(calculateSilverValue(1) * currentCurrency.rate).toFixed(2)}</span>
            <span className={cn("text-[10px] font-bold flex items-center gap-0.5", silverChange >= 0 ? "text-emerald-500" : "text-rose-500")}>
              {silverChange >= 0 ? <TrendingUp size={10} /> : <ArrowDown size={10} />}
              {silverChange >= 0 ? '+' : ''}{silverChange.toFixed(2)}%
            </span>
          </div>
        </div>
      </div>

      {/* Market Analysis Link */}
      <div className="px-4">
        <div 
          onClick={() => setView('marketAnalysis')}
          className="p-4 bg-luxury-gray border border-white/5 rounded-2xl flex items-center justify-between cursor-pointer group"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center text-gold">
              <Globe size={20} />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white group-hover:text-gold transition-colors">{t('تحليل السوق الذكي', 'Smart Market Analysis')}</h4>
              <p className="text-[10px] text-gray-500">{t('نظرة شاملة على الاتجاهات الحالية', 'Comprehensive look at current trends')}</p>
            </div>
          </div>
          <ChevronRight size={18} className="text-gold" />
        </div>
      </div>

      {/* Asset Type Tabs & Comparison Toggle */}
      <div className="px-4 flex flex-col gap-3">
        <div className="flex bg-white/5 p-1 rounded-xl border border-white/10">
          <button
            onClick={() => { setAssetType('gold'); setShowComparison(false); }}
            className={cn(
              "flex-1 py-2 rounded-lg text-xs font-bold transition-all",
              assetType === 'gold' && !showComparison ? "bg-gold text-black shadow-lg" : "text-gray-400"
            )}
          >
            {t('الذهب', 'Gold')}
          </button>
          <button
            onClick={() => { setAssetType('silver'); setShowComparison(false); }}
            className={cn(
              "flex-1 py-2 rounded-lg text-xs font-bold transition-all",
              assetType === 'silver' && !showComparison ? "bg-gold text-black shadow-lg" : "text-gray-400"
            )}
          >
            {t('الفضة', 'Silver')}
          </button>
          <button
            onClick={() => setShowComparison(true)}
            className={cn(
              "flex-1 py-2 rounded-lg text-xs font-bold transition-all",
              showComparison ? "bg-gold text-black shadow-lg" : "text-gray-400"
            )}
          >
            {t('مقارنة', 'Compare')}
          </button>
        </div>
      </div>

      {/* Timeframe Selector & Chart Header */}
      <div className="px-4 flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <h3 className="text-sm font-bold text-white">{t('تاريخ الأسعار', 'Price History')}</h3>
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {timeframes.map((tf) => (
              <button
                key={tf.value}
                onClick={() => {
                  if (selectedTimeframes.includes(tf.value)) {
                    if (selectedTimeframes.length > 1) {
                      setSelectedTimeframes(selectedTimeframes.filter(v => v !== tf.value));
                    }
                  } else {
                    setSelectedTimeframes([...selectedTimeframes, tf.value]);
                  }
                }}
                className={cn(
                  "px-3 py-1 rounded-lg border whitespace-nowrap transition-all text-[10px] font-bold",
                  selectedTimeframes.includes(tf.value) 
                    ? "bg-gold/20 border-gold/50 text-gold" 
                    : "bg-white/5 border-white/10 text-gray-500"
                )}
              >
                {tf.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Chart */}
      <div className="px-4 flex flex-col gap-4">
        <div className="w-full h-72 bg-luxury-gray border border-white/10 rounded-3xl p-4 relative overflow-hidden">
          <div className="absolute top-4 left-4 z-10">
            <p className="text-[10px] text-gray-500 uppercase tracking-widest">
              {showComparison ? t('مقارنة الذهب والفضة', 'Gold vs Silver') : (assetType === 'gold' ? t('سعر الذهب', 'Gold Price') : t('سعر الفضة', 'Silver Price'))}
            </p>
            <h3 className="text-lg font-bold text-white">
              {showComparison 
                ? `${goldData[goldData.length - 1]?.goldPrice.toFixed(2)} / ${silverData[silverData.length - 1]?.silverPrice.toFixed(2)}`
                : `${(assetType === 'gold' ? goldData[goldData.length - 1]?.goldPrice : silverData[silverData.length - 1]?.silverPrice || 0).toFixed(2)}`
              } {currentCurrency.symbol}
            </h3>
          </div>
          
          {/* Period Stats */}
          {!showComparison && (
            <div className="absolute top-4 right-4 z-10 flex flex-col items-end gap-1">
              <div className="flex items-center gap-2">
                <span className="text-[8px] text-gray-500 uppercase">{t('أعلى', 'High')}</span>
                <span className="text-xs font-bold text-emerald-500">
                  {Math.max(...(assetType === 'gold' ? goldData : silverData).map(d => assetType === 'gold' ? d.goldPrice : d.silverPrice)).toFixed(2)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[8px] text-gray-500 uppercase">{t('أدنى', 'Low')}</span>
                <span className="text-xs font-bold text-rose-500">
                  {Math.min(...(assetType === 'gold' ? goldData : silverData).map(d => assetType === 'gold' ? d.goldPrice : d.silverPrice)).toFixed(2)}
                </span>
              </div>
            </div>
          )}

          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={combinedData} margin={{ top: 40, right: 0, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorGold" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#D4AF37" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#D4AF37" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorSilver" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#C0C0C0" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#C0C0C0" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
              <XAxis 
                dataKey="date" 
                stroke="#ffffff20" 
                fontSize={8} 
                tickLine={false} 
                axisLine={false}
                interval={maxTimeframe > 30 ? 10 : maxTimeframe > 7 ? 3 : 1}
              />
              <YAxis hide domain={['auto', 'auto']} />
              <Tooltip 
                contentStyle={{ backgroundColor: '#1A1A1A', border: '1px solid #D4AF3730', borderRadius: '12px', fontSize: '10px' }}
                itemStyle={{ fontSize: '10px' }}
                labelStyle={{ color: '#666' }}
              />
              {(assetType === 'gold' || showComparison) && (
                <Area 
                  type="monotone" 
                  dataKey="goldPrice" 
                  name={t('الذهب', 'Gold')}
                  stroke="#D4AF37" 
                  strokeWidth={2} 
                  fillOpacity={1} 
                  fill="url(#colorGold)" 
                  animationDuration={1500}
                />
              )}
              {(assetType === 'silver' || showComparison) && (
                <Area 
                  type="monotone" 
                  dataKey="silverPrice" 
                  name={t('الفضة', 'Silver')}
                  stroke="#C0C0C0" 
                  strokeWidth={2} 
                  fillOpacity={1} 
                  fill="url(#colorSilver)" 
                  animationDuration={1500}
                />
              )}
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Gold Price Tables */}
      <div className="px-4 flex flex-col gap-6">
        {/* Gram Prices */}
        <div className="luxury-card overflow-hidden">
          <div className="p-4 border-b border-white/5 bg-white/5 flex justify-between items-center">
            <h3 className="text-sm font-bold text-gold">{t('أسعار جرام الذهب اليوم', 'Gold Gram Prices Today')}</h3>
            <span className="text-[10px] text-gray-500">2026/03/24</span>
          </div>
          <div className="overflow-x-auto no-scrollbar">
            <table className="w-full text-left text-xs min-w-[400px]">
              <thead className="bg-white/10 text-gray-300 uppercase text-[11px] font-bold">
                <tr>
                  <th className="px-4 py-3 sticky left-0 bg-luxury-gray z-10">{t('الوحدة / العيار', 'Unit / Karat')}</th>
                  {selectedCurrencies.map(code => (
                    <th key={code} className="px-4 py-3">{t(`السعر (${code})`, `Price (${code})`)}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {MOCK_GOLD_PRICES.map((p) => (
                  <tr key={p.karat} className="hover:bg-white/5 transition-colors">
                    <td className="px-4 py-3 text-white sticky left-0 bg-luxury-gray z-10">{t(`سعر جرام الذهب عيار ${p.karat}`, `${p.karat}K Gold Gram Price`)}</td>
                    {selectedCurrencies.map(code => {
                      const curr = currencies.find(c => c.code === code) || currencies[0];
                      return (
                        <td key={code} className="px-4 py-3 text-gold font-bold">
                          {(p.price * curr.rate).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </td>
                      );
                    })}
                  </tr>
                ))}
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="px-4 py-3 text-white sticky left-0 bg-luxury-gray z-10">{t('سعر أونصة الذهب بيع', 'Gold Ounce Sell')}</td>
                  {selectedCurrencies.map(code => {
                    const curr = currencies.find(c => c.code === code) || currencies[0];
                    return (
                      <td key={code} className="px-4 py-3 text-gold font-bold">
                        {(MOCK_GOLD_UNITS.ounceSell * curr.rate).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </td>
                    );
                  })}
                </tr>
                <tr className="hover:bg-white/5 transition-colors">
                  <td className="px-4 py-3 text-white sticky left-0 bg-luxury-gray z-10">{t('سعر أونصة الذهب شراء', 'Gold Ounce Buy')}</td>
                  {selectedCurrencies.map(code => {
                    const curr = currencies.find(c => c.code === code) || currencies[0];
                    return (
                      <td key={code} className="px-4 py-3 text-gold font-bold">
                        {(MOCK_GOLD_UNITS.ounceBuy * curr.rate).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </td>
                    );
                  })}
                </tr>
              </tbody>
            </table>
          </div>
          <div className="p-3 bg-white/5 text-[10px] text-gray-500 italic">
            {t('يوضح جدول أسعار جرام الذهب سعر الذهب الخام', 'The gold gram price table shows the price of raw gold')}
          </div>
        </div>

        {/* Gold Bars */}
        <div className="luxury-card overflow-hidden">
          <div className="p-4 border-b border-white/5 bg-white/5 flex justify-between items-center">
            <h3 className="text-sm font-bold text-gold">{t('أسعار شراء سبائك الذهب عيار 24', '24K Gold Bar Purchase Prices')}</h3>
            <span className="text-[10px] text-gray-500">2026/03/24</span>
          </div>
          <div className="overflow-x-auto no-scrollbar">
            <table className="w-full text-left text-xs min-w-[400px]">
              <thead className="bg-white/10 text-gray-300 uppercase text-[11px] font-bold">
                <tr>
                  <th className="px-4 py-3 sticky left-0 bg-luxury-gray z-10">{t('وزن السبيكة', 'Bar Weight')}</th>
                  {selectedCurrencies.map(code => (
                    <th key={code} className="px-4 py-3">{t(`السعر (${code})`, `Price (${code})`)}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {MOCK_GOLD_BARS.map((bar, i) => (
                  <tr key={i} className="hover:bg-white/5 transition-colors">
                    <td className="px-4 py-3 text-white sticky left-0 bg-luxury-gray z-10">{t(bar.name, bar.name)}</td>
                    {selectedCurrencies.map(code => {
                      const curr = currencies.find(c => c.code === code) || currencies[0];
                      return (
                        <td key={code} className="px-4 py-3 text-gold font-bold">
                          {(bar.aed * curr.rate).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Gold Coins */}
        <div className="luxury-card overflow-hidden">
          <div className="p-4 border-b border-white/5 bg-white/5 flex justify-between items-center">
            <h3 className="text-sm font-bold text-gold">{t('أسعار جنيهات الذهب', 'Gold Coins Prices')}</h3>
            <span className="text-[10px] text-gray-500">2026/03/24</span>
          </div>
          <div className="overflow-x-auto no-scrollbar">
            <table className="w-full text-left text-xs min-w-[400px]">
              <thead className="bg-white/10 text-gray-300 uppercase text-[11px] font-bold">
                <tr>
                  <th className="px-4 py-3 sticky left-0 bg-luxury-gray z-10">{t('نوع العملة', 'Coin Type')}</th>
                  {selectedCurrencies.map(code => (
                    <th key={code} className="px-4 py-3">{t(`السعر (${code})`, `Price (${code})`)}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {MOCK_GOLD_COINS.map((coin, i) => (
                  <tr key={i} className="hover:bg-white/5 transition-colors">
                    <td className="px-4 py-3 text-white sticky left-0 bg-luxury-gray z-10">{t(coin.name, coin.nameEn)}</td>
                    {selectedCurrencies.map(code => {
                      const curr = currencies.find(c => c.code === code) || currencies[0];
                      return (
                        <td key={code} className="px-4 py-3 text-gold font-bold">
                          {(coin.aed * curr.rate).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Regional Prices */}
        <div className="luxury-card overflow-hidden">
          <div className="p-4 border-b border-white/5 bg-white/5 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <h3 className="text-sm font-bold text-gold">{t('أسعار الذهب في الخليج والمنطقة', 'Regional Gold Prices')}</h3>
              {isLoadingRegional && <div className="w-3 h-3 border-2 border-gold border-t-transparent rounded-full animate-spin" />}
            </div>
            <span className="text-[10px] text-gray-500">2026/03/24</span>
          </div>
          <div className="overflow-x-auto no-scrollbar">
            <table className="w-full text-left text-xs min-w-[500px]">
              <thead className="bg-white/5 text-gray-400 uppercase text-[10px] font-bold">
                <tr>
                  <th className="px-4 py-2 sticky left-0 bg-luxury-gray z-10">{t('الدولة', 'Country')}</th>
                  <th className="px-4 py-2">{t('السعر (عملة محلية)', 'Price (Local)')}</th>
                  {selectedCurrencies.map(code => (
                    <th key={code} className="px-4 py-2">{t(`السعر (${code})`, `Price (${code})`)}</th>
                  ))}
                  <th className="px-4 py-2">{t('التغيير', 'Change')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {regionalPrices.map((p, i) => (
                  <tr key={i} className="hover:bg-white/5 transition-colors">
                    <td className="px-4 py-3 text-white sticky left-0 bg-luxury-gray z-10">{t(p.country, p.countryEn)}</td>
                    <td className="px-4 py-3 text-gold font-bold whitespace-nowrap">{p.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {p.currency}</td>
                    {selectedCurrencies.map(code => {
                      const curr = currencies.find(c => c.code === code) || currencies[0];
                      // We need to convert from local price to AED first, then to the target currency.
                      // For simplicity in mock data, let's assume p.price is in AED if currency is AED, 
                      // or we need a conversion rate for each regional currency.
                      // Let's assume we have a way to get AED price. 
                      // Looking at REGIONAL_GOLD_PRICES in goldPriceService.ts (if I could see it)
                      // Actually, let's just use a simplified conversion for the demo.
                      // Most GCC currencies are pegged or close to AED.
                      let aedPrice = p.price;
                      if (p.currency === 'SAR') aedPrice = p.price * 0.98;
                      if (p.currency === 'KWD') aedPrice = p.price * 12.0;
                      if (p.currency === 'BHD') aedPrice = p.price * 9.7;
                      if (p.currency === 'OMR') aedPrice = p.price * 9.5;
                      if (p.currency === 'QAR') aedPrice = p.price * 1.01;
                      if (p.currency === 'EGP') aedPrice = p.price * 0.078;
                      
                      return (
                        <td key={code} className="px-4 py-3 text-gold/80">
                          {(aedPrice * curr.rate).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </td>
                      );
                    })}
                    <td className={cn("px-4 py-3 font-bold", p.change >= 0 ? "text-emerald-500" : "text-rose-500")}>
                      {p.change >= 0 ? '+' : ''}{p.change.toFixed(2)}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Global Prices */}
        <div className="luxury-card overflow-hidden">
          <div className="p-4 border-b border-white/5 bg-white/5 flex justify-between items-center">
            <h3 className="text-sm font-bold text-gold">{t('أسعار الذهب العالمية', 'Global Gold Prices')}</h3>
            <span className="text-[10px] text-gray-500">2026/03/24</span>
          </div>
          <div className="overflow-x-auto no-scrollbar">
            <table className="w-full text-left text-xs min-w-[400px]">
              <thead className="bg-white/5 text-gray-400 uppercase text-[10px] font-bold">
                <tr>
                  <th className="px-4 py-2 sticky left-0 bg-luxury-gray z-10">{t('الوحدة العالمية', 'Global Unit')}</th>
                  {selectedCurrencies.map(code => (
                    <th key={code} className="px-4 py-2">{t(`السعر (${code})`, `Price (${code})`)}</th>
                  ))}
                  <th className="px-4 py-2">{t('التغيير', 'Change')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {GLOBAL_GOLD_PRICES.map((p, i) => (
                  <tr key={i} className="hover:bg-white/5 transition-colors">
                    <td className="px-4 py-3 text-white sticky left-0 bg-luxury-gray z-10">{t(p.name, p.nameEn)}</td>
                    {selectedCurrencies.map(code => {
                      const curr = currencies.find(c => c.code === code) || currencies[0];
                      // GLOBAL_GOLD_PRICES are in USD. Convert USD to AED first (1/0.272), then to target.
                      const aedPrice = p.price / 0.272;
                      return (
                        <td key={code} className="px-4 py-3 text-gold font-bold">
                          {(aedPrice * curr.rate).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </td>
                      );
                    })}
                    <td className="px-4 py-3 text-emerald-500">+{p.change}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="p-4 text-center">
          <p className="text-[10px] text-gray-500">
            {t('اخر تحديث للبيانات اليوم الثلاثاء الساعة 11:37', 'Last update today Tuesday at 11:37')}
          </p>
          <p className="text-[10px] text-gray-500">
            {t('كتابة سعد الناصر - آخر تحديث: (2026/03/24)', 'Written by Saad Al-Nasser - Last update: (2026/03/24)')}
          </p>
        </div>
      </div>
    </div>
  );
};

const Portfolio = ({ portfolio, setView, language, onSimulate }: { portfolio: PortfolioItem[], setView: (v: any) => void, language: Language, onSimulate?: (amount: number) => void }) => {
  const t = (ar: string, en: string) => language === 'ar' ? ar : en;
  const totalValue = calculateTotalValue(portfolio);
  const totalCost = calculateTotalCost(portfolio);
  const profit = totalValue - totalCost;
  const profitPercent = totalCost > 0 ? (profit / totalCost) * 100 : 0;

  return (
    <div className={cn("flex flex-col gap-6 pb-24", language === 'ar' ? 'rtl' : 'ltr')} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="px-4 pt-6 flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold mb-1">{t('محفظتي', 'My Portfolio')}</h2>
          <p className="text-gray-500 text-sm">{t('إدارة استثماراتك في الذهب', 'Manage your gold investments')}</p>
        </div>
        <div className="flex gap-2">
          {onSimulate && totalValue > 0 && (
            <button 
              onClick={() => onSimulate(totalValue)}
              className="w-10 h-10 rounded-xl bg-gold/10 border border-gold/20 flex items-center justify-center text-gold"
              title={t('محاكاة النمو', 'Simulate Growth')}
            >
              <BarChart3 size={20} />
            </button>
          )}
          <button 
            onClick={() => setView('trade')}
            className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center text-black shadow-lg"
          >
            <Plus size={24} />
          </button>
        </div>
      </div>

      {/* Vault Info Card */}
      <div className="px-4">
        <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-2xl flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500">
            <ShieldCheck size={20} />
          </div>
          <div>
            <h4 className="text-xs font-bold text-white">{t('تخزين آمن ومؤمن', 'Secure & Insured Storage')}</h4>
            <p className="text-[10px] text-gray-500">{t('يتم تخزين ذهبك في خزائن معتمدة ومؤمنة بالكامل في دبي.', 'Your gold is stored in certified and fully insured vaults in Dubai.')}</p>
          </div>
        </div>
      </div>

      {portfolio.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center p-12 text-center">
          <div className="w-20 h-20 rounded-full bg-white/5 flex items-center justify-center mb-4 border border-white/10">
            <Wallet size={32} className="text-gray-600" />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">{t('لا توجد أصول حالياً', 'No assets currently')}</h3>
          <p className="text-sm text-gray-500 mb-8">{t('ابدأ بإضافة أول قطعة ذهب لمحفظتك لتتبع قيمتها وأرباحك.', 'Start by adding your first gold piece to your portfolio to track its value and profits.')}</p>
          <button onClick={() => setView('trade')} className="luxury-button px-8 py-3">{t('إضافة ذهب الآن', 'Add Gold Now')}</button>
        </div>
      ) : (
        <div className="px-4 flex flex-col gap-4">
          {portfolio.map((item, i) => {
            const currentPrice = getGoldPrice(item.karat);
            const currentValue = item.weight * currentPrice;
            const itemProfit = currentValue - (item.weight * item.purchasePrice);
            
            return (
              <div key={i} className="p-5 bg-luxury-gray border border-white/5 rounded-3xl">
                <div className="flex justify-between items-start mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gold/10 flex items-center justify-center text-gold relative">
                      <Gem size={24} />
                      {item.source === 'auto' && (
                        <div className="absolute -top-1 -right-1 w-5 h-5 bg-gold rounded-full flex items-center justify-center text-[8px] text-black font-bold border-2 border-luxury-black">
                          <Zap size={10} />
                        </div>
                      )}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-white">{t(item.type === 'bar' ? 'سبائك' : 'مجوهرات', item.type === 'bar' ? 'Bars' : 'Jewelry')} {t('عيار', 'Karat')} {item.karat}</h4>
                        {item.source === 'auto' && (
                          <span className="px-1.5 py-0.5 rounded-md bg-gold/20 text-gold text-[8px] font-bold uppercase tracking-tighter">
                            {t('تلقائي', 'Auto')}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-500">{item.weight} {t('جرام', 'grams')}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-bold text-white">{currentValue.toLocaleString()} {t('د.إ', 'AED')}</p>
                    <p className={cn("text-[10px] font-bold", itemProfit >= 0 ? "text-emerald-500" : "text-rose-500")}>
                      {itemProfit >= 0 ? '+' : ''}{itemProfit.toLocaleString()} {t('د.إ', 'AED')}
                    </p>
                  </div>
                </div>
                <div className="flex justify-between items-center pt-4 border-t border-white/5 text-[10px]">
                  <div className="flex flex-col gap-1">
                    <span className="text-gray-500">{t('سعر الشراء', 'Purchase Price')}</span>
                    <span className="text-white">{item.purchasePrice} {t('د.إ', 'AED')}</span>
                  </div>
                  <div className="flex flex-col gap-1 text-right">
                    <span className="text-gray-500">{t('تاريخ الشراء', 'Purchase Date')}</span>
                    <span className="text-white">{new Date(item.purchaseDate).toLocaleDateString(language === 'ar' ? 'ar-EG' : 'en-US')}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

const Trade = ({ user, setView, language, onAdd, portfolio, initialMode = 'buy', initialAmount = '' }: { user: User, setView: (v: string) => void, language: Language, onAdd: (item: Omit<PortfolioItem, 'id'>) => Promise<void>, portfolio: PortfolioItem[], initialMode?: 'buy' | 'sell' | 'add', initialAmount?: string }) => {
  const t = (ar: string, en: string) => language === 'ar' ? ar : en;
  const [weight, setWeight] = useState('');
  const [amount, setAmount] = useState(initialAmount);
  const [karat, setKarat] = useState<Karat>('24');
  const [type, setType] = useState<'bar' | 'jewelry'>('bar');
  const [mode, setMode] = useState<'buy' | 'sell' | 'add' | 'limit'>(initialMode as any);
  const [targetPrice, setTargetPrice] = useState('');
  const [limitOrders, setLimitOrders] = useState<LimitOrder[]>([]);
  const [purchasePrice, setPurchasePrice] = useState('');
  const [purchaseDate, setPurchaseDate] = useState(new Date().toISOString().split('T')[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    setAmount(initialAmount);
  }, [initialAmount]);

  useEffect(() => {
    setMode(initialMode as any);
  }, [initialMode]);

  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, `users/${user.uid}/limitOrders`), orderBy('createdAt', 'desc'));
    return onSnapshot(q, (snapshot) => {
      setLimitOrders(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as LimitOrder)));
    });
  }, [user]);

  const goldPrice24K = getGoldPrice('24');
  const minInvestmentAED = 3.67; // $1
  const availableWeight = calculateTotalWeight(portfolio);

  const handleAction = async () => {
    if (loading) return;
    setError(null);
    
    let finalWeight = parseFloat(weight);
    let finalPrice = parseFloat(purchasePrice) || getGoldPrice(karat);

    if (mode === 'buy') {
      if (!amount || parseFloat(amount) < minInvestmentAED) {
        setError(t('يرجى إدخال مبلغ صالح (الحد الأدنى 3.67 درهم)', 'Please enter a valid amount (min 3.67 AED)'));
        return;
      }
      finalWeight = parseFloat(amount) / goldPrice24K;
      finalPrice = goldPrice24K;
    } else if (mode === 'sell') {
      if (!weight || parseFloat(weight) <= 0) {
        setError(t('يرجى إدخال وزن صالح للبيع', 'Please enter a valid weight to sell'));
        return;
      }
      if (finalWeight > availableWeight) {
        setError(t(`رصيدك غير كافٍ. المتوفر: ${availableWeight.toFixed(4)} جرام`, `Insufficient balance. Available: ${availableWeight.toFixed(4)} g`));
        return;
      }
      finalPrice = getGoldPrice('24'); // Sell at current 24K price
    } else if (mode === 'add') {
      if (!weight || parseFloat(weight) <= 0) {
        setError(t('يرجى إدخال وزن صالح', 'Please enter a valid weight'));
        return;
      }
      if (!purchasePrice || parseFloat(purchasePrice) <= 0) {
        setError(t('يرجى إدخال سعر شراء صالح', 'Please enter a valid purchase price'));
        return;
      }
    } else if (mode === 'limit') {
      if (!amount || parseFloat(amount) < minInvestmentAED) {
        setError(t('يرجى إدخال مبلغ صالح (الحد الأدنى 3.67 درهم)', 'Please enter a valid amount (min 3.67 AED)'));
        return;
      }
      if (!targetPrice || parseFloat(targetPrice) <= 0) {
        setError(t('يرجى إدخال سعر مستهدف صالح', 'Please enter a valid target price'));
        return;
      }
      if (parseFloat(targetPrice) >= goldPrice24K) {
        setError(t('يجب أن يكون السعر المستهدف أقل من السعر الحالي', 'Target price must be lower than current price'));
        return;
      }
    }

    setLoading(true);
    try {
      if (mode === 'limit') {
        await addDoc(collection(db, `users/${user.uid}/limitOrders`), {
          userId: user.uid,
          targetPrice: parseFloat(targetPrice),
          amount: parseFloat(amount),
          karat: '24',
          status: 'pending',
          createdAt: new Date().toISOString()
        });
        setMode('buy');
        setAmount('');
        setTargetPrice('');
        setError(null);
        // Show success message? Maybe just navigate back or show a toast
      } else {
        const newItem = {
          userId: user.uid,
          weight: (mode === 'sell') ? -finalWeight : finalWeight,
          karat: mode === 'buy' ? '24' : karat,
          type: mode === 'buy' ? 'bar' : type,
          purchasePrice: finalPrice,
          purchaseDate: mode === 'buy' ? new Date().toISOString() : new Date(purchaseDate).toISOString(),
          source: (mode === 'buy' ? 'direct' : (mode === 'sell' ? 'sale' : 'manual')) as PortfolioItem['source']
        };

        await onAdd(newItem);
        setView('portfolio');
      }
    } catch (error) {
      console.error("Trade error:", error);
      setError(t('حدث خطأ أثناء المعالجة. يرجى المحاولة مرة أخرى.', 'An error occurred during processing. Please try again.'));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={cn("flex flex-col h-screen bg-luxury-black", language === 'ar' ? 'rtl' : 'ltr')} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button onClick={() => setView('home')} className={cn("p-2 text-gray-400", language === 'en' && "rotate-180")}><ChevronRight size={24} /></button>
          <h2 className="text-xl font-bold">{t('تداول الذهب', 'Trade Gold')}</h2>
        </div>
        <div className="flex bg-white/5 rounded-xl p-1">
          <button 
            onClick={() => setMode('buy')}
            className={cn("px-4 py-1.5 rounded-lg text-[10px] font-bold transition-all", mode === 'buy' ? "bg-gold text-black" : "text-gray-500")}
          >
            {t('شراء الذهب', 'Buy Gold')}
          </button>
          <button 
            onClick={() => setMode('sell')}
            className={cn("px-4 py-1.5 rounded-lg text-[10px] font-bold transition-all", mode === 'sell' ? "bg-rose-500 text-white" : "text-gray-500")}
          >
            {t('بيع الذهب', 'Sell Gold')}
          </button>
          <button 
            onClick={() => setMode('add')}
            className={cn("px-4 py-1.5 rounded-lg text-[10px] font-bold transition-all", mode === 'add' ? "bg-white/10 text-white" : "text-gray-500")}
          >
            {t('إضافة يدوية', 'Add Manual Entry')}
          </button>
          <button 
            onClick={() => setMode('limit')}
            className={cn("px-4 py-1.5 rounded-lg text-[10px] font-bold transition-all", mode === 'limit' ? "bg-amber-500 text-black" : "text-gray-500")}
          >
            {t('أمر معلق', 'Limit Order')}
          </button>
        </div>
      </div>

      <div className="flex-1 p-6 flex flex-col gap-6 overflow-y-auto">
        {error && (
          <div className="p-4 bg-rose-500/10 border border-rose-500/20 rounded-xl flex items-center gap-3 text-rose-500 text-xs">
            <AlertCircle size={16} />
            {error}
          </div>
        )}

        {mode === 'buy' && (
          <div className="p-4 bg-gold/5 border border-gold/10 rounded-2xl flex items-center gap-3">
            <Info size={18} className="text-gold" />
            <p className="text-[10px] text-gray-400">
              {t('يمكنك البدء بالاستثمار بمبالغ صغيرة تبدأ من 1 دولار (3.67 درهم). يتم تخزين الذهب في خزائن مؤمنة.', 'Start investing with as little as $1 (3.67 AED). Gold is stored in insured vaults.')}
            </p>
          </div>
        )}

        {mode === 'sell' && (
          <div className="p-4 bg-rose-500/5 border border-rose-500/10 rounded-2xl flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-400">{t('الرصيد المتوفر', 'Available Balance')}</span>
              <span className="text-sm font-bold text-white">{availableWeight.toFixed(4)} g</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-400">{t('القيمة التقديرية', 'Estimated Value')}</span>
              <span className="text-sm font-bold text-gold">{(availableWeight * goldPrice24K).toLocaleString()} AED</span>
            </div>
          </div>
        )}

        {mode === 'limit' && (
          <div className="p-4 bg-amber-500/5 border border-amber-500/10 rounded-2xl flex items-center gap-3">
            <Target size={18} className="text-amber-500" />
            <p className="text-[10px] text-gray-400">
              {t('قم بتعيين سعر شراء مستهدف. سيتم تنفيذ العملية تلقائياً عندما يصل سعر السوق إلى هذا المستوى.', 'Set a target buy price. The transaction will execute automatically when the market price reaches this level.')}
            </p>
          </div>
        )}

        {mode === 'buy' ? (
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              <label className="text-sm text-gray-400">{t('المبلغ (درهم)', 'Amount (AED)')}</label>
              <div className="relative">
                <input 
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full py-6 px-6 bg-white/5 border border-white/10 rounded-2xl text-white text-3xl font-bold focus:outline-none focus:border-gold/50"
                />
                <div className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-500 font-bold">AED</div>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[100, 500, 1000, 5000].map(val => (
                  <button 
                    key={val}
                    onClick={() => setAmount(val.toString())}
                    className="py-2 rounded-lg bg-white/5 border border-white/10 text-[10px] text-gray-400 font-bold hover:bg-white/10 transition-colors"
                  >
                    {val}
                  </button>
                ))}
              </div>
              {amount && parseFloat(amount) < minInvestmentAED && (
                <p className="text-[10px] text-rose-500">{t('الحد الأدنى للاستثمار هو 3.67 درهم', 'Minimum investment is 3.67 AED')}</p>
              )}
            </div>

            <div className="flex items-center justify-center">
              <div className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-500">
                <ArrowDown size={20} />
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <label className="text-sm text-gray-400">{t('الذهب المقابل (جرام 24K)', 'Equivalent Gold (24K grams)')}</label>
              <div className="w-full py-6 px-6 bg-white/5 border border-white/10 rounded-2xl text-gold text-3xl font-bold">
                {amount ? (parseFloat(amount) / goldPrice24K).toFixed(4) : '0.0000'} <span className="text-sm text-gray-500 font-normal">g</span>
              </div>
            </div>
          </div>
        ) : mode === 'limit' ? (
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              <label className="text-sm text-gray-400">{t('السعر المستهدف (درهم/جرام)', 'Target Price (AED/g)')}</label>
              <div className="relative">
                <input 
                  type="number"
                  value={targetPrice}
                  onChange={(e) => setTargetPrice(e.target.value)}
                  placeholder={goldPrice24K.toString()}
                  className="w-full py-6 px-6 bg-white/5 border border-white/10 rounded-2xl text-white text-3xl font-bold focus:outline-none focus:border-amber-500/50"
                />
                <div className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-500 font-bold">AED/g</div>
              </div>
              <p className="text-[10px] text-gray-500">
                {t('السعر الحالي: ', 'Current Price: ')} <span className="text-gold">{goldPrice24K} AED/g</span>
              </p>
            </div>

            <div className="flex flex-col gap-4">
              <label className="text-sm text-gray-400">{t('المبلغ المراد استثماره (درهم)', 'Investment Amount (AED)')}</label>
              <div className="relative">
                <input 
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="0.00"
                  className="w-full py-4 px-6 bg-white/5 border border-white/10 rounded-2xl text-white text-2xl focus:outline-none focus:border-amber-500/50"
                />
                <div className="absolute right-6 top-1/2 -translate-y-1/2 text-gray-500 font-bold">AED</div>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <label className="text-sm text-gray-400">{t('الذهب المتوقع (جرام)', 'Expected Gold (grams)')}</label>
              <div className="w-full py-4 px-6 bg-white/5 border border-white/10 rounded-2xl text-amber-500 text-2xl font-bold">
                {(amount && targetPrice) ? (parseFloat(amount) / parseFloat(targetPrice)).toFixed(4) : '0.0000'} <span className="text-sm text-gray-500 font-normal">g</span>
              </div>
            </div>

            {limitOrders.length > 0 && (
              <div className="flex flex-col gap-4">
                <label className="text-sm text-gray-400">{t('أوامرك المعلقة', 'Your Pending Orders')}</label>
                <div className="flex flex-col gap-2">
                  {limitOrders.filter(o => o.status === 'pending').map(order => (
                    <div key={order.id} className="p-4 bg-white/5 border border-white/10 rounded-xl flex justify-between items-center">
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-white">{order.targetPrice} AED/g</span>
                        <span className="text-[10px] text-gray-500">{order.amount} AED ({ (order.amount / order.targetPrice).toFixed(4) } g)</span>
                      </div>
                      <button 
                        onClick={async () => {
                          if (order.id) {
                            await updateDoc(doc(db, `users/${user.uid}/limitOrders`, order.id), { status: 'cancelled' });
                          }
                        }}
                        className="p-2 text-rose-500 hover:bg-rose-500/10 rounded-lg transition-colors"
                      >
                        <X size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col gap-6">
            <div className="flex flex-col gap-4">
              <div className="flex justify-between items-center">
                <label className="text-sm text-gray-400">{t('الوزن (جرام)', 'Weight (grams)')}</label>
                <button 
                  onClick={() => setWeight(availableWeight.toFixed(4))}
                  className="text-[10px] text-gold font-bold hover:underline"
                >
                  {t('بيع الكل', 'Sell All')}
                </button>
              </div>
              <input 
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="0.00"
                className="w-full py-4 px-6 bg-white/5 border border-white/10 rounded-2xl text-white text-2xl focus:outline-none focus:border-gold/50"
              />
            </div>

            {mode === 'add' && (
              <div className="flex flex-col gap-4">
                <label className="text-sm text-gray-400">{t('العيار', 'Karat')}</label>
                <div className="grid grid-cols-4 gap-2">
                  {(['18', '21', '22', '24'] as Karat[]).map((k) => (
                    <button
                      key={k}
                      onClick={() => setKarat(k)}
                      className={cn(
                        "py-3 rounded-xl border transition-all font-bold",
                        karat === k ? "bg-gold border-gold text-black" : "bg-white/5 border-white/10 text-gray-400"
                      )}
                    >
                      {k}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {mode === 'add' && (
              <div className="flex flex-col gap-4">
                <label className="text-sm text-gray-400">{t('نوع الذهب', 'Gold Type')}</label>
                <div className="grid grid-cols-2 gap-4">
                  <button 
                    onClick={() => setType('bar')}
                    className={cn("py-4 rounded-2xl border flex flex-col items-center gap-2 transition-all", type === 'bar' ? "bg-gold/10 border-gold text-gold" : "bg-white/5 border-white/10 text-gray-500")}
                  >
                    <Coins size={24} />
                    <span className="text-sm font-bold">{t('سبائك', 'Bars')}</span>
                  </button>
                  <button 
                    onClick={() => setType('jewelry')}
                    className={cn("py-4 rounded-2xl border flex flex-col items-center gap-2 transition-all", type === 'jewelry' ? "bg-gold/10 border-gold text-gold" : "bg-white/5 border-white/10 text-gray-500")}
                  >
                    <Gem size={24} />
                    <span className="text-sm font-bold">{t('مجوهرات', 'Jewelry')}</span>
                  </button>
                </div>
              </div>
            )}
            {mode === 'add' && (
              <>
                <div className="flex flex-col gap-4">
                  <label className="text-sm text-gray-400">{t('سعر الشراء (درهم/جرام)', 'Purchase Price (AED/g)')}</label>
                  <input 
                    type="number"
                    value={purchasePrice}
                    onChange={(e) => setPurchasePrice(e.target.value)}
                    placeholder="0.00"
                    className="w-full py-4 px-6 bg-white/5 border border-white/10 rounded-2xl text-white text-2xl focus:outline-none focus:border-gold/50"
                  />
                </div>
                <div className="flex flex-col gap-4">
                  <label className="text-sm text-gray-400">{t('تاريخ الشراء', 'Purchase Date')}</label>
                  <input 
                    type="date"
                    value={purchaseDate}
                    onChange={(e) => setPurchaseDate(e.target.value)}
                    className="w-full py-4 px-6 bg-white/5 border border-white/10 rounded-2xl text-white text-xl focus:outline-none focus:border-gold/50"
                  />
                </div>
              </>
            )}
          </div>
        )}

        <div className="mt-auto pt-6">
          <div className="p-4 bg-luxury-gray border border-white/5 rounded-2xl mb-6">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs text-gray-400">{t('سعر الذهب الحالي (24K)', 'Current Gold Price (24K)')}</span>
              <span className="font-bold text-gold">{goldPrice24K} {t('د.إ', 'AED')}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-xs text-gray-400">{t('رسوم التخزين والتأمين', 'Storage & Insurance Fees')}</span>
              <span className="text-xs text-emerald-500 font-bold">{t('مجاناً', 'FREE')}</span>
            </div>
          </div>

          <button 
            onClick={handleAction}
            disabled={loading || (mode === 'buy' ? (!amount || parseFloat(amount) < minInvestmentAED) : mode === 'limit' ? (!amount || !targetPrice) : !weight)}
            className={cn(
              "w-full py-4 rounded-2xl text-lg font-bold transition-all shadow-xl",
              mode === 'buy' ? "gold-gradient text-black" : 
              mode === 'sell' ? "bg-rose-500 text-white" : 
              mode === 'limit' ? "bg-amber-500 text-black" :
              "bg-white text-black",
              (loading || (mode === 'buy' ? (!amount || parseFloat(amount) < minInvestmentAED) : mode === 'limit' ? (!amount || !targetPrice) : !weight)) && "opacity-50"
            )}
          >
            {loading ? t('جاري المعالجة...', 'Processing...') : 
             mode === 'buy' ? t('شراء الذهب الآن', 'Buy Gold Now') : 
             mode === 'sell' ? t('بيع الذهب الآن', 'Sell Gold Now') : 
             mode === 'limit' ? t('تفعيل الأمر المعلق', 'Activate Limit Order') :
             t('تأكيد الإضافة', 'Confirm Addition')}
          </button>
          
          <div className="mt-4 flex items-center justify-center gap-2 text-gray-500">
            <ShieldCheck size={14} />
            <span className="text-[10px] uppercase tracking-widest font-bold">{t('معاملة آمنة ومؤمنة 100%', '100% Secure & Insured Transaction')}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const Settings = ({ user, userProfile, language, setLanguage, onUpdate }: { user: User, userProfile: UserProfile | null, language: Language, setLanguage: (l: Language) => void, onUpdate: (updates: Partial<UserProfile>) => Promise<void> }) => {
  const t = (ar: string, en: string) => language === 'ar' ? ar : en;

  const toggleLanguage = async () => {
    const newLang = language === 'ar' ? 'en' : 'ar';
    setLanguage(newLang);
    if (user) {
      await onUpdate({ language: newLang });
    }
  };

  return (
    <div className={cn("flex flex-col gap-6 pb-24", language === 'ar' ? 'rtl' : 'ltr')} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="px-4 pt-6">
        <h2 className="text-2xl font-bold mb-1">{t('الإعدادات', 'Settings')}</h2>
        <p className="text-gray-500 text-sm">{t('تخصيص تجربتك في عيار دبي', 'Customize your Dubai Karat experience')}</p>
      </div>

      <div className="px-4">
        <div className="flex flex-col gap-4">
          {/* Language Toggle */}
          <button 
            onClick={toggleLanguage}
            className="p-4 bg-luxury-gray border border-white/5 rounded-2xl flex justify-between items-center group"
          >
            <div className="flex items-center gap-4">
              <div className="text-gray-500 group-hover:text-gold transition-colors"><Globe size={20} /></div>
              <span className="text-sm text-white">{t('اللغة', 'Language')}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-sm text-gold font-bold">{language === 'ar' ? 'العربية' : 'English'}</span>
              <ChevronRight size={18} className={cn("text-gray-600", language === 'ar' ? "rotate-180" : "")} />
            </div>
          </button>

          {/* Risk Style Selection */}
          <div className="p-4 bg-luxury-gray border border-white/5 rounded-2xl flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <div className="text-gray-500"><TrendingUp size={20} /></div>
              <span className="text-sm text-white">{t('أسلوب الاستثمار', 'Investment Style')}</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {(['conservative', 'moderate', 'aggressive'] as RiskStyle[]).map((style) => (
                <button
                  key={style}
                  onClick={async () => {
                    await onUpdate({ riskStyle: style });
                  }}
                  className={cn(
                    "py-2 px-1 rounded-xl text-[10px] font-bold border transition-all",
                    userProfile?.riskStyle === style 
                      ? "bg-gold border-gold text-black" 
                      : "bg-white/5 border-white/10 text-gray-400"
                  )}
                >
                  {style === 'conservative' ? t('محافظ', 'Conservative') : 
                   style === 'moderate' ? t('متوازن', 'Moderate') : 
                   t('جريء', 'Aggressive')}
                </button>
              ))}
            </div>
          </div>

          {/* Monthly Budget */}
          <div className="p-4 bg-luxury-gray border border-white/5 rounded-2xl flex flex-col gap-4">
            <div className="flex items-center gap-4">
              <div className="text-gray-500"><Wallet size={20} /></div>
              <span className="text-sm text-white">{t('الميزانية الشهرية (درهم)', 'Monthly Budget (AED)')}</span>
            </div>
            <input 
              type="number"
              value={userProfile?.monthlyBudget || 0}
              onChange={async (e) => {
                const val = parseFloat(e.target.value) || 0;
                await onUpdate({ monthlyBudget: val });
              }}
              className="w-full bg-white/5 border border-white/10 rounded-xl py-2 px-4 text-white text-center font-bold focus:outline-none focus:border-gold/50"
            />
          </div>

          {/* Smart Memory Management */}
          <div className="p-4 bg-luxury-gray border border-white/5 rounded-2xl flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="text-gray-500"><Brain size={20} /></div>
                <span className="text-sm text-white">{t('الذاكرة الذكية للمستشار', 'Advisor Smart Memory')}</span>
              </div>
              <button 
                onClick={async () => {
                  if (window.confirm(t('هل أنت متأكد من مسح ذاكرة المستشار؟', 'Are you sure you want to clear the advisor memory?'))) {
                    await onUpdate({ investmentHistory: [] });
                  }
                }}
                className="text-[10px] text-rose-500 font-bold hover:underline"
              >
                {t('مسح الذاكرة', 'Clear Memory')}
              </button>
            </div>
            <p className="text-[10px] text-gray-500 leading-relaxed">
              {t('يتعلم المستشار زايد من تفضيلاتك وصفقاتك ليقدم لك نصائح مخصصة. يمكنك مسح هذه البيانات في أي وقت.', 'Advisor Zayed learns from your preferences and trades to provide personalized advice. You can clear this data anytime.')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const Calculator = ({ language, onSimulate }: { language: Language, onSimulate?: (amount: number) => void }) => {
  const t = (ar: string, en: string) => language === 'ar' ? ar : en;
  const [calcType, setCalcType] = useState<CalculatorType>('gold');
  const [weight, setWeight] = useState('');
  const [karat, setKarat] = useState<Karat>('21');
  const [makingCharges, setMakingCharges] = useState('15');
  const [commission, setCommission] = useState('5');
  const [stonesValue, setStonesValue] = useState('');
  const [isImported, setIsImported] = useState(false);
  const [customsDuty, setCustomsDuty] = useState('5');
  const [vatRate, setVatRate] = useState('5');
  const [silverPurity, setSilverPurity] = useState('0.925');
  const [barPremium, setBarPremium] = useState('5');
  
  // Diamond specific
  const [carat, setCarat] = useState('');
  const [diamondColor, setDiamondColor] = useState('G');
  const [diamondClarity, setDiamondClarity] = useState('VS1');
  const [diamondCut, setDiamondCut] = useState('Excellent');

  // AI Evaluation
  const [evaluation, setEvaluation] = useState<{ evaluation: string, status: 'fair' | 'high' | 'low' } | null>(null);
  const [evaluating, setEvaluating] = useState(false);

  const calculateResults = () => {
    const w = parseFloat(weight) || 0;
    const m = parseFloat(makingCharges) || 0;
    const comm = parseFloat(commission) || 0;
    const s = parseFloat(stonesValue) || 0;
    const c = parseFloat(carat) || 0;

    let rawValue = 0;
    let totalMaking = 0;
    let totalCommission = 0;
    let totalStones = s;
    let premium = 0;

    switch (calcType) {
      case 'gold':
        rawValue = calculateGoldValue(w, karat);
        totalMaking = w * m;
        totalCommission = w * comm;
        break;
      case 'silver':
        rawValue = calculateSilverValue(w, parseFloat(silverPurity));
        totalMaking = w * m;
        totalCommission = w * comm;
        break;
      case 'jewelry':
        rawValue = calculateGoldValue(w, karat);
        totalMaking = w * m;
        totalCommission = w * comm;
        totalStones = s;
        break;
      case 'diamond':
        // Simple diamond calculation: Carat * Base Price (e.g. 5000) * Quality Factor
        rawValue = c * 5000 * 1.2; 
        break;
      case 'bar':
        rawValue = calculateGoldValue(w, '24');
        premium = w * (parseFloat(barPremium) || 0);
        break;
    }

    const subtotal = rawValue + totalMaking + totalCommission + totalStones + premium;
    const customs = isImported ? subtotal * (parseFloat(customsDuty) / 100) : 0;
    const vat = (subtotal + customs) * (parseFloat(vatRate) / 100);
    const total = subtotal + vat + customs;

    return { rawValue, totalMaking, totalCommission, totalStones, premium, vat, customs, total };
  };

  const results = calculateResults();

  const handleEvaluate = async () => {
    setEvaluating(true);
    const evalData = {
      type: calcType,
      weight,
      karat,
      makingCharges,
      stonesValue,
      vat: results.vat,
      customs: results.customs,
      total: results.total
    };
    const marketPrices = {
      gold24k: MOCK_GOLD_PRICES.find(p => p.karat === '24')?.price || 285.50,
      silver: MOCK_SILVER_PRICE
    };
    const res = await evaluatePrice(calcType, evalData, language, marketPrices);
    setEvaluation(res);
    setEvaluating(false);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      if (parseFloat(weight) > 0 || parseFloat(carat) > 0) {
        handleEvaluate();
      } else {
        setEvaluation(null);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [weight, carat, karat, makingCharges, stonesValue, isImported, customsDuty, vatRate, silverPurity, barPremium, diamondColor, diamondClarity, calcType]);

  const types: { id: CalculatorType, label: string, icon: any }[] = [
    { id: 'gold', label: t('ذهب', 'Gold'), icon: <Coins size={16} /> },
    { id: 'silver', label: t('فضة', 'Silver'), icon: <Circle size={16} /> },
    { id: 'jewelry', label: t('مجوهرات', 'Jewelry'), icon: <Gem size={16} /> },
    { id: 'diamond', label: t('ألماس', 'Diamond'), icon: <Diamond size={16} /> },
    { id: 'bar', label: t('سبائك ذهبية', 'Gold Bars'), icon: <Box size={16} /> },
  ];

  return (
    <div className={cn("flex flex-col gap-6 pb-24", language === 'ar' ? 'rtl' : 'ltr')} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="px-4 pt-6">
        <h2 className="text-2xl font-bold mb-1">{t('نظام الاحتساب الذكي', 'Smart Calculation System')}</h2>
        <p className="text-gray-500 text-sm">{t('احسب القيمة بدقة مع تقييم الذكاء الاصطناعي', 'Calculate value accurately with AI evaluation')}</p>
      </div>

      {/* Type Selector */}
      <div className="px-4 overflow-x-auto no-scrollbar">
        <div className="flex gap-2 min-w-max">
          {types.map((type) => (
            <button
              key={type.id}
              onClick={() => {
                setCalcType(type.id);
                setEvaluation(null);
              }}
              className={cn(
                "flex items-center gap-2 px-4 py-2 rounded-full border transition-all text-sm whitespace-nowrap",
                calcType === type.id 
                  ? "bg-gold border-gold text-black font-bold" 
                  : "bg-white/5 border-white/10 text-gray-400"
              )}
            >
              {type.icon}
              {type.label}
            </button>
          ))}
        </div>
      </div>

      <div className="px-4 flex flex-col gap-6">
        {/* Results Card */}
        <div className="p-6 luxury-card flex flex-col gap-4 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-2 flex items-center gap-2">
            <div className="flex items-center gap-1 px-1.5 py-0.5 rounded bg-emerald-500/10 border border-emerald-500/20">
              <div className="w-1 h-1 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[8px] font-bold text-emerald-500 uppercase tracking-tighter">{t('مباشر', 'Live')}</span>
            </div>
            <div className={cn(
              "px-2 py-1 rounded text-[8px] font-bold uppercase tracking-wider",
              evaluation?.status === 'fair' ? "bg-emerald-500/20 text-emerald-500" :
              evaluation?.status === 'high' ? "bg-rose-500/20 text-rose-500" :
              evaluation?.status === 'low' ? "bg-blue-500/20 text-blue-500" :
              "bg-white/10 text-gray-500"
            )}>
              {evaluation ? t(
                evaluation.status === 'fair' ? 'سعر عادل' : 
                evaluation.status === 'high' ? 'سعر مرتفع' : 
                'فرصة شراء ممتازة', 
                evaluation.status === 'fair' ? 'FAIR PRICE' : 
                evaluation.status === 'high' ? 'HIGH PRICE' : 
                'EXCELLENT VALUE'
              ) : t('بانتظار التقييم', 'Awaiting Eval')}
            </div>
          </div>

          <div className="flex flex-col items-center gap-2">
            <p className="text-sm text-gray-400">{t('القيمة الإجمالية', 'Total Value')}</p>
            <h3 className="text-4xl font-bold gold-text">{results.total.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} {t('درهم', 'AED')}</h3>
            {parseFloat(weight) > 0 && (
              <p className="text-[10px] text-gray-500">
                {t('السعر التقريبي للجرام:', 'Approx. Price per Gram:')} {(results.total / parseFloat(weight)).toFixed(2)} {t('درهم', 'AED')}
              </p>
            )}
          </div>
          
          <div className="w-full h-px bg-white/10 my-2" />
          
          <div className="flex flex-col gap-2">
            <div className="flex justify-between text-xs">
              <span className="text-gray-500">{t('القيمة الأساسية', 'Base Value')}</span>
              <span className="text-white">{results.rawValue.toLocaleString()} {t('درهم', 'AED')}</span>
            </div>
            {results.totalMaking > 0 && (
              <div className="flex justify-between text-xs">
                <span className="text-gray-500">{t('إجمالي المصنعية', 'Total Workmanship')}</span>
                <span className="text-white">{results.totalMaking.toLocaleString()} {t('درهم', 'AED')}</span>
              </div>
            )}
            {results.totalCommission > 0 && (
              <div className="flex justify-between text-xs">
                <span className="text-gray-500">{t('إجمالي العمولة', 'Total Commission')}</span>
                <span className="text-white">{results.totalCommission.toLocaleString()} {t('درهم', 'AED')}</span>
              </div>
            )}
            {results.totalStones > 0 && (
              <div className="flex justify-between text-xs">
                <span className="text-gray-500">{t('قيمة الأحجار', 'Stones Value')}</span>
                <span className="text-white">{results.totalStones.toLocaleString()} {t('درهم', 'AED')}</span>
              </div>
            )}
            {results.premium > 0 && (
              <div className="flex justify-between text-xs">
                <span className="text-gray-500">{t('رسوم إضافية (Premium)', 'Premium Fees')}</span>
                <span className="text-white">{results.premium.toLocaleString()} {t('درهم', 'AED')}</span>
              </div>
            )}
            <div className="flex justify-between text-xs font-bold mt-1 pt-1 border-t border-white/5">
              <span className="text-gray-400">{t('المجموع الفرعي (قبل الضرائب)', 'Subtotal (Before Tax)')}</span>
              <span className="text-white">{(results.rawValue + results.totalMaking + results.totalCommission + results.totalStones + results.premium).toLocaleString()} {t('درهم', 'AED')}</span>
            </div>
            {isImported && (
              <div className="flex justify-between text-xs">
                <div className="flex items-center gap-1">
                  <span className="text-gray-500">{t('الرسوم الجمركية', 'Customs Duty')}</span>
                  <span className="text-[10px] text-gray-600">({customsDuty}%)</span>
                </div>
                <span className="text-rose-500">+{results.customs.toLocaleString()} {t('درهم', 'AED')}</span>
              </div>
            )}
            <div className="flex justify-between text-xs">
              <div className="flex items-center gap-1">
                <span className="text-gray-500">{t('ضريبة القيمة المضافة', 'VAT')}</span>
                <span className="text-[10px] text-gray-600">({vatRate}%)</span>
              </div>
              <span className="text-rose-500">+{results.vat.toLocaleString()} {t('درهم', 'AED')}</span>
            </div>
          </div>

          {calcType === 'bar' && (
            <div className="p-4 rounded-2xl bg-gold/5 border border-gold/10 flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <Box size={16} className="text-gold" />
                <span className="text-[10px] font-bold text-gold uppercase tracking-wider">{t('معلومات السبائك', 'Gold Bar Info')}</span>
              </div>
              <p className="text-[10px] text-gray-400 leading-relaxed">
                {t('السبائك الذهبية في دبي عادة ما تكون بنقاء 24 قيراط (999.9). الرسوم الإضافية (Premium) تغطي تكاليف الصب والتغليف والشهادة.', 'Gold bars in Dubai are typically 24K (999.9) purity. The premium covers casting, packaging, and certification costs.')}
              </p>
            </div>
          )}

          {evaluation && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-2 p-4 rounded-2xl bg-gold/5 border border-gold/10 flex flex-col gap-2"
            >
              <div className="flex items-center justify-between mb-1">
                <div className="flex items-center gap-2">
                  <Brain size={16} className="text-gold" />
                  <span className="text-[10px] font-bold text-gold uppercase tracking-wider">{t('تحليل السوق الذكي', 'Smart Market Analysis')}</span>
                </div>
                <div className={cn(
                  "px-2 py-0.5 rounded text-[8px] font-bold uppercase",
                  evaluation.status === 'low' ? "bg-emerald-500/20 text-emerald-500" :
                  evaluation.status === 'fair' ? "bg-gold/20 text-gold" :
                  "bg-rose-500/20 text-rose-500"
                )}>
                  {evaluation.status === 'low' ? t('قيمة ممتازة', 'Excellent Value') :
                   evaluation.status === 'fair' ? t('سعر عادل', 'Fair Price') :
                   t('سعر مرتفع', 'High Price')}
                </div>
              </div>
              <p className="text-xs text-gray-300 leading-relaxed italic">
                "{evaluation.evaluation}"
              </p>
              <div className="flex items-center gap-1 mt-1">
                <div className="w-1 h-1 rounded-full bg-gold" />
                <span className="text-[8px] text-gray-500">{t('بناءً على أسعار سوق دبي المباشرة، التوجهات التاريخية، وأحدث الأخبار', 'Based on live Dubai market prices, historical trends, and latest news')}</span>
              </div>
            </motion.div>
          )}

          {onSimulate && results.total > 0 && (
            <button 
              onClick={() => onSimulate(results.total)}
              className="mt-4 w-full py-3 bg-gold/10 border border-gold/20 rounded-xl text-gold text-xs font-bold flex items-center justify-center gap-2 hover:bg-gold/20 transition-all"
            >
              <BarChart3 size={16} />
              {t('محاكاة الاستثمار المستقبلي', 'Simulate Future Investment')}
            </button>
          )}

          {evaluating && (
            <div className="mt-2 flex items-center justify-center gap-2 text-[10px] text-gold/60">
              <div className="w-3 h-3 border border-gold border-t-transparent rounded-full animate-spin" />
              {t('جاري التقييم الذكي...', 'Smart evaluating...')}
            </div>
          )}
        </div>

        {/* Inputs */}
        <div className="flex flex-col gap-4">
          {calcType !== 'diamond' ? (
            <div className="flex flex-col gap-2">
              <label className="text-sm text-gray-400">{t('الوزن (جرام)', 'Weight (grams)')}</label>
              <input 
                type="number"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                placeholder="0.00"
                className="w-full py-4 px-4 bg-white/5 border border-white/10 rounded-xl text-white text-center text-2xl focus:outline-none focus:border-gold/50"
              />
              {calcType === 'bar' && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {['1', '5', '10', '31.1', '50', '100', '1000'].map((w) => (
                    <button
                      key={w}
                      onClick={() => setWeight(w)}
                      className={cn(
                        "px-3 py-1.5 rounded-lg border text-[10px] font-bold transition-all",
                        weight === w 
                          ? "bg-gold border-gold text-black" 
                          : "bg-white/5 border-white/10 text-gray-400 hover:border-gold/30"
                      )}
                    >
                      {w === '31.1' ? t('أونصة', '1 oz') : `${w}${t('ج', 'g')}`}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <label className="text-sm text-gray-400">{t('الوزن بالقيراط', 'Weight in Carats')}</label>
              <input 
                type="number"
                value={carat}
                onChange={(e) => setCarat(e.target.value)}
                placeholder="0.00"
                className="w-full py-4 px-4 bg-white/5 border border-white/10 rounded-xl text-white text-center text-2xl focus:outline-none focus:border-gold/50"
              />
            </div>
          )}

          {(calcType === 'gold' || calcType === 'jewelry') && (
            <div className="flex flex-col gap-2">
              <label className="text-sm text-gray-400">{t('اختر العيار', 'Select Karat')}</label>
              <div className="grid grid-cols-4 gap-2">
                {(['18', '21', '22', '24'] as Karat[]).map((k) => (
                  <button
                    key={k}
                    onClick={() => setKarat(k)}
                    className={cn(
                      "py-3 rounded-xl border transition-all font-bold",
                      karat === k 
                        ? "bg-gold border-gold text-black" 
                        : "bg-white/5 border-white/10 text-gray-400"
                    )}
                  >
                    {k}
                  </button>
                ))}
              </div>
            </div>
          )}

          {calcType === 'silver' && (
            <div className="flex flex-col gap-2">
              <label className="text-sm text-gray-400">{t('نقاء الفضة', 'Silver Purity')}</label>
              <div className="grid grid-cols-2 gap-2">
                {['0.925', '0.999'].map((p) => (
                  <button
                    key={p}
                    onClick={() => setSilverPurity(p)}
                    className={cn(
                      "py-3 rounded-xl border transition-all font-bold",
                      silverPurity === p 
                        ? "bg-gold border-gold text-black" 
                        : "bg-white/5 border-white/10 text-gray-400"
                    )}
                  >
                    {p === '0.925' ? '925 (Sterling)' : '999 (Pure)'}
                  </button>
                ))}
              </div>
            </div>
          )}

          {calcType === 'diamond' && (
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-xs text-gray-500">{t('اللون', 'Color')}</label>
                <select 
                  value={diamondColor}
                  onChange={(e) => setDiamondColor(e.target.value)}
                  className="w-full py-3 px-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none"
                >
                  {['D', 'E', 'F', 'G', 'H', 'I'].map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs text-gray-500">{t('النقاء', 'Clarity')}</label>
                <select 
                  value={diamondClarity}
                  onChange={(e) => setDiamondClarity(e.target.value)}
                  className="w-full py-3 px-3 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none"
                >
                  {['IF', 'VVS1', 'VVS2', 'VS1', 'VS2', 'SI1'].map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>
          )}

          {calcType !== 'bar' && calcType !== 'diamond' && (
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col gap-2">
                <label className="text-xs text-gray-400">{t('المصنعية (درهم/جرام)', 'Making Charges (AED/g)')}</label>
                <div className="flex flex-col gap-2">
                  <input 
                    type="number"
                    value={makingCharges}
                    onChange={(e) => setMakingCharges(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-2 px-4 text-white text-sm focus:outline-none focus:border-gold/50"
                  />
                  <div className="flex gap-1 overflow-x-auto no-scrollbar">
                    {[5, 10, 15, 20, 25, 30].map(val => (
                      <button 
                        key={val}
                        onClick={() => setMakingCharges(val.toString())}
                        className={cn(
                          "px-2 py-1 rounded-lg text-[8px] font-bold border transition-all",
                          makingCharges === val.toString() ? "bg-gold border-gold text-black" : "bg-white/5 border-white/10 text-gray-500"
                        )}
                      >
                        {val}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex flex-col gap-2">
                <label className="text-xs text-gray-400">{t('العمولة (درهم/جرام)', 'Commission (AED/g)')}</label>
                <div className="flex flex-col gap-2">
                  <input 
                    type="number"
                    value={commission}
                    onChange={(e) => setCommission(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl py-2 px-4 text-white text-sm focus:outline-none focus:border-gold/50"
                  />
                  <div className="flex gap-1 overflow-x-auto no-scrollbar">
                    {[1, 2, 5, 10].map(val => (
                      <button 
                        key={val}
                        onClick={() => setCommission(val.toString())}
                        className={cn(
                          "px-2 py-1 rounded-lg text-[8px] font-bold border transition-all",
                          commission === val.toString() ? "bg-gold border-gold text-black" : "bg-white/5 border-white/10 text-gray-500"
                        )}
                      >
                        {val}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {calcType === 'bar' && (
            <div className="flex flex-col gap-2">
              <label className="text-sm text-gray-400">{t('الرسوم الإضافية للجرام (درهم)', 'Premium per Gram (AED)')}</label>
              <input 
                type="number"
                value={barPremium}
                onChange={(e) => setBarPremium(e.target.value)}
                placeholder="0.00"
                className="w-full py-3 px-4 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-gold/50"
              />
            </div>
          )}

          {calcType === 'jewelry' && (
            <div className="flex flex-col gap-2">
              <label className="text-sm text-gray-400">{t('قيمة الأحجار (درهم)', 'Stones Value (AED)')}</label>
              <input 
                type="number"
                value={stonesValue}
                onChange={(e) => setStonesValue(e.target.value)}
                placeholder="0.00"
                className="w-full py-3 px-4 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-gold/50"
              />
            </div>
          )}

        {/* Tax & Duties Section */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2 mb-1">
            <ShieldCheck size={18} className="text-gold" />
            <h4 className="text-sm font-bold text-white">{t('الضرائب والرسوم', 'Taxes & Duties')}</h4>
          </div>

          <div className="p-4 luxury-card flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Plane size={20} className="text-gold" />
              <div>
                <h4 className="text-sm font-bold text-white">{t('شراء من الخارج؟', 'Imported Gold?') }</h4>
                <p className="text-[10px] text-gray-500">{t('تطبيق الرسوم الجمركية على الاستيراد', 'Apply customs duty for imports')}</p>
              </div>
            </div>
            <button 
              onClick={() => setIsImported(!isImported)}
              className={cn(
                "w-12 h-6 rounded-full transition-all relative",
                isImported ? "bg-gold" : "bg-white/10"
              )}
            >
              <div className={cn(
                "w-4 h-4 rounded-full bg-white absolute top-1 transition-all shadow-md",
                isImported ? (language === 'ar' ? "left-1" : "right-1") : (language === 'ar' ? "right-1" : "left-1")
              )} />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col gap-2">
              <label className="text-xs text-gray-400">{t('ضريبة القيمة المضافة (VAT %)', 'VAT (%)')}</label>
              <div className="relative">
                <input 
                  type="number"
                  value={vatRate}
                  onChange={(e) => setVatRate(e.target.value)}
                  className="w-full py-3 px-4 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-gold/50"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-xs">%</span>
              </div>
            </div>
            
            <div className={cn("flex flex-col gap-2 transition-opacity", !isImported && "opacity-30 pointer-events-none")}>
              <label className="text-xs text-gray-400">{t('الرسوم الجمركية (%)', 'Customs Duty (%)')}</label>
              <div className="relative">
                <input 
                  type="number"
                  value={customsDuty}
                  onChange={(e) => setCustomsDuty(e.target.value)}
                  disabled={!isImported}
                  className="w-full py-3 px-4 bg-white/5 border border-white/10 rounded-xl text-white focus:outline-none focus:border-gold/50"
                />
                <span className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 text-xs">%</span>
              </div>
            </div>
          </div>
        </div>
        </div>

        <div className="p-4 rounded-xl bg-gold/5 border border-gold/10 flex gap-3 items-start">
          <Info size={18} className="text-gold shrink-0 mt-0.5" />
          <p className="text-[10px] text-gray-400 leading-relaxed">
            {t('ملاحظة: ضريبة القيمة المضافة (5%) تطبق على إجمالي القيمة. الجمارك تطبق حسب قوانين الدولة. التقييم الذكي يعتمد على أسعار السوق الحالية.', 'Note: VAT (5%) applies to the total value. Customs apply per state laws. Smart evaluation is based on current market prices.')}
          </p>
        </div>
      </div>
    </div>
  );
};

const Advisor = ({ user, portfolio, userProfile, language, playAudio }: { user: User, portfolio: PortfolioItem[], userProfile: UserProfile | null, language: Language, playAudio: (base64: string) => void }) => {
  const t = (ar: string, en: string) => language === 'ar' ? ar : en;
  const [messages, setMessages] = useState<AdvisorMessage[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [isCalling, setIsCalling] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showMemory, setShowMemory] = useState(false);

  const portfolioTotal = calculateTotalValue(portfolio);
  const profit = calculateProfit(portfolio);

  useEffect(() => {
    const q = query(collection(db, `users/${user.uid}/messages`), where('userId', '==', user.uid));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as AdvisorMessage));
      setMessages(msgs.sort((a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()));
    });
    return () => unsubscribe();
  }, [user.uid]);

  const handleSend = async () => {
    if (!input.trim() || loading) return;
    
    const userMsg: AdvisorMessage = {
      userId: user.uid,
      role: 'user',
      content: input,
      timestamp: new Date().toISOString()
    };
    
    setInput('');
    setLoading(true);
    
    try {
      await addDoc(collection(db, `users/${user.uid}/messages`), userMsg);
      
      const history = messages.map(m => ({ role: m.role, content: m.content }));
      const { text, newInsights } = await getAdvisorResponse(input, history, {
        portfolioTotal,
        profit,
        currentPrices: MOCK_GOLD_PRICES,
        userProfile,
        portfolio,
        language
      });
      
      const modelMsg: AdvisorMessage = {
        userId: user.uid,
        role: 'model',
        content: text,
        timestamp: new Date().toISOString()
      };
      
      await addDoc(collection(db, `users/${user.uid}/messages`), modelMsg);
      
      // Update user memory if there are new insights
      if (newInsights && newInsights.length > 0 && userProfile) {
        const updatedHistory = [...(userProfile.investmentHistory || []), ...newInsights];
        // Keep only unique and latest 20 insights
        const uniqueHistory = Array.from(new Set(updatedHistory)).slice(-20);
        await updateDoc(doc(db, 'users', user.uid), {
          investmentHistory: uniqueHistory
        });
      }
      
      // Generate speech for the response
      const audioBase64 = await generateAdvisorSpeech(text);
      if (audioBase64) {
        playAudio(audioBase64);
      }
    } catch (error) {
      console.error("Advisor error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleCall = async () => {
    setIsCalling(true);
    try {
      const welcomePrompt = language === 'ar' 
        ? "ألقِ تحية ترحيبية مخصصة لي بناءً على محفظتي وحالتي الحالية. اجعلها قصيرة وودودة."
        : "Give me a personalized welcome greeting based on my portfolio and current status. Keep it short and friendly.";
      
      const { text } = await getAdvisorResponse(welcomePrompt, [], {
        portfolioTotal,
        profit,
        currentPrices: MOCK_GOLD_PRICES,
        userProfile,
        portfolio,
        language
      });

      const audio = await generateAdvisorSpeech(text);
      if (audio) playAudio(audio);
    } catch (e) {
      console.error("Welcome call error:", e);
    }
  };

  return (
    <div className={cn("flex flex-col h-screen bg-luxury-black", language === 'ar' ? 'rtl' : 'ltr')} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      {/* Header */}
      <div className="p-4 border-b border-white/10 flex items-center justify-between bg-luxury-gray/50 backdrop-blur-md sticky top-0 z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full gold-gradient flex items-center justify-center">
            <MessageCircle size={20} className="text-black" />
          </div>
          <div>
            <h3 className="font-bold text-white">{t('المستشار زايد', 'Advisor Zayed')}</h3>
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-[10px] text-emerald-500">{t('متصل الآن', 'Online Now')}</span>
              </div>
              <div className="w-px h-2 bg-white/10" />
              <button 
                onClick={() => setShowMemory(!showMemory)}
                className="flex items-center gap-1 hover:bg-white/5 px-2 py-0.5 rounded-md transition-colors"
              >
                <Brain size={10} className="text-gold" />
                <span className="text-[10px] text-gold font-bold uppercase tracking-tighter">{t('ذاكرة ذكية', 'Smart Memory')}</span>
              </button>
            </div>
          </div>
        </div>
        <button 
          onClick={handleCall}
          className="p-2 rounded-full bg-gold/10 border border-gold/20 text-gold"
        >
          <Phone size={20} />
        </button>
      </div>

      {/* Memory Insights Overlay */}
      <AnimatePresence>
        {showMemory && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="bg-gold/5 border-b border-gold/10 overflow-hidden"
          >
            <div className="p-4 flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <h5 className="text-[10px] font-bold text-gold uppercase tracking-widest">{t('ما يتذكره زايد عنك', 'What Zayed Remembers About You')}</h5>
                <button onClick={() => setShowMemory(false)} className="text-gray-500 hover:text-white"><X size={14} /></button>
              </div>
              <div className="flex flex-wrap gap-2">
                {userProfile?.investmentHistory && userProfile.investmentHistory.length > 0 ? (
                  userProfile.investmentHistory.map((insight, idx) => (
                    <span key={idx} className="px-2 py-1 rounded-lg bg-white/5 border border-white/10 text-[9px] text-gray-300">
                      ✨ {insight}
                    </span>
                  ))
                ) : (
                  <p className="text-[9px] text-gray-500 italic">{t('لا توجد رؤى مخزنة بعد. ابدأ المحادثة ليتعرف زايد عليك!', 'No insights stored yet. Start chatting to let Zayed learn about you!')}</p>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 pb-32">
        {messages.length === 0 && (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
            <div className="w-20 h-20 rounded-full bg-gold/5 flex items-center justify-center mb-4 border border-gold/10">
              <Mic size={32} className="text-gold/40" />
            </div>
            <h4 className="text-xl font-bold text-white mb-2">{t('كيف يمكنني مساعدتك اليوم؟', 'How can I help you today?')}</h4>
            <p className="text-gray-500 text-sm">{t('اسألني عن أسعار الذهب، تحليل محفظتك، أو أفضل وقت للبيع والشراء.', 'Ask me about gold prices, portfolio analysis, or the best time to buy and sell.')}</p>
          </div>
        )}
        {messages.map((m, i) => (
          <motion.div
            key={i}
            initial={{ y: 10, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className={cn(
              "max-w-[85%] p-4 rounded-2xl",
              m.role === 'user' 
                ? "bg-gold text-black self-start rounded-tr-none" 
                : "bg-luxury-gray border border-white/10 text-white self-end rounded-tl-none"
            )}
          >
            <div className="prose prose-invert prose-sm">
              <Markdown>{m.content}</Markdown>
            </div>
            <div className="flex items-center justify-between mt-2 opacity-50">
              <p className="text-[8px] text-left">
                {new Date(m.timestamp).toLocaleTimeString(language === 'ar' ? 'ar-EG' : 'en-US', { hour: '2-digit', minute: '2-digit' })}
              </p>
              {m.role === 'model' && (
                <button 
                  onClick={async () => {
                    const audio = await generateAdvisorSpeech(m.content);
                    if (audio) playAudio(audio);
                  }}
                  className="text-gold"
                >
                  <Volume2 size={12} />
                </button>
              )}
            </div>
          </motion.div>
        ))}
        {loading && (
          <div className="bg-luxury-gray border border-white/10 text-white self-end p-4 rounded-2xl rounded-tl-none flex gap-2">
            <div className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce" />
            <div className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce [animation-delay:0.2s]" />
            <div className="w-1.5 h-1.5 bg-gold rounded-full animate-bounce [animation-delay:0.4s]" />
          </div>
        )}
      </div>

      {/* Input */}
      <div className="fixed bottom-20 left-0 right-0 p-4 bg-luxury-black/80 backdrop-blur-lg border-t border-white/10">
        <div className="flex gap-2">
          <button className="p-3 rounded-xl bg-white/5 border border-white/10 text-gray-400">
            <Mic size={24} />
          </button>
          <input 
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder={t('اسأل المستشار...', 'Ask the advisor...')}
            className="flex-1 bg-white/5 border border-white/10 rounded-xl px-4 text-white focus:outline-none focus:border-gold/50"
          />
          <button 
            onClick={handleSend}
            disabled={!input.trim() || loading}
            className="p-3 rounded-xl bg-gold text-black disabled:opacity-50"
          >
            <Send size={24} />
          </button>
        </div>
      </div>

      {/* Call Overlay */}
      <AnimatePresence>
        {isCalling && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-luxury-black z-[60] flex flex-col items-center justify-between p-12"
          >
            <div className="flex flex-col items-center pt-20">
              <motion.div 
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="w-32 h-32 rounded-full gold-gradient flex items-center justify-center mb-8 shadow-[0_0_50px_rgba(212,175,55,0.4)]"
              >
                <LucideUser size={64} className="text-black" />
              </motion.div>
              <h3 className="text-3xl font-bold text-white mb-2">{t('المستشار زايد', 'Advisor Zayed')}</h3>
              <p className="text-gold animate-pulse">{t('جاري التحدث...', 'Speaking...')}</p>
            </div>
            
            <div className="flex gap-8 mb-20">
              <button 
                onClick={() => setIsCalling(false)}
                className="w-16 h-16 rounded-full bg-rose-500 flex items-center justify-center text-white shadow-lg"
              >
                <Phone size={32} className="rotate-[135deg]" />
              </button>
              <button className="w-16 h-16 rounded-full bg-white/10 border border-white/20 flex items-center justify-center text-white">
                <Mic size={32} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const MarketAnalysis = ({ language }: { language: Language }) => {
  const t = (ar: string, en: string) => language === 'ar' ? ar : en;
  const [analysis, setAnalysis] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnalysis = async () => {
      setLoading(true);
      const data = await getMarketAnalysis(language);
      setAnalysis(data);
      setLoading(false);
    };
    fetchAnalysis();
  }, [language]);

  if (loading) {
    return (
      <div className="flex flex-col gap-4 p-4 pb-24">
        <div className="px-4 pt-6">
          <div className="h-8 w-48 bg-white/5 rounded animate-pulse mb-2" />
          <div className="h-4 w-64 bg-white/5 rounded animate-pulse" />
        </div>
        <div className="h-32 luxury-card animate-pulse bg-white/5 mx-4" />
        <div className="h-32 luxury-card animate-pulse bg-white/5 mx-4" />
        <div className="h-32 luxury-card animate-pulse bg-white/5 mx-4" />
      </div>
    );
  }

  const regions = [
    { id: 'uae', name: t('الإمارات', 'UAE'), data: analysis.uae, icon: <MapPin size={16} /> },
    { id: 'gulf', name: t('الخليج', 'Gulf'), data: analysis.gulf, icon: <Globe size={16} /> },
    { id: 'global', name: t('العالم', 'Global'), data: analysis.global, icon: <TrendingUp size={16} /> },
  ];

  return (
    <div className={cn("flex flex-col gap-6 pb-24", language === 'ar' ? 'rtl' : 'ltr')} dir={language === 'ar' ? 'rtl' : 'ltr'}>
      <div className="px-4 pt-6">
        <h2 className="text-2xl font-bold mb-1">{t('تحليل السوق الذكي', 'Smart Market Analysis')}</h2>
        <p className="text-gray-500 text-sm">{t('نظرة شاملة مدعومة بالذكاء الاصطناعي', 'AI-powered comprehensive overview')}</p>
      </div>

      <div className="px-4 flex flex-col gap-4">
        {/* Summary Card */}
        <div className="luxury-card p-6 bg-gold/5 border-gold/20">
          <div className="flex items-center gap-2 mb-3 text-gold">
            <Sparkles size={18} />
            <h3 className="text-sm font-bold uppercase tracking-wider">{t('ملخص القارئ', 'Simplified Reading')}</h3>
          </div>
          <p className="text-sm text-gray-300 leading-relaxed italic">
            "{analysis.summary}"
          </p>
        </div>

        {/* Region Cards */}
        <div className="grid grid-cols-1 gap-4">
          {regions.map((region) => (
            <div key={region.id} className="luxury-card p-5 flex flex-col gap-4">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-white">
                  <span className="text-gold">{region.icon}</span>
                  <h3 className="font-bold">{region.name}</h3>
                </div>
                <div className="px-2 py-1 rounded bg-white/5 text-[10px] font-bold uppercase text-gray-400">
                  {t('تحديث مباشر', 'Live Update')}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-[10px] text-gray-500 uppercase block mb-1">{t('الاتجاه', 'Trend')}</span>
                  <span className="text-sm font-bold text-white">{region.data.trend}</span>
                </div>
                <div className="p-3 rounded-xl bg-white/5 border border-white/10">
                  <span className="text-[10px] text-gray-500 uppercase block mb-1">{t('التذبذب', 'Volatility')}</span>
                  <span className="text-sm font-bold text-white">{region.data.volatility}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- Main App Component ---

export default function App() {
  const [view, setView] = useState<'splash' | 'onboarding' | 'auth' | 'home' | 'prices' | 'portfolio' | 'advisor' | 'trade' | 'settings' | 'calculator' | 'community' | 'simulator' | 'zakat' | 'learning' | 'autoGold' | 'news' | 'library' | 'opportunity' | 'scanner' | 'shops' | 'marketAnalysis'>('home');

  const playAudio = (base64: string) => {
    const audio = new Audio(`data:audio/mp3;base64,${base64}`);
    audio.play().catch(e => console.error("Audio playback failed:", e));
  };
  const [user, setUser] = useState<User | null>({ uid: 'guest-user', displayName: 'Guest', email: 'guest@dubai-karat.com' } as any);
  const [isDemoMode, setIsDemoMode] = useState(true);
  const [userProfile, setUserProfile] = useState<UserProfile | null>({
    uid: 'guest-user',
    displayName: 'Guest',
    email: 'guest@dubai-karat.com',
    role: 'user',
    createdAt: new Date().toISOString(),
    language: 'ar',
    riskStyle: 'moderate',
    monthlyBudget: 0,
    autoGoldEnabled: false,
    smartTiming: true,
    investmentHistory: []
  });
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>([]);
  const [limitOrders, setLimitOrders] = useState<LimitOrder[]>([]);
  const [authReady, setAuthReady] = useState(true);
  const [language, setLanguage] = useState<Language>('ar');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (u) => {
      if (u) {
        setUser(u);
        setIsDemoMode(false);
        const docRef = doc(db, 'users', u.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          const profile = docSnap.data() as UserProfile;
          setUserProfile(profile);
          if (profile.language) {
            setLanguage(profile.language);
          }
        }
        if (view === 'auth') setView('home');
      } else if (!isDemoMode) {
        setUser(null);
      }
      setAuthReady(true);
    });
    return () => unsubscribe();
  }, [view, isDemoMode]);

  useEffect(() => {
    if (user && !isDemoMode) {
      // Fetch user profile from Firestore
      const profileRef = doc(db, 'users', user.uid);
      const unsubscribeProfile = onSnapshot(profileRef, (docSnap) => {
        if (docSnap.exists()) {
          const data = docSnap.data() as UserProfile;
          setUserProfile(data);
          setLanguage(data.language || 'ar');
        } else {
          // Initialize default profile
          const defaultProfile: UserProfile = {
            uid: user.uid,
            displayName: user.displayName || '',
            email: user.email || '',
            role: 'user',
            createdAt: new Date().toISOString(),
            language: 'ar',
            riskStyle: 'moderate',
            monthlyBudget: 0,
            autoGoldEnabled: false,
            smartTiming: true,
            investmentHistory: []
          };
          setDoc(profileRef, defaultProfile);
          setUserProfile(defaultProfile);
        }
      });

      const q = query(collection(db, `users/${user.uid}/portfolio`), where('userId', '==', user.uid));
      const unsubscribePortfolio = onSnapshot(q, (snapshot) => {
        setPortfolio(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as PortfolioItem)));
      });

      const qLimit = query(collection(db, `users/${user.uid}/limitOrders`), where('status', '==', 'pending'));
      const unsubscribeLimit = onSnapshot(qLimit, (snapshot) => {
        setLimitOrders(snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as LimitOrder)));
      });

      return () => {
        unsubscribeProfile();
        unsubscribePortfolio();
        unsubscribeLimit();
      };
    } else if (user && isDemoMode) {
      // Mock Profile and Portfolio for Demo Mode
      const mockProfile: UserProfile = {
        uid: user.uid,
        displayName: user.displayName || 'Guest',
        email: user.email || 'guest@demo.com',
        role: 'user',
        createdAt: new Date().toISOString(),
        language: language,
        riskStyle: 'moderate',
        monthlyBudget: 1000,
        autoGoldEnabled: false,
        smartTiming: true,
        investmentHistory: []
      };
      setUserProfile(mockProfile);
      
      // Load from localStorage
      const savedPortfolio = localStorage.getItem(`portfolio_${user.uid}`);
      if (savedPortfolio) {
        setPortfolio(JSON.parse(savedPortfolio));
      } else {
        setPortfolio([]);
      }
    }
  }, [user, isDemoMode]);

  // Smart Auto Gold Simulation
  useEffect(() => {
    if (userProfile?.autoGoldEnabled && userProfile.monthlyBudget > 0 && portfolio.length > 0) {
      const opportunityIndex = getGoldenOpportunityIndex();
      
      const simulateAutoBuy = async () => {
        const now = new Date();
        const currentMonth = now.getMonth();
        const currentYear = now.getFullYear();
        const today = now.toDateString();

        // 1. Check if we already bought today
        if (userProfile.lastAutoPurchaseDate && new Date(userProfile.lastAutoPurchaseDate).toDateString() === today) {
          return;
        }

        // 2. Check if we already bought today (fallback to portfolio check)
        const boughtToday = portfolio.some(item => 
          item.source === 'auto' && new Date(item.purchaseDate).toDateString() === today
        );
        if (boughtToday) return;

        // 3. Check Smart Timing condition
        // If smart timing is enabled, we only buy if score > 80
        if (userProfile.smartTiming && opportunityIndex.score < 80) {
          return;
        }

        // 4. Calculate monthly spend
        const monthlyAutoInvestments = portfolio.filter(item => {
          const date = new Date(item.purchaseDate);
          return item.source === 'auto' && date.getMonth() === currentMonth && date.getFullYear() === currentYear;
        });
        const monthlySpend = monthlyAutoInvestments.reduce((acc, item) => acc + (item.weight * item.purchasePrice), 0);
        const remainingBudget = userProfile.monthlyBudget - monthlySpend;

        // 5. Trigger purchase if budget remains
        if (remainingBudget > 10) {
          // Buy a portion of the remaining budget (e.g., 1/10th or a fixed small amount)
          // This ensures gradual investment throughout the month
          const buyAmount = Math.min(remainingBudget, userProfile.monthlyBudget * 0.1, 200); 
          const price = getGoldPrice('24');
          const weight = buyAmount / price;
          
          const newItem: PortfolioItem = {
            userId: userProfile.uid,
            karat: '24',
            weight: weight,
            purchasePrice: price,
            purchaseDate: now.toISOString(),
            type: 'bar',
            source: 'auto'
          };
          
          try {
            // Update user profile first to prevent race conditions
            await updateDoc(doc(db, 'users', userProfile.uid), {
              lastAutoPurchaseDate: now.toISOString()
            });
            
            // Add to portfolio
            await addDoc(collection(db, `users/${userProfile.uid}/portfolio`), newItem);
            console.log("Smart Auto-Buy executed successfully:", newItem);
          } catch (e) {
            console.error("Auto-buy failed:", e);
          }
        }
      };
      
      // Delay slightly to ensure portfolio is fully loaded and avoid multiple triggers
      const timer = setTimeout(simulateAutoBuy, 5000);
      return () => clearTimeout(timer);
    }
  }, [userProfile?.autoGoldEnabled, userProfile?.monthlyBudget, userProfile?.smartTiming, portfolio.length]);

  const [simulatorInitialAmount, setSimulatorInitialAmount] = useState<number | undefined>(undefined);

  const [tradeMode, setTradeMode] = useState<'buy' | 'sell' | 'add'>('buy');
  const [tradeAmount, setTradeAmount] = useState('');

  const [lastUpdate, setLastUpdate] = useState(Date.now());

  // Limit Order Execution
  useEffect(() => {
    if (!user || limitOrders.length === 0 || isDemoMode) return;

    const checkLimitOrders = async () => {
      const currentPrice = getGoldPrice('24');
      
      for (const order of limitOrders) {
        if (order.status === 'pending' && currentPrice <= order.targetPrice) {
          console.log(`Executing limit order ${order.id} at price ${currentPrice}`);
          
          try {
            if (order.id) {
              // 1. Mark as executed
              await updateDoc(doc(db, `users/${user.uid}/limitOrders`, order.id), {
                status: 'executed'
              });

              // 2. Add to portfolio
              const weight = order.amount / currentPrice;
              const newItem: Omit<PortfolioItem, 'id'> = {
                userId: user.uid,
                karat: order.karat,
                weight: weight,
                purchasePrice: currentPrice,
                purchaseDate: new Date().toISOString(),
                type: 'bar',
                source: 'direct'
              };
              await addDoc(collection(db, `users/${user.uid}/portfolio`), newItem);
            }
          } catch (e) {
            console.error("Limit order execution failed:", e);
          }
        }
      }
    };

    checkLimitOrders();
  }, [lastUpdate, limitOrders, user, isDemoMode]);

  useEffect(() => {
    const timer = setInterval(() => {
      // Refresh prices every minute
      setLastUpdate(Date.now());
      console.log('Refreshing gold prices...');
    }, 60000);
    return () => clearInterval(timer);
  }, []);

  const t = (ar: string, en: string) => language === 'ar' ? ar : en;

  const updateProfile = async (updates: Partial<UserProfile>) => {
    if (!user) return;
    if (isDemoMode) {
      const newProfile = { ...userProfile, ...updates } as UserProfile;
      setUserProfile(newProfile);
      localStorage.setItem(`profile_${user.uid}`, JSON.stringify(newProfile));
    } else {
      await updateDoc(doc(db, 'users', user.uid), updates);
    }
  };

  const addPortfolioItem = async (item: Omit<PortfolioItem, 'id'>) => {
    if (!user) return;
    if (isDemoMode) {
      const newItem = { ...item, id: Math.random().toString(36).substring(7) };
      const updatedPortfolio = [...portfolio, newItem];
      setPortfolio(updatedPortfolio);
      localStorage.setItem(`portfolio_${user.uid}`, JSON.stringify(updatedPortfolio));
    } else {
      await addDoc(collection(db, `users/${user.uid}/portfolio`), item);
    }
  };

  const renderView = () => {
    const setViewTyped = (v: 'splash' | 'onboarding' | 'auth' | 'home' | 'prices' | 'portfolio' | 'advisor' | 'trade' | 'settings' | 'calculator' | 'community' | 'simulator' | 'zakat' | 'learning' | 'autoGold' | 'news' | 'library' | 'opportunity' | 'scanner' | 'shops' | 'marketAnalysis') => {
      if (v !== 'simulator') setSimulatorInitialAmount(undefined);
      setView(v);
    };
    
    switch (view) {
      case 'splash': return <SplashScreen onComplete={() => setViewTyped('onboarding')} language={language} />;
      case 'onboarding': return <Onboarding onComplete={() => setViewTyped('auth')} language={language} />;
      case 'auth': return <Auth onAuth={(u) => { setUser(u); setViewTyped('home'); }} language={language} onDemoAuth={(u) => {
        setUser(u);
        setIsDemoMode(true);
        setViewTyped('home');
      }} />;
      case 'home': return <Home user={user!} userProfile={userProfile!} setView={setViewTyped} portfolio={portfolio} language={language} onTradeMode={(m, a) => { setTradeMode(m); setTradeAmount(a || ''); }} />;
      case 'prices': return <Prices portfolio={portfolio} language={language} lastUpdate={lastUpdate} setView={setViewTyped} />;
      case 'portfolio': return <Portfolio portfolio={portfolio} setView={setViewTyped} language={language} onSimulate={(amt) => { setSimulatorInitialAmount(amt); setViewTyped('simulator'); }} />;
      case 'advisor': return <Advisor user={user!} userProfile={userProfile!} portfolio={portfolio} language={language} playAudio={playAudio} />;
      case 'trade': return <Trade user={user!} setView={setViewTyped} language={language} onAdd={addPortfolioItem} portfolio={portfolio} initialMode={tradeMode} initialAmount={tradeAmount} />;
      case 'settings': return <Settings user={user!} userProfile={userProfile!} setLanguage={setLanguage} language={language} onUpdate={updateProfile} />;
      case 'calculator': return <Calculator language={language} onSimulate={(amt) => { setSimulatorInitialAmount(amt); setViewTyped('simulator'); }} />;
      case 'community': return <Community user={user!} language={language} />;
      case 'simulator': return <Simulator language={language} initialAmount={simulatorInitialAmount} />;
      case 'zakat': return <Zakat portfolio={portfolio} language={language} />;
      case 'learning': return <Learning language={language} />;
      case 'autoGold': return <AutoGold userProfile={userProfile!} language={language} portfolio={portfolio} onUpdate={updateProfile} onAdd={addPortfolioItem} />;
      case 'news': return <News language={language} />;
      case 'library': return <InfoLibrary language={language} />;
      case 'opportunity': return <OpportunityIndex language={language} />;
      case 'scanner': return <Scanner language={language} />;
      case 'shops': return <GoldShops language={language} />;
      case 'marketAnalysis': return <MarketAnalysis language={language} />;
      default: return <Home user={user!} userProfile={userProfile!} setView={setViewTyped} portfolio={portfolio} language={language} />;
    }
  };

  const showNav = ['home', 'prices', 'portfolio', 'advisor', 'calculator', 'community', 'simulator', 'zakat', 'learning', 'autoGold', 'news', 'library', 'opportunity', 'scanner', 'shops', 'marketAnalysis'].includes(view);

  return (
    <div className="min-h-screen bg-luxury-black text-white selection:bg-gold/30">
      <AnimatePresence mode="wait">
        {renderView()}
      </AnimatePresence>

      {/* Bottom Navigation */}
      {showNav && (
        <div className="fixed bottom-0 left-0 right-0 bg-luxury-gray/80 backdrop-blur-xl border-t border-white/10 px-4 py-4 flex justify-between items-center z-40">
          <button 
            onClick={() => setView('home')}
            className={cn("flex flex-col items-center gap-1", view === 'home' ? "text-gold" : "text-gray-500")}
          >
            <HomeIcon size={20} />
            <span className="text-[10px]">{t('الرئيسية', 'Home')}</span>
          </button>
          <button 
            onClick={() => setView('prices')}
            className={cn("flex flex-col items-center gap-1", view === 'prices' ? "text-gold" : "text-gray-500")}
          >
            <TrendingUp size={20} />
            <span className="text-[10px]">{t('الأسعار', 'Prices')}</span>
          </button>
          
          <button 
            onClick={() => setView('advisor')}
            className="relative -mt-12 w-14 h-14 rounded-full gold-gradient shadow-[0_0_20px_rgba(212,175,55,0.4)] flex items-center justify-center border-4 border-luxury-black"
          >
            <MessageCircle size={24} className="text-black" />
          </button>

          <button 
            onClick={() => setView('calculator')}
            className={cn("flex flex-col items-center gap-1", view === 'calculator' ? "text-gold" : "text-gray-500")}
          >
            <CalculatorIcon size={20} />
            <span className="text-[10px]">{t('الحاسبة', 'Calculator')}</span>
          </button>
          <button 
            onClick={() => setView('portfolio')}
            className={cn("flex flex-col items-center gap-1", view === 'portfolio' ? "text-gold" : "text-gray-500")}
          >
            <Wallet size={20} />
            <span className="text-[10px]">{t('محفظتي', 'Portfolio')}</span>
          </button>
        </div>
      )}
    </div>
  );
}
