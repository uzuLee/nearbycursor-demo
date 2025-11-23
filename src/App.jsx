import React, { useState, useEffect, useRef, useCallback, createContext, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MousePointer2, Zap, Globe, FileText, Code2, CheckCircle2, Sparkles, X, Copy,
  MessageSquare, Bot, ArrowRight, Move, Cpu, Terminal, RefreshCw, Languages,
  Command, Play, BookOpen, Link2, Youtube, Newspaper, Shield, Clock, Check,
  Star, ChevronDown, Mail, GraduationCap, Briefcase, Server, Laptop, Maximize2,
  Minimize2, Plus, Minus, ClipboardCheck, FileDown, Send, Reply, Trash2,
  Bold, Italic, Underline, List, Image, Paperclip, MoreHorizontal, ThumbsUp,
  Eye, ExternalLink, ChevronRight, Hash, AtSign, Calendar, Bug, Wrench,
  AlertTriangle, ChevronLeft, Home, HelpCircle, Award, Target, RotateCcw, Download
} from 'lucide-react';

// ============================================
// TOAST CONTEXT
// ============================================
const ToastContext = createContext();

const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([]);
  const addToast = useCallback((message, type = 'success', duration = 3000) => {
    const id = Date.now();
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), duration);
  }, []);

  return (
    <ToastContext.Provider value={{ addToast }}>
      {children}
      <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-3">
        <AnimatePresence>
          {toasts.map(toast => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: 20, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 100 }}
              className={`px-5 py-3 rounded-xl shadow-2xl backdrop-blur-xl flex items-center gap-3 ${
                toast.type === 'success' ? 'bg-green-500/20 border border-green-500/30 text-green-300' :
                toast.type === 'info' ? 'bg-indigo-500/20 border border-indigo-500/30 text-indigo-300' :
                'bg-amber-500/20 border border-amber-500/30 text-amber-300'
              }`}
            >
              {toast.type === 'success' && <CheckCircle2 className="w-5 h-5" />}
              {toast.type === 'info' && <ClipboardCheck className="w-5 h-5" />}
              <span className="text-sm font-medium">{toast.message}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </ToastContext.Provider>
  );
};

const useToast = () => useContext(ToastContext);

// ============================================
// SCENARIO DATA
// ============================================
const SCENARIOS = {
  business: {
    id: 'business',
    title: '직장인 메일',
    icon: Mail,
    mockApp: 'Microsoft Outlook',
    description: '메일에서 드래그 → 단축키 → 답장 자동 완성',
    from: { name: 'David Kim', email: 'david.kim@company.com', role: 'Director of Engineering' },
    to: { name: 'Me', email: 'me@company.com' },
    subject: 'Urgent: Project Alpha Q3 Roadmap Review & Budget Reallocation',
    date: '오늘 오전 9:42',
    content: `Dear Team,

Regarding the upcoming Q3 deliverable for Project Alpha, we've encountered a significant bottleneck in the backend integration phase. The current latency metrics are exceeding our SLA by 45%, which is unacceptable for the enterprise release.

Consequently, I am proposing a reallocation of the marketing budget (approx. $15k) to the DevOps infrastructure team to accelerate the server migration. We need to schedule an emergency stakeholder meeting by this Thursday to approve this pivot.

Please review the attached latency reports and come prepared with alternative solutions if you oppose the budget shift.

Best regards,
David Kim
Director of Engineering`,
    actions: [
      {
        id: 'reply_yes',
        label: '승인 답장',
        desc: 'Reply with approval',
        icon: ThumbsUp,
        result: {
          korean: '안녕하세요 David님,\n\n예산 재배정 제안에 동의합니다. 백엔드 지연 문제 해결이 우선시되어야 한다는 점에 공감합니다.\n\n목요일 회의에서 세부 사항을 논의하겠습니다.',
          english: `Hi David,

I agree with your proposal for budget reallocation. I understand that resolving the backend latency issue should be our top priority.

Let's discuss the details at Thursday's meeting. I'll prepare some infrastructure optimization suggestions as well.

Best regards`
        }
      },
      {
        id: 'reply_no',
        label: '거절 답장',
        desc: 'Reply with concerns',
        icon: MessageSquare,
        result: {
          korean: '안녕하세요 David님,\n\n예산 재배정의 필요성은 이해하지만, Q4 마케팅 캠페인에 차질이 우려됩니다.\n\n인프라 최적화를 먼저 검토해보는 것은 어떨까요?',
          english: `Hi David,

While I understand the need for budget reallocation, I have concerns about the impact on our Q4 marketing campaigns.

Could we first explore infrastructure optimization options before committing to the budget shift? I'd like to discuss alternative solutions at Thursday's meeting.

Best regards`
        }
      },
      {
        id: 'summary',
        label: '3줄 요약',
        desc: 'Summarize key points',
        icon: FileText,
        result: {
          korean: '1. 프로젝트 알파 백엔드 지연 발생 (SLA 45% 초과)\n2. 마케팅 예산 $15k를 DevOps로 재배정 제안\n3. 목요일까지 긴급 승인 회의 필요',
          english: null
        }
      }
    ]
  },
  pdf: {
    id: 'pdf',
    title: '학생 PDF 요약',
    icon: GraduationCap,
    mockApp: 'Adobe Acrobat Reader',
    description: 'PDF에서 드래그 → 요약 → 노트에 자동 정리',
    documentTitle: 'The Impact of AI on Modern Healthcare',
    chapter: 'Chapter 3',
    content: `3.1 Introduction to AI in Medical Diagnosis

Artificial Intelligence has revolutionized the healthcare industry by providing unprecedented accuracy in diagnostic procedures. Machine learning algorithms, particularly deep learning neural networks, have demonstrated remarkable capability in analyzing medical imaging data, including X-rays, MRIs, and CT scans.

Recent studies published in the Journal of Medical AI (2024) indicate that AI-assisted diagnosis achieves 94.5% accuracy in detecting early-stage cancers, compared to 87.2% for traditional methods.

3.2 Challenges and Ethical Considerations

Despite these advances, significant challenges remain. Data privacy concerns, algorithmic bias in training datasets, and the "black box" nature of deep learning models pose ongoing ethical dilemmas.`,
    actions: [
      {
        id: 'summary',
        label: '핵심 요약',
        desc: 'Key points summary',
        icon: FileText,
        result: {
          title: 'AI 의료 진단 - 핵심 요약',
          content: '• AI 진단 정확도: 94.5% (기존 87.2% 대비 +7.3%p)\n• 딥러닝이 X-ray, MRI, CT 분석에 탁월\n• 주요 과제: 프라이버시, 알고리즘 편향, 설명가능성'
        }
      },
      {
        id: 'report',
        label: '레포트 초안',
        desc: 'Draft report outline',
        icon: BookOpen,
        result: {
          title: 'AI 의료 진단 레포트',
          content: '1. 서론\n   AI가 의료 산업에 가져온 혁신적 변화\n\n2. 본론\n   2.1 AI 진단 정확도: 94.5%\n   2.2 조기 암 발견에서의 효과\n   2.3 의료 영상 분석 기술\n\n3. 한계점\n   - 데이터 프라이버시\n   - 알고리즘 편향\n   - 블랙박스 문제\n\n4. 결론\n   효율성과 윤리적 책임의 균형 필요'
        }
      },
      {
        id: 'quiz',
        label: '퀴즈 생성',
        desc: 'Generate study quiz',
        icon: CheckCircle2,
        result: {
          title: '복습 퀴즈',
          content: 'Q1. AI 보조 진단의 암 조기 발견 정확도는?\n→ 94.5%\n\nQ2. 기존 방식 대비 향상된 수치는?\n→ 7.3%p\n\nQ3. AI 의료의 3대 윤리적 과제는?\n→ 프라이버시, 알고리즘 편향, 블랙박스'
        }
      }
    ]
  },
  youtube: {
    id: 'youtube',
    title: '유튜브 요약',
    icon: Youtube,
    mockApp: 'Google Chrome',
    description: '영상 보기 전에 3줄로 먼저 파악',
    videoTitle: 'The Future of AI: Sam Altman\'s Vision for 2025',
    channel: 'TechVision',
    views: '2.4M',
    duration: '45:32',
    thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg',
    content: `OpenAI CEO Sam Altman discusses the roadmap for artificial general intelligence, the challenges of AI safety, and how GPT-5 will transform the way we work and live.

Join us as we explore the cutting-edge developments in AI technology. Sam Altman shares insights on multimodal AI, reasoning capabilities, and the future of human-AI collaboration.`,
    actions: [
      {
        id: 'summary',
        label: '3줄 요약',
        desc: 'Quick summary',
        icon: FileText,
        result: '1. Sam Altman이 AGI 로드맵과 GPT-5의 혁신 소개\n2. AI 안전성과 인간-AI 협업의 미래 비전 제시\n3. 멀티모달 AI와 추론 능력 발전 방향 논의'
      },
      {
        id: 'timestamps',
        label: '타임스탬프',
        desc: 'Chapter markers',
        icon: Clock,
        result: '00:00 - 인트로\n03:24 - AGI란 무엇인가?\n12:15 - GPT-5 미리보기\n21:08 - AI 안전성 논의\n33:42 - 미래 전망\n42:10 - Q&A'
      },
      {
        id: 'worth',
        label: '볼 가치 판단',
        desc: 'Worth watching?',
        icon: Eye,
        result: '⏱️ 길이: 45분 32초\n📊 정보 밀도: 높음\n🎯 추천: AI/테크 관심자\n\n✅ 볼 가치 있음\n→ 최신 AI 트렌드 인사이트 제공'
      }
    ]
  },
  article: {
    id: 'article',
    title: '기사 번역',
    icon: Newspaper,
    mockApp: 'Safari',
    description: '외국 기사를 내 언어로 바로 이해',
    source: 'TechCrunch',
    date: 'November 23, 2024',
    headline: 'Tech Giants Report Record AI Investments',
    content: `SAN FRANCISCO — Major technology companies announced unprecedented investments in artificial intelligence infrastructure during Q3 2024, with combined spending exceeding $50 billion.

"We're witnessing a fundamental shift in computing paradigms," said Microsoft CEO Satya Nadella during yesterday's earnings call. "AI is not just a feature—it's becoming the foundation of everything we build."

Amazon Web Services reported a 42% year-over-year increase in AI-related cloud services revenue.`,
    actions: [
      {
        id: 'translate',
        label: '한국어 번역',
        desc: 'Translate to Korean',
        icon: Languages,
        result: {
          headline: '테크 대기업들, 사상 최대 AI 투자 발표',
          content: '샌프란시스코 — 주요 테크 기업들이 2024년 3분기 AI 인프라에 전례 없는 투자를 발표했으며, 총 투자액이 500억 달러를 넘어섰다.\n\n"컴퓨팅 패러다임의 근본적인 변화를 목격하고 있습니다." 마이크로소프트 CEO 사티아 나델라가 어제 실적 발표에서 밝혔다.\n\nAWS는 AI 클라우드 서비스 매출이 전년 대비 42% 증가했다고 발표했다.'
        }
      },
      {
        id: 'simplify',
        label: '쉬운 표현',
        desc: 'Simplify for easy reading',
        icon: Sparkles,
        result: {
          headline: '쉽게 말하면...',
          content: '큰 IT 회사들(마이크로소프트, 아마존 등)이 AI에 엄청난 돈을 쏟아붓고 있어요.\n\n3개월 동안 무려 60조 원 이상을 투자했대요!\n\nMS 사장은 "이제 AI 없이는 아무것도 안 만든다"고 했어요.'
        }
      }
    ]
  },
  coding: {
    id: 'coding',
    title: '코드 분석',
    icon: Code2,
    mockApp: 'Visual Studio Code',
    description: '레거시 코드를 모던하게 리팩토링',
    fileName: 'userService.js',
    content: `function processUserData(users) {
  var results = [];
  for (var i = 0; i < users.length; i++) {
    if (users[i].age > 18) {
      var temp = {
        n: users[i].name,
        e: users[i].email,
        s: 'active'
      };
      results.push(temp);
    }
  }
  return results;
}`,
    actions: [
      {
        id: 'refactor',
        label: '모던 JS 리팩토링',
        desc: 'Modernize code',
        icon: Zap,
        result: `const processUserData = (users = []) => {
  return users
    .filter(user => user?.age > 18)
    .map(({ name, email }) => ({
      name,
      email,
      status: 'active'
    }));
};`
      },
      {
        id: 'explain',
        label: '코드 설명',
        desc: 'Explain code',
        icon: Bot,
        result: '이 함수는 사용자 배열을 받아 18세 이상인 성인만 필터링합니다.\n\n1. for문으로 배열 순회\n2. age > 18 조건 확인\n3. 이름, 이메일, 상태를 담은 새 객체 생성\n4. 결과 배열 반환'
      },
      {
        id: 'bugs',
        label: '버그 분석',
        desc: 'Find potential bugs',
        icon: Shield,
        result: '⚠️ 발견된 문제:\n\n1. users가 null이면 에러 발생\n2. age 속성 없을 시 undefined 비교\n3. var 사용 → 호이스팅 이슈\n4. 축약된 키 이름 (n, e, s) → 가독성 저하\n\n🔧 권장: Optional chaining + 기본값 추가'
      }
    ]
  },
  image: {
    id: 'image',
    title: '이미지 분석',
    icon: Image,
    mockApp: 'Photos',
    description: '이미지를 우클릭하면 AI가 분석합니다',
    imageName: 'NearbyCursor_Promo.png',
    imageAlt: 'NearbyCursor AI 어시스턴트 노트북 이미지',
    content: null,
    actions: [
      {
        id: 'describe',
        label: '이미지 설명',
        desc: 'Describe image content',
        icon: Eye,
        result: '🖼️ 이미지 분석 결과\n\n현대적인 사무실 환경에서 촬영된 제품 프로모션 사진입니다.\n\n📍 주요 요소:\n• 중앙: MacBook 노트북에 표시된 "Welcome to NearbyCursor" 화면\n• 배경: 창문 너머 도시 건물들이 보이는 밝은 사무실\n• 좌측: 초록색 관엽식물이 놓인 화분\n• 전체: 깔끔한 원목 책상 위 미니멀한 구성\n\n🏷️ 태그: #제품사진 #AI #소프트웨어 #테크 #업무환경 #프로모션\n\n📊 이미지 품질: 높음 (고해상도, 전문 촬영)'
      },
      {
        id: 'extract_text',
        label: 'OCR 텍스트 추출',
        desc: 'Extract text from image',
        icon: FileText,
        result: '📝 OCR 스캔 결과\n\n감지된 텍스트:\n━━━━━━━━━━━━━━━━━━━━\nWelcome to\nNearbyCursor\nYour AI Assistant\nVersion 2.0\n━━━━━━━━━━━━━━━━━━━━\n\n📊 텍스트 영역: 1개\n🔤 인식 신뢰도: 99.2%\n📋 클립보드에 복사됨!'
      },
      {
        id: 'similar',
        label: '유사 이미지 검색',
        desc: 'Find similar images',
        icon: Target,
        result: '🔍 유사 이미지 검색 결과\n\n내 라이브러리에서 비슷한 이미지 3개를 찾았습니다:\n\n1. Product_Launch_2024.jpg (94% 유사)\n2. Office_Setup_Promo.png (89% 유사)\n3. Tech_Workspace.jpg (82% 유사)\n\n🏷️ 공통 태그: 제품, 프로모션, 노트북, 사무실\n📁 추천 앨범: "마케팅 자료"'
      },
      {
        id: 'enhance',
        label: 'AI 보정 제안',
        desc: 'Suggest enhancements',
        icon: Sparkles,
        result: '✨ AI 보정 제안\n\n현재 이미지 상태: 양호\n\n🎨 추천 보정:\n• 밝기: +8% (노트북 화면 강조)\n• 대비: +5% (텍스트 가독성 향상)\n• 화이트 밸런스: 약간 따뜻하게\n• 선명도: +12% (제품 디테일 강화)\n\n🪄 원클릭 프리셋:\n→ "제품 프로모션" 적용 시 최적 결과 예상\n→ "소셜미디어 최적화" 프리셋 추천'
      }
    ]
  },
  bugfix: {
    id: 'bugfix',
    title: '버그 수정',
    icon: Bug,
    mockApp: 'Visual Studio Code',
    description: '버그가 있는 코드를 AI가 자동으로 수정',
    fileName: 'authService.js',
    content: `async function authenticateUser(email, password) {
  const user = await db.findUser(email);

  if (user.password == password) {
    const token = jwt.sign(user, SECRET);
    return { success: true, token: token };
  }

  return { success: false };
}

function validateEmail(email) {
  if (email.includes('@')) {
    return true;
  }
}`,
    bugList: [
      { line: 4, type: 'security', desc: '== 대신 === 사용 필요 + 평문 비밀번호 비교' },
      { line: 5, type: 'security', desc: 'user 객체 전체를 토큰에 포함 (민감정보 노출)' },
      { line: 12, type: 'logic', desc: 'false 반환 누락 → undefined 반환' },
      { line: 11, type: 'validation', desc: '이메일 검증 로직 불충분' }
    ],
    actions: [
      {
        id: 'fix_all',
        label: '모든 버그 수정',
        desc: 'Fix all issues automatically',
        icon: Wrench,
        result: {
          fixed: `async function authenticateUser(email, password) {
  if (!validateEmail(email)) {
    return { success: false, error: 'Invalid email format' };
  }

  const user = await db.findUser(email);
  if (!user) {
    return { success: false, error: 'User not found' };
  }

  const isValid = await bcrypt.compare(password, user.hashedPassword);
  if (!isValid) {
    return { success: false, error: 'Invalid credentials' };
  }

  const token = jwt.sign(
    { userId: user.id, email: user.email },
    SECRET,
    { expiresIn: '24h' }
  );

  return { success: true, token };
}

function validateEmail(email) {
  const emailRegex = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/;
  return emailRegex.test(email);
}`,
          changes: [
            { type: 'security', desc: 'bcrypt.compare()로 해시 비밀번호 비교', status: 'fixed' },
            { type: 'security', desc: 'JWT에 최소한의 정보만 포함', status: 'fixed' },
            { type: 'security', desc: '토큰 만료 시간 추가', status: 'fixed' },
            { type: 'logic', desc: '이메일 검증 정규식 적용', status: 'fixed' },
            { type: 'logic', desc: '명시적 반환값 추가', status: 'fixed' },
            { type: 'defensive', desc: 'user null 체크 추가', status: 'fixed' }
          ]
        }
      },
      {
        id: 'security_only',
        label: '보안 이슈만 수정',
        desc: 'Fix security vulnerabilities',
        icon: Shield,
        result: {
          korean: '🔒 보안 취약점 3개 발견:\n\n1. 평문 비밀번호 비교 → bcrypt 사용\n2. JWT에 전체 user 객체 포함 → userId만 포함\n3. 토큰 만료 없음 → expiresIn 추가',
          english: null
        }
      },
      {
        id: 'explain_bugs',
        label: '버그 설명',
        desc: 'Explain each bug',
        icon: AlertTriangle,
        result: {
          korean: '🐛 발견된 버그 4개:\n\n1. Line 4: == 사용 (타입 강제 변환 위험)\n2. Line 5: user 전체를 토큰에 저장 (비밀번호 노출!)\n3. Line 11-13: 이메일에 @ 포함 여부만 확인 (test@는 통과)\n4. Line 13: else 없이 함수 종료 → undefined 반환',
          english: null
        }
      }
    ]
  }
};

// ============================================
// HOOKS
// ============================================
const useDraggable = (initialPosition, onDragStateChange) => {
  const [position, setPosition] = useState(initialPosition);
  const [isDragging, setIsDragging] = useState(false);
  const offset = useRef({ x: 0, y: 0 });

  const handleMouseDown = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
    if (onDragStateChange) onDragStateChange(true);
    // 현재 화면 위치 기준으로 offset 계산 (position.y는 문서 기준이므로 scrollY를 빼서 화면 기준으로 변환)
    const screenY = position.y - window.scrollY;
    offset.current = { x: e.clientX - position.x, y: e.clientY - screenY };
  }, [position, onDragStateChange]);

  useEffect(() => {
    if (!isDragging) return;
    const handleMouseMove = (e) => {
      // 화면 기준 Y를 문서 기준으로 변환해서 저장
      setPosition({
        x: e.clientX - offset.current.x,
        y: (e.clientY - offset.current.y) + window.scrollY
      });
    };
    const handleMouseUp = () => {
      setIsDragging(false);
      if (onDragStateChange) onDragStateChange(false);
    };
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, onDragStateChange]);

  return { position, setPosition, handleMouseDown, isDragging };
};

// ============================================
// RESULT VIEWS - 각 시나리오별 삽입 후 화면
// ============================================

// 메일 답장 작성 화면
const EmailComposeView = ({ scenario, actionResult, onClose }) => {
  const { addToast } = useToast();
  const isReply = actionResult.english !== null;

  const handleSend = () => {
    addToast('메일이 전송되었습니다!', 'success');
    setTimeout(onClose, 1500);
  };

  if (!isReply) {
    // 요약인 경우 간단한 노트 뷰
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="h-full flex flex-col bg-[#1a1a1d] rounded-xl overflow-hidden"
      >
        <div className="h-10 bg-[#252528] flex items-center px-4 gap-2">
          <FileText className="w-4 h-4 text-yellow-400" />
          <span className="text-sm text-gray-300">메모</span>
        </div>
        <div className="flex-1 p-6">
          <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-xl p-4">
            <div className="text-xs text-yellow-400 mb-2">📌 메일 요약</div>
            <div className="text-sm text-gray-300 whitespace-pre-wrap leading-relaxed">
              {actionResult.korean}
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="h-full flex flex-col bg-[#1a1a1d] rounded-xl overflow-hidden"
    >
      {/* 메일 작성 헤더 */}
      <div className="h-12 bg-gradient-to-r from-blue-600 to-blue-500 flex items-center px-4 justify-between">
        <div className="flex items-center gap-2">
          <Reply className="w-4 h-4 text-white" />
          <span className="text-sm font-medium text-white">새 메일 작성</span>
        </div>
        <div className="flex gap-2">
          <button onClick={onClose} className="p-1 hover:bg-white/20 rounded">
            <X className="w-4 h-4 text-white" />
          </button>
        </div>
      </div>

      {/* 메일 폼 */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* To 필드 */}
        <div className="px-4 py-3 border-b border-white/5 flex items-center gap-3">
          <span className="text-xs text-gray-500 w-12">To:</span>
          <div className="flex items-center gap-2 bg-blue-500/10 px-3 py-1 rounded-full">
            <span className="text-sm text-blue-300">{scenario.from.name}</span>
            <span className="text-xs text-gray-500">&lt;{scenario.from.email}&gt;</span>
          </div>
        </div>

        {/* Subject 필드 */}
        <div className="px-4 py-3 border-b border-white/5 flex items-center gap-3">
          <span className="text-xs text-gray-500 w-12">Subject:</span>
          <span className="text-sm text-gray-300">Re: {scenario.subject}</span>
        </div>

        {/* 본문 */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {/* 영어 답장 (실제 전송될 내용) */}
          <div className="bg-[#121214] rounded-xl p-4 border border-white/5">
            <div className="flex items-center gap-2 mb-3">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <span className="text-xs text-green-400">영어로 전송됨 (English)</span>
            </div>
            <div className="text-sm text-gray-300 whitespace-pre-wrap leading-relaxed font-mono">
              {actionResult.english}
            </div>
          </div>

          {/* 한글 번역 (참고용) */}
          <div className="bg-indigo-500/5 rounded-xl p-4 border border-indigo-500/20">
            <div className="flex items-center gap-2 mb-3">
              <Languages className="w-4 h-4 text-indigo-400" />
              <span className="text-xs text-indigo-400">한국어 번역 (참고용)</span>
            </div>
            <div className="text-sm text-gray-400 whitespace-pre-wrap leading-relaxed">
              {actionResult.korean}
            </div>
          </div>
        </div>

        {/* 하단 툴바 */}
        <div className="h-14 bg-[#121214] border-t border-white/5 flex items-center justify-between px-4">
          <div className="flex gap-2">
            <button className="p-2 hover:bg-white/5 rounded text-gray-500"><Bold className="w-4 h-4" /></button>
            <button className="p-2 hover:bg-white/5 rounded text-gray-500"><Italic className="w-4 h-4" /></button>
            <button className="p-2 hover:bg-white/5 rounded text-gray-500"><Paperclip className="w-4 h-4" /></button>
          </div>
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={handleSend}
            className="px-6 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-sm font-medium flex items-center gap-2"
          >
            <Send className="w-4 h-4" />
            보내기
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

// 노션 스타일 문서 편집기
const DocumentEditorView = ({ scenario, actionResult, onClose }) => {
  const { addToast } = useToast();

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="h-full flex flex-col bg-[#191919] rounded-xl overflow-hidden"
    >
      {/* Notion 스타일 헤더 */}
      <div className="h-10 bg-[#202020] flex items-center px-4 justify-between border-b border-white/5">
        <div className="flex items-center gap-2">
          <FileText className="w-4 h-4 text-gray-400" />
          <span className="text-sm text-gray-300">내 노트</span>
          <ChevronRight className="w-3 h-3 text-gray-600" />
          <span className="text-sm text-gray-400">{actionResult.title}</span>
        </div>
        <button onClick={onClose} className="p-1 hover:bg-white/10 rounded">
          <X className="w-4 h-4 text-gray-500" />
        </button>
      </div>

      {/* 문서 본문 */}
      <div className="flex-1 overflow-y-auto p-8">
        {/* 제목 */}
        <h1 className="text-3xl font-bold text-white mb-2">{actionResult.title}</h1>

        {/* 메타 정보 */}
        <div className="flex items-center gap-4 text-xs text-gray-500 mb-8">
          <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> 방금 생성됨</span>
          <span className="flex items-center gap-1"><FileText className="w-3 h-3" /> {scenario.documentTitle}</span>
        </div>

        {/* 내용 */}
        <div className="prose prose-invert max-w-none">
          <div className="text-gray-300 whitespace-pre-wrap leading-relaxed text-[15px]">
            {actionResult.content}
          </div>
        </div>

        {/* AI 생성 표시 */}
        <div className="mt-8 pt-4 border-t border-white/5">
          <div className="inline-flex items-center gap-2 bg-indigo-500/10 px-3 py-1.5 rounded-full">
            <Sparkles className="w-3 h-3 text-indigo-400" />
            <span className="text-xs text-indigo-300">NearbyCursor AI로 생성됨</span>
          </div>
        </div>
      </div>

      {/* 하단 액션 */}
      <div className="h-12 bg-[#202020] border-t border-white/5 flex items-center justify-end px-4 gap-2">
        <button
          onClick={() => {
            navigator.clipboard.writeText(actionResult.content);
            addToast('클립보드에 복사되었습니다', 'info');
          }}
          className="px-4 py-1.5 text-sm text-gray-400 hover:text-white hover:bg-white/5 rounded-lg flex items-center gap-2"
        >
          <Copy className="w-4 h-4" /> 복사
        </button>
        <button
          onClick={() => addToast('노트에 저장되었습니다!', 'success')}
          className="px-4 py-1.5 bg-white text-black text-sm font-medium rounded-lg hover:bg-gray-200"
        >
          저장
        </button>
      </div>
    </motion.div>
  );
};

// 유튜브 요약 오버레이
const YoutubeSummaryView = ({ scenario, actionResult, onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="h-full flex flex-col bg-[#0f0f0f] rounded-xl overflow-hidden"
    >
      {/* 브라우저 헤더 */}
      <div className="h-10 bg-[#202020] flex items-center px-4 gap-2">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-[#ff5f57]"></div>
          <div className="w-3 h-3 rounded-full bg-[#febc2e]"></div>
          <div className="w-3 h-3 rounded-full bg-[#28c840]"></div>
        </div>
        <div className="flex-1 mx-4">
          <div className="bg-[#121212] rounded-full px-4 py-1 text-xs text-gray-500 flex items-center gap-2">
            <span>youtube.com/watch?v=AI_Future_2025</span>
          </div>
        </div>
      </div>

      {/* 콘텐츠 영역 */}
      <div className="flex-1 flex overflow-hidden">
        {/* 비디오 영역 */}
        <div className="flex-1 p-4">
          {/* 썸네일 */}
          <div className="aspect-video bg-gradient-to-br from-indigo-900 to-purple-900 rounded-xl flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 bg-white/20 rounded-full flex items-center justify-center backdrop-blur">
                <Play className="w-10 h-10 text-white ml-1" />
              </div>
            </div>
            <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-0.5 rounded text-xs text-white">
              {scenario.duration}
            </div>
          </div>

          {/* 비디오 정보 */}
          <h2 className="text-lg font-bold text-white mt-4">{scenario.videoTitle}</h2>
          <div className="flex items-center gap-2 mt-2 text-sm text-gray-400">
            <span>{scenario.channel}</span>
            <span>•</span>
            <span>조회수 {scenario.views}회</span>
          </div>
        </div>

        {/* AI 요약 사이드바 */}
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="w-80 bg-[#1a1a1d] border-l border-white/5 flex flex-col"
        >
          <div className="p-4 border-b border-white/5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <Sparkles className="w-4 h-4 text-white" />
                </div>
                <div>
                  <div className="text-sm font-medium text-white">AI 요약</div>
                  <div className="text-[10px] text-gray-500">NearbyCursor</div>
                </div>
              </div>
              <button onClick={onClose} className="p-1 hover:bg-white/10 rounded">
                <X className="w-4 h-4 text-gray-500" />
              </button>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-xl p-4 border border-indigo-500/20">
              <div className="text-sm text-gray-300 whitespace-pre-wrap leading-relaxed">
                {typeof actionResult === 'string' ? actionResult : actionResult?.content || ''}
              </div>
            </div>

            {/* 시청 권장 */}
            <div className="mt-4 p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
              <div className="flex items-center gap-2 text-green-400 text-sm">
                <CheckCircle2 className="w-4 h-4" />
                <span>시청 추천</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
};

// 기사 번역 뷰
const ArticleTranslateView = ({ scenario, actionResult, onClose }) => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="h-full flex flex-col bg-white rounded-xl overflow-hidden"
    >
      {/* 브라우저 헤더 */}
      <div className="h-10 bg-gray-100 flex items-center px-4 gap-2 border-b">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-[#ff5f57]"></div>
          <div className="w-3 h-3 rounded-full bg-[#febc2e]"></div>
          <div className="w-3 h-3 rounded-full bg-[#28c840]"></div>
        </div>
        <div className="flex-1 mx-4">
          <div className="bg-white rounded-full px-4 py-1 text-xs text-gray-500 border flex items-center gap-2">
            <span>techcrunch.com/article/...</span>
          </div>
        </div>
      </div>

      {/* 기사 본문 */}
      <div className="flex-1 overflow-y-auto">
        <div className="max-w-2xl mx-auto p-8">
          {/* 소스 */}
          <div className="text-sm text-green-600 font-medium mb-2">{scenario.source}</div>

          {/* 번역된 헤드라인 */}
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            {actionResult.headline}
          </h1>

          {/* 날짜 */}
          <div className="text-sm text-gray-500 mb-6">{scenario.date}</div>

          {/* 번역된 본문 */}
          <div className="text-gray-700 leading-relaxed whitespace-pre-wrap text-lg">
            {actionResult.content}
          </div>

          {/* AI 번역 표시 */}
          <div className="mt-8 p-4 bg-indigo-50 rounded-xl border border-indigo-100">
            <div className="flex items-center gap-2">
              <Languages className="w-5 h-5 text-indigo-600" />
              <span className="text-sm font-medium text-indigo-900">NearbyCursor AI 번역</span>
            </div>
            <p className="text-xs text-indigo-600 mt-1">원문은 영어로 작성되었습니다</p>
          </div>
        </div>
      </div>

      {/* 닫기 버튼 */}
      <div className="h-12 bg-gray-50 border-t flex items-center justify-end px-4">
        <button onClick={onClose} className="px-4 py-1.5 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700">
          확인
        </button>
      </div>
    </motion.div>
  );
};

// 코드 Diff 뷰
const CodeDiffView = ({ scenario, actionResult, actionId, onClose }) => {
  const { addToast } = useToast();
  const isRefactor = actionId === 'refactor';

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="h-full flex flex-col bg-[#1e1e1e] rounded-xl overflow-hidden"
    >
      {/* VSCode 헤더 */}
      <div className="h-8 bg-[#323233] flex items-center px-2 gap-2">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-[#ff5f57]"></div>
          <div className="w-3 h-3 rounded-full bg-[#febc2e]"></div>
          <div className="w-3 h-3 rounded-full bg-[#28c840]"></div>
        </div>
        <div className="flex-1 flex items-center justify-center">
          <span className="text-xs text-gray-400">{scenario.fileName}</span>
        </div>
      </div>

      {/* 탭 바 */}
      <div className="h-9 bg-[#252526] flex items-center border-b border-[#1e1e1e]">
        {isRefactor ? (
          <>
            <div className="px-4 h-full flex items-center gap-2 bg-[#1e1e1e] border-r border-[#1e1e1e] text-red-400 text-xs">
              <span className="w-2 h-2 rounded-full bg-red-500"></span>
              Before
            </div>
            <div className="px-4 h-full flex items-center gap-2 bg-[#1e1e1e] border-r border-[#1e1e1e] text-green-400 text-xs">
              <span className="w-2 h-2 rounded-full bg-green-500"></span>
              After (리팩토링됨)
            </div>
          </>
        ) : (
          <div className="px-4 h-full flex items-center gap-2 text-gray-400 text-xs">
            <Bot className="w-3 h-3" />
            AI 분석 결과
          </div>
        )}
      </div>

      {/* 코드 영역 */}
      <div className="flex-1 flex overflow-hidden">
        {isRefactor ? (
          <>
            {/* Before */}
            <div className="flex-1 border-r border-[#1e1e1e] overflow-auto">
              <div className="p-4">
                <div className="text-xs text-red-400 mb-2">// 기존 코드</div>
                <pre className="text-sm text-gray-300 font-mono leading-6">
                  <code>{scenario.content}</code>
                </pre>
              </div>
            </div>
            {/* After */}
            <div className="flex-1 overflow-auto bg-green-500/5">
              <div className="p-4">
                <div className="text-xs text-green-400 mb-2">// 리팩토링된 코드</div>
                <pre className="text-sm text-gray-300 font-mono leading-6">
                  <code>{actionResult}</code>
                </pre>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 overflow-auto p-4">
            <div className="bg-[#252526] rounded-lg p-4 border border-[#3c3c3c]">
              <div className="text-sm text-gray-300 whitespace-pre-wrap leading-relaxed">
                {actionResult}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* 하단 액션 */}
      <div className="h-10 bg-[#252526] border-t border-[#1e1e1e] flex items-center justify-between px-4">
        <div className="text-xs text-gray-500">
          {isRefactor ? '✨ 모던 JavaScript (ES6+)로 변환됨' : '🔍 코드 분석 완료'}
        </div>
        <div className="flex gap-2">
          <button onClick={onClose} className="px-3 py-1 text-xs text-gray-400 hover:text-white">
            닫기
          </button>
          {isRefactor && (
            <button
              onClick={() => addToast('코드가 적용되었습니다!', 'success')}
              className="px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-500"
            >
              적용하기
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
};

// 이미지 분석 결과 뷰
const ImageResultView = ({ scenario, actionResult, action, onClose }) => {
  const { addToast } = useToast();
  const ActionIcon = action.icon;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="h-full flex flex-col bg-[#0a0a0a] rounded-xl overflow-hidden"
    >
      {/* macOS 스타일 헤더 */}
      <div className="h-12 bg-[#2c2c2e] flex items-center px-4 justify-between">
        <div className="flex items-center gap-3">
          <div className="flex gap-2">
            <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <div className="w-3 h-3 rounded-full bg-[#28c840]" />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <ActionIcon className="w-4 h-4 text-indigo-400" />
          <span className="text-sm text-gray-300">{action.label}</span>
        </div>
        <button onClick={onClose} className="p-1.5 hover:bg-white/10 rounded">
          <X className="w-4 h-4 text-gray-500" />
        </button>
      </div>

      {/* 콘텐츠 */}
      <div className="flex-1 flex overflow-hidden">
        {/* 이미지 미리보기 */}
        <div className="w-2/5 p-4 bg-[#1c1c1e] flex flex-col">
          <div className="flex-1 rounded-xl overflow-hidden relative">
            <img
              src="/test-image.png"
              alt={scenario.imageAlt}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </div>
          <div className="mt-3 text-center">
            <p className="text-sm text-white font-medium">{scenario.imageName}</p>
            <p className="text-xs text-gray-500">1920 × 1280</p>
          </div>
        </div>

        {/* 분석 결과 */}
        <div className="flex-1 p-6 overflow-y-auto bg-[#121214]">
          <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-2xl p-5 border border-indigo-500/20">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div>
                <span className="text-sm font-semibold text-white">AI 분석 완료</span>
                <p className="text-[10px] text-gray-500">NearbyCursor Vision</p>
              </div>
            </div>
            <div className="text-sm text-gray-300 whitespace-pre-wrap leading-relaxed">
              {actionResult}
            </div>
          </div>
        </div>
      </div>

      {/* 하단 액션 */}
      <div className="h-14 bg-[#1c1c1e] border-t border-white/5 flex items-center justify-between px-4">
        <div className="text-xs text-gray-500">
          분석 완료 • {new Date().toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })}
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => {
              navigator.clipboard.writeText(actionResult);
              addToast('클립보드에 복사되었습니다', 'info');
            }}
            className="px-4 py-2 text-sm text-gray-400 hover:text-white hover:bg-white/5 rounded-lg flex items-center gap-2"
          >
            <Copy className="w-4 h-4" /> 복사
          </button>
          <button
            onClick={() => {
              addToast('결과가 저장되었습니다', 'success');
              setTimeout(onClose, 500);
            }}
            className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium rounded-lg"
          >
            확인
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// PDF 퀴즈 결과 뷰 (퀴즈 풀기 기능 포함)
const QuizResultView = ({ scenario, actionResult, onClose }) => {
  const { addToast } = useToast();
  const [quizMode, setQuizMode] = useState(false);
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showAnswer, setShowAnswer] = useState(false);
  const [score, setScore] = useState(0);

  // 퀴즈 데이터 파싱 (actionResult에서 추출)
  const quizData = [
    { q: 'AI 보조 진단의 암 조기 발견 정확도는?', a: '94.5%', options: ['87.2%', '94.5%', '91.0%', '85.5%'], correct: 1 },
    { q: '기존 방식 대비 향상된 수치는?', a: '7.3%p', options: ['5.0%p', '10.0%p', '7.3%p', '3.5%p'], correct: 2 },
    { q: 'AI 의료의 3대 윤리적 과제가 아닌 것은?', a: '속도', options: ['프라이버시', '알고리즘 편향', '블랙박스', '속도'], correct: 3 }
  ];

  const handleAnswer = (idx) => {
    setSelected(idx);
    setShowAnswer(true);
    if (idx === quizData[currentQ].correct) {
      setScore(s => s + 1);
    }
  };

  const nextQ = () => {
    if (currentQ < quizData.length - 1) {
      setCurrentQ(currentQ + 1);
      setSelected(null);
      setShowAnswer(false);
    }
  };

  if (!quizMode) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="h-full flex flex-col bg-[#191919] rounded-xl overflow-hidden"
      >
        <div className="h-10 bg-[#202020] flex items-center px-4 justify-between border-b border-white/5">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-green-400" />
            <span className="text-sm text-gray-300">생성된 퀴즈</span>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded">
            <X className="w-4 h-4 text-gray-500" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="text-sm text-gray-300 whitespace-pre-wrap leading-relaxed mb-6">
            {actionResult.content}
          </div>

          {/* 퀴즈 풀기 버튼 */}
          <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => setQuizMode(true)}
            className="w-full py-4 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl font-semibold flex items-center justify-center gap-3"
          >
            <HelpCircle className="w-5 h-5" />
            지금 바로 퀴즈 풀기
          </motion.button>
        </div>
      </motion.div>
    );
  }

  const isFinished = currentQ === quizData.length - 1 && showAnswer;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="h-full flex flex-col bg-[#191919] rounded-xl overflow-hidden"
    >
      <div className="h-10 bg-[#202020] flex items-center px-4 justify-between border-b border-white/5">
        <div className="flex items-center gap-2">
          <HelpCircle className="w-4 h-4 text-amber-400" />
          <span className="text-sm text-gray-300">퀴즈 {currentQ + 1}/{quizData.length}</span>
        </div>
        <span className="text-sm text-green-400">{score}점</span>
      </div>

      {isFinished ? (
        <div className="flex-1 flex flex-col items-center justify-center p-6">
          <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 ${
            score >= 2 ? 'bg-green-500' : 'bg-amber-500'
          }`}>
            <Award className="w-8 h-8 text-white" />
          </div>
          <h3 className="text-xl font-bold mb-2">{score >= 2 ? '잘했어요!' : '다음엔 더 잘할 수 있어요!'}</h3>
          <p className="text-2xl font-bold text-white mb-4">{score} / {quizData.length}</p>
          <button onClick={onClose} className="px-6 py-2 bg-white/10 rounded-xl hover:bg-white/20">
            완료
          </button>
        </div>
      ) : (
        <div className="flex-1 p-6">
          <h3 className="text-lg font-bold mb-6">{quizData[currentQ].q}</h3>
          <div className="space-y-2">
            {quizData[currentQ].options.map((opt, idx) => {
              const isCorrect = idx === quizData[currentQ].correct;
              const isSelected = idx === selected;
              return (
                <button
                  key={idx}
                  onClick={() => !showAnswer && handleAnswer(idx)}
                  disabled={showAnswer}
                  className={`w-full text-left p-3 rounded-xl border transition-all ${
                    showAnswer
                      ? isCorrect
                        ? 'bg-green-500/20 border-green-500/50'
                        : isSelected
                          ? 'bg-red-500/20 border-red-500/50'
                          : 'bg-white/5 border-white/5'
                      : 'bg-white/5 border-white/10 hover:bg-white/10'
                  }`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {showAnswer && !isFinished && (
            <motion.button
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              onClick={nextQ}
              className="w-full mt-4 py-3 bg-indigo-600 rounded-xl font-semibold"
            >
              다음 문제
            </motion.button>
          )}
        </div>
      )}
    </motion.div>
  );
};

// 버그 수정 Diff 뷰 (Git 스타일)
const BugFixView = ({ scenario, actionResult, actionId, onClose }) => {
  const { addToast } = useToast();
  const [appliedChanges, setAppliedChanges] = useState([]);
  const isFixAll = actionId === 'fix_all';

  const applyChange = (idx) => {
    setAppliedChanges(prev => [...prev, idx]);
    addToast('변경사항이 적용되었습니다', 'success');
  };

  const applyAll = () => {
    if (actionResult.changes) {
      setAppliedChanges(actionResult.changes.map((_, i) => i));
    }
    addToast('모든 변경사항이 적용되었습니다!', 'success');
  };

  if (!isFixAll) {
    // 설명 모드
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="h-full flex flex-col bg-[#1e1e1e] rounded-xl overflow-hidden"
      >
        <div className="h-8 bg-[#323233] flex items-center px-2 gap-2">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-[#ff5f57]"></div>
            <div className="w-3 h-3 rounded-full bg-[#febc2e]"></div>
            <div className="w-3 h-3 rounded-full bg-[#28c840]"></div>
          </div>
          <span className="flex-1 text-center text-xs text-gray-400">버그 분석 결과</span>
        </div>
        <div className="flex-1 p-6 overflow-y-auto">
          <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-4">
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
              <span className="font-medium text-amber-300">발견된 문제</span>
            </div>
            <div className="text-sm text-gray-300 whitespace-pre-wrap leading-relaxed">
              {actionResult?.korean || actionResult}
            </div>
          </div>
        </div>
        <div className="h-10 bg-[#252526] border-t border-[#1e1e1e] flex items-center justify-end px-4">
          <button onClick={onClose} className="px-3 py-1 text-xs text-gray-400 hover:text-white">닫기</button>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="h-full flex flex-col bg-[#1e1e1e] rounded-xl overflow-hidden"
    >
      {/* VSCode 헤더 */}
      <div className="h-8 bg-[#323233] flex items-center px-2 gap-2">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-[#ff5f57]"></div>
          <div className="w-3 h-3 rounded-full bg-[#febc2e]"></div>
          <div className="w-3 h-3 rounded-full bg-[#28c840]"></div>
        </div>
        <div className="flex-1 flex items-center justify-center gap-2">
          <Bug className="w-3 h-3 text-red-400" />
          <span className="text-xs text-gray-400">{scenario.fileName} - 버그 수정</span>
        </div>
      </div>

      {/* Git 스타일 탭 */}
      <div className="h-9 bg-[#252526] flex items-center border-b border-[#1e1e1e] px-2">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-red-400 text-xs">
            <span className="w-2 h-2 rounded-full bg-red-500"></span>
            Before (버그 있음)
          </div>
          <ArrowRight className="w-4 h-4 text-gray-600" />
          <div className="flex items-center gap-2 text-green-400 text-xs">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            After (수정됨)
          </div>
        </div>
      </div>

      {/* 코드 비교 영역 */}
      <div className="flex-1 flex overflow-hidden">
        {/* Before */}
        <div className="flex-1 border-r border-[#1e1e1e] overflow-auto bg-red-500/5">
          <div className="p-4">
            <pre className="text-xs text-gray-400 font-mono leading-5">
              {scenario.content.split('\n').map((line, i) => {
                const bug = scenario.bugList?.find(b => b.line === i + 1);
                return (
                  <div key={i} className={`flex ${bug ? 'bg-red-500/20' : ''}`}>
                    <span className="w-8 text-gray-600 select-none">{i + 1}</span>
                    <span className={bug ? 'text-red-300' : ''}>{line}</span>
                    {bug && (
                      <span className="ml-2 text-[10px] text-red-400">← {bug.desc}</span>
                    )}
                  </div>
                );
              })}
            </pre>
          </div>
        </div>

        {/* After */}
        <div className="flex-1 overflow-auto bg-green-500/5">
          <div className="p-4">
            <pre className="text-xs text-gray-300 font-mono leading-5">
              {actionResult.fixed?.split('\n').map((line, i) => (
                <div key={i} className="flex">
                  <span className="w-8 text-gray-600 select-none">{i + 1}</span>
                  <span>{line}</span>
                </div>
              ))}
            </pre>
          </div>
        </div>
      </div>

      {/* 변경사항 목록 (Git 커밋 스타일) */}
      <div className="h-auto max-h-40 bg-[#252526] border-t border-[#1e1e1e] overflow-y-auto">
        <div className="p-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-400 flex items-center gap-2">
              <CheckCircle2 className="w-3 h-3" />
              변경사항 ({appliedChanges.length}/{actionResult.changes?.length || 0})
            </span>
            <button
              onClick={applyAll}
              disabled={appliedChanges.length === actionResult.changes?.length}
              className="text-xs text-green-400 hover:text-green-300 disabled:text-gray-600 flex items-center gap-1"
            >
              <Check className="w-3 h-3" /> 모두 적용
            </button>
          </div>
          <div className="space-y-1">
            {actionResult.changes?.map((change, idx) => (
              <div
                key={idx}
                className={`flex items-center justify-between px-2 py-1.5 rounded text-xs ${
                  appliedChanges.includes(idx) ? 'bg-green-500/20 text-green-300' : 'bg-white/5 text-gray-400'
                }`}
              >
                <div className="flex items-center gap-2">
                  <span className={`px-1.5 py-0.5 rounded text-[10px] ${
                    change.type === 'security' ? 'bg-red-500/20 text-red-400' :
                    change.type === 'logic' ? 'bg-amber-500/20 text-amber-400' :
                    'bg-blue-500/20 text-blue-400'
                  }`}>
                    {change.type}
                  </span>
                  <span>{change.desc}</span>
                </div>
                {appliedChanges.includes(idx) ? (
                  <Check className="w-4 h-4 text-green-400" />
                ) : (
                  <button
                    onClick={() => applyChange(idx)}
                    className="px-2 py-0.5 bg-green-600 hover:bg-green-500 rounded text-white"
                  >
                    적용
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 하단 액션 */}
      <div className="h-10 bg-[#1e1e1e] border-t border-[#3c3c3c] flex items-center justify-between px-4">
        <div className="text-xs text-gray-500">
          🔧 AI가 {actionResult.changes?.length || 0}개 문제를 수정했습니다
        </div>
        <div className="flex gap-2">
          <button onClick={onClose} className="px-3 py-1 text-xs text-gray-400 hover:text-white">닫기</button>
          <button
            onClick={() => {
              addToast('파일이 저장되었습니다!', 'success');
              setTimeout(onClose, 1000);
            }}
            className="px-3 py-1 bg-green-600 text-white text-xs rounded hover:bg-green-500"
          >
            저장
          </button>
        </div>
      </div>
    </motion.div>
  );
};

// 우클릭 컨텍스트 메뉴
const ContextMenu = ({ x, y, onClose, onAction, targetType }) => {
  const menuItems = targetType === 'image' ? [
    { id: 'describe', label: '이미지 설명', icon: Eye, desc: 'AI가 이미지를 분석합니다' },
    { id: 'extract_text', label: '텍스트 추출 (OCR)', icon: FileText, desc: '이미지에서 텍스트를 추출합니다' },
    { id: 'translate', label: '이미지 번역', icon: Languages, desc: '이미지 속 텍스트를 번역합니다' },
    { id: 'similar', label: '유사 이미지 검색', icon: Target, desc: '비슷한 이미지를 찾습니다' }
  ] : [
    { id: 'summarize', label: '영상 요약', icon: FileText, desc: '영상 내용을 요약합니다' },
    { id: 'timestamps', label: '타임스탬프 생성', icon: Clock, desc: '주요 구간을 표시합니다' },
    { id: 'transcript', label: '자막 추출', icon: MessageSquare, desc: '영상의 대사를 텍스트로 변환' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="fixed z-[9999] bg-[#1a1a1d]/95 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl overflow-hidden"
      style={{ top: y, left: x, minWidth: 220 }}
      onContextMenu={(e) => { e.preventDefault(); e.stopPropagation(); }}
    >
      <div className="px-3 py-2 border-b border-white/5 flex items-center gap-2">
        <div className="w-6 h-6 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
          <Sparkles className="w-3 h-3 text-white" />
        </div>
        <span className="text-xs font-medium text-gray-300">NearbyCursor AI</span>
      </div>
      <div className="p-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => onAction(item)}
              className="w-full text-left px-3 py-2 rounded-lg hover:bg-indigo-600/50 group transition-colors"
            >
              <div className="flex items-center gap-3">
                <Icon className="w-4 h-4 text-gray-400 group-hover:text-white" />
                <div>
                  <div className="text-sm text-gray-200">{item.label}</div>
                  <div className="text-[10px] text-gray-500 group-hover:text-gray-300">{item.desc}</div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
      <div className="px-3 py-2 border-t border-white/5 text-[10px] text-gray-500 text-center">
        ESC로 닫기
      </div>
    </motion.div>
  );
};

// 이미지/영상 분석 결과 뷰
const MediaAnalysisView = ({ mediaType, action, onClose }) => {
  const { addToast } = useToast();
  const [isAnalyzing, setIsAnalyzing] = useState(true);
  const [result, setResult] = useState('');

  const mockResults = {
    describe: '이 이미지는 현대적인 오피스 환경을 보여줍니다. 밝은 자연광이 들어오는 큰 창문 앞에 나무 책상이 있고, 그 위에 MacBook Pro 노트북이 놓여 있습니다. 화면에는 "Welcome to NearbyCursor" 문구가 표시되어 있습니다. 책상 옆에는 녹색 식물이 있어 자연친화적인 분위기를 연출합니다.',
    extract_text: '📝 OCR 텍스트 추출 결과:\n━━━━━━━━━━━━━━━━━━━━\nWelcome to\nNearbyCursor\nYour AI Assistant\nVersion 2.0\n━━━━━━━━━━━━━━━━━━━━\n\n✅ 인식 신뢰도: 99.2%',
    translate: '🌐 이미지 번역 결과:\n━━━━━━━━━━━━━━━━━━━━\n원문 (영어):\nWelcome to\nNearbyCursor\nYour AI Assistant\nVersion 2.0\n━━━━━━━━━━━━━━━━━━━━\n번역 (한국어):\nNearbyCursor에 오신 것을\n환영합니다\n당신의 AI 어시스턴트\n버전 2.0\n━━━━━━━━━━━━━━━━━━━━\n\n✅ 번역 완료',
    similar: '🔍 유사 이미지 3개를 찾았습니다:\n\n1. office-workspace.jpg (94% 일치)\n2. modern-desk.png (87% 일치)\n3. workspace-2024.jpg (82% 일치)',
    summarize: '📺 영상 요약:\n\n이 영상은 AI의 미래에 대해 다룹니다.\n\n주요 내용:\n• AGI 개발 로드맵\n• GPT-5의 새로운 기능\n• 인간-AI 협업의 미래',
    timestamps: '⏱️ 타임스탬프:\n\n00:00 - 인트로\n03:24 - AGI란?\n12:15 - GPT-5 미리보기\n21:08 - AI 안전성\n33:42 - 미래 전망',
    transcript: '📝 자막 추출:\n\n[00:00] 안녕하세요, 오늘은 AI의 미래에 대해\n[00:05] 이야기해보려고 합니다.\n[00:10] 먼저 AGI가 무엇인지...'
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsAnalyzing(false);
      setResult(mockResults[action.id] || '분석이 완료되었습니다.');
    }, 2000);
    return () => clearTimeout(timer);
  }, [action.id]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="fixed inset-0 z-[90] flex items-center justify-center bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9 }}
        animate={{ scale: 1 }}
        className="bg-[#1a1a1d] rounded-2xl border border-white/10 shadow-2xl w-[500px] max-h-[80vh] overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        <div className="h-12 bg-gradient-to-r from-indigo-500/10 to-transparent flex items-center justify-between px-4 border-b border-white/5">
          <div className="flex items-center gap-2">
            <action.icon className="w-4 h-4 text-indigo-400" />
            <span className="text-sm font-medium text-white">{action.label}</span>
          </div>
          <button onClick={onClose} className="p-1 hover:bg-white/10 rounded">
            <X className="w-4 h-4 text-gray-400" />
          </button>
        </div>

        <div className="p-6">
          {isAnalyzing ? (
            <div className="flex flex-col items-center py-8">
              <div className="relative w-16 h-16 mb-4">
                <div className="absolute inset-0 border-4 border-indigo-500/20 rounded-full" />
                <div className="absolute inset-0 border-4 border-t-indigo-500 rounded-full animate-spin" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Cpu className="w-6 h-6 text-indigo-400 animate-pulse" />
                </div>
              </div>
              <p className="text-gray-400 text-sm">{mediaType === 'image' ? '이미지' : '영상'} 분석 중...</p>
            </div>
          ) : (
            <div className="bg-[#121214] rounded-xl p-4 border border-white/5">
              <div className="text-sm text-gray-300 whitespace-pre-wrap leading-relaxed">
                {result}
              </div>
            </div>
          )}
        </div>

        <div className="px-6 pb-6 flex gap-2">
          <button
            onClick={() => {
              navigator.clipboard.writeText(result);
              addToast('클립보드에 복사되었습니다', 'info');
            }}
            disabled={isAnalyzing}
            className="flex-1 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400 text-sm disabled:opacity-50 flex items-center justify-center gap-2"
          >
            <Copy className="w-4 h-4" /> 복사
          </button>
          <button
            onClick={onClose}
            className="flex-1 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium"
          >
            확인
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
};

// ============================================
// NEARBY CURSOR UI
// ============================================
const NearbyCursorUI = ({
  uiStage, setUiStage, selection, setSelection, uiPos, onDragStart, isDragging,
  currentScenario, executeAction, activeAction, analysisLogs, streamedText,
  isExpanded, setIsExpanded, fontSize, setFontSize, onInsert, scrollY = 0
}) => {
  if (!selection || uiStage === 'idle') return null;

  const panelWidth = isExpanded ? 550 : 400;

  // 문서 기준 절대 위치를 화면 위치로 변환 (스크롤 반영)
  const screenY = uiPos.y - scrollY;

  return (
    <div className="nearby-ui fixed z-50" style={{ top: screenY, left: uiPos.x }}>
      <AnimatePresence mode="wait">
        {uiStage === 'trigger' && (
          <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.8 }} className="flex items-center gap-3">
            <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.95 }} onClick={() => setUiStage('menu')} className="relative group">
              <div className="absolute inset-0 bg-indigo-500 blur-xl rounded-full opacity-50 group-hover:opacity-100" />
              <div className="relative w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white shadow-2xl">
                <Zap className="w-5 h-5" />
              </div>
              <div className="absolute inset-0 rounded-full border-2 border-indigo-500 animate-ping opacity-50" />
            </motion.button>
            <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} className="bg-[#18181b]/95 backdrop-blur-xl px-4 py-2 rounded-lg border border-white/10 text-xs text-gray-400">
              <Command className="w-3 h-3 inline mr-1" />
              <span className="text-white font-semibold">Alt+Space</span> 또는 클릭
            </motion.div>
          </motion.div>
        )}

        {uiStage !== 'trigger' && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1, width: panelWidth }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="bg-[#0e0e10]/95 backdrop-blur-2xl border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
          >
            {/* Header */}
            <div className={`h-11 bg-gradient-to-r from-indigo-500/10 to-transparent flex items-center justify-between px-4 border-b border-white/5`}>
              <div
                className={`flex items-center gap-2 text-xs font-semibold text-gray-400 flex-1 h-full ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
                onMouseDown={onDragStart}
              >
                <div className="w-6 h-6 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
                  <Bot className="w-3 h-3 text-white" />
                </div>
                <span>Nearby AI</span>
              </div>
              <div className="flex gap-2 items-center" onMouseDown={(e) => e.stopPropagation()}>
                {(uiStage === 'streaming' || uiStage === 'result') && (
                  <div className="flex items-center gap-1 mr-2">
                    <button onClick={() => setFontSize(Math.max(12, fontSize - 1))} className="p-1 rounded hover:bg-white/10 text-gray-500"><Minus className="w-3 h-3" /></button>
                    <span className="text-[10px] text-gray-500 w-5 text-center">{fontSize}</span>
                    <button onClick={() => setFontSize(Math.min(18, fontSize + 1))} className="p-1 rounded hover:bg-white/10 text-gray-500"><Plus className="w-3 h-3" /></button>
                  </div>
                )}
                <button onClick={() => setIsExpanded(!isExpanded)} className="p-1.5 rounded hover:bg-white/10 text-gray-500">
                  {isExpanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
                </button>
                <button onClick={() => { setUiStage('idle'); setSelection(null); }} className="p-1 text-gray-500 hover:text-white">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Menu */}
            {uiStage === 'menu' && (
              <div className="p-3">
                <div className="mx-1 mb-3 p-3 bg-white/5 rounded-xl flex items-center justify-between text-xs text-gray-400 border border-white/5">
                  <span>{selection.length}자 선택됨</span>
                  <span className="flex items-center gap-1.5 text-green-400"><span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />Ready</span>
                </div>
                <div className="space-y-1">
                  {currentScenario.actions.map((action, idx) => {
                    const Icon = action.icon;
                    return (
                      <motion.button key={action.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.05 }} onClick={() => executeAction(action)} className="w-full text-left px-4 py-3 rounded-xl text-sm text-gray-300 hover:bg-gradient-to-r hover:from-indigo-600 hover:to-indigo-500 hover:text-white transition-all flex items-center justify-between group">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-white/5 rounded-lg text-gray-400 group-hover:text-white group-hover:bg-white/20"><Icon className="w-4 h-4" /></div>
                          <div>
                            <div className="font-medium">{action.label}</div>
                            <div className="text-[10px] text-gray-500 group-hover:text-indigo-200">{action.desc}</div>
                          </div>
                        </div>
                        <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100" />
                      </motion.button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Analyzing */}
            {uiStage === 'analyzing' && (
              <div className="p-8 flex flex-col items-center justify-center min-h-[180px]">
                <div className="relative w-14 h-14 mb-4">
                  <div className="absolute inset-0 border-4 border-indigo-500/20 rounded-full" />
                  <div className="absolute inset-0 border-4 border-t-indigo-500 rounded-full animate-spin" />
                  <div className="absolute inset-0 flex items-center justify-center"><Cpu className="w-5 h-5 text-indigo-400 animate-pulse" /></div>
                </div>
                <div className="w-full space-y-1.5 font-mono text-[11px] text-indigo-200/80">
                  {analysisLogs.map((log, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} className="border-l-2 border-indigo-500/50 pl-3">
                      <span className="text-indigo-400 mr-2">{'>'}</span>{log}
                    </motion.div>
                  ))}
                </div>
              </div>
            )}

            {/* Result */}
            {(uiStage === 'streaming' || uiStage === 'result') && activeAction && (
              <div className="flex flex-col">
                <div className="px-4 py-3 border-b border-white/5 bg-indigo-500/5 flex items-center gap-3">
                  <div className="p-1.5 rounded-lg bg-indigo-500/20 text-indigo-400">
                    {React.createElement(activeAction.icon, { className: 'w-4 h-4' })}
                  </div>
                  <span className="text-sm font-semibold text-gray-200">{activeAction.label}</span>
                </div>
                <div className="p-4 bg-[#0a0a0c] max-h-[250px] overflow-y-auto">
                  <div className="text-gray-300 whitespace-pre-wrap" style={{ fontSize: `${fontSize}px`, lineHeight: '1.6' }}>
                    {streamedText}
                    {uiStage === 'streaming' && <span className="inline-block w-2 h-4 bg-indigo-500 ml-1 animate-pulse" />}
                  </div>
                </div>
                <div className="p-3 bg-[#121214] border-t border-white/5 flex gap-2">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onInsert(activeAction)}
                    disabled={uiStage === 'streaming'}
                    className="flex-1 py-2.5 rounded-xl bg-gradient-to-r from-indigo-600 to-indigo-500 text-white text-sm font-semibold flex items-center justify-center gap-2 disabled:opacity-50"
                  >
                    <Send className="w-4 h-4" /> 적용하기
                  </motion.button>
                  <button onClick={() => setUiStage('menu')} className="p-2.5 rounded-xl bg-white/5 hover:bg-white/10 text-gray-400">
                    <RefreshCw className="w-4 h-4" />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// ============================================
// DEMO SECTION
// ============================================
const DemoSection = React.forwardRef(({
  activeScenario, setActiveScenario, selection, setSelection, uiStage, setUiStage,
  handleMouseUp, clearSelection, uiPos, onDragStart, isDragging, executeAction,
  activeAction, analysisLogs, streamedText, isExpanded, setIsExpanded, fontSize, setFontSize,
  scrollY = 0
}, ref) => {
  const { addToast } = useToast();
  const [resultView, setResultView] = useState(null); // { action, result }
  const [contextMenu, setContextMenu] = useState(null); // { x, y, type }
  const [mediaAnalysis, setMediaAnalysis] = useState(null); // { type, action }

  const currentScenario = SCENARIOS[activeScenario];

  useEffect(() => {
    setResultView(null);
    setUiStage('idle');
    setSelection(null);
    setContextMenu(null);
  }, [activeScenario]);

  // 우클릭 핸들러
  const handleContextMenu = useCallback((e, mediaType) => {
    e.preventDefault();
    e.stopPropagation();
    // 브라우저 기본 컨텍스트 메뉴 완전 차단
    e.nativeEvent.stopImmediatePropagation();
    setContextMenu({
      x: Math.min(e.clientX, window.innerWidth - 250),
      y: Math.min(e.clientY, window.innerHeight - 300),
      type: mediaType
    });
    return false;
  }, []);

  // 컨텍스트 메뉴 닫기
  useEffect(() => {
    const handleClick = () => setContextMenu(null);
    const handleEscape = (e) => {
      if (e.code === 'Escape') setContextMenu(null);
    };
    window.addEventListener('click', handleClick);
    window.addEventListener('keydown', handleEscape);
    return () => {
      window.removeEventListener('click', handleClick);
      window.removeEventListener('keydown', handleEscape);
    };
  }, []);

  // 이미지/비디오 영역에서 브라우저 기본 우클릭 메뉴 차단
  useEffect(() => {
    const preventDefaultContextMenu = (e) => {
      // 이미지 시나리오나 유튜브 시나리오일 때만 차단
      if (activeScenario === 'image' || activeScenario === 'youtube') {
        const target = e.target;
        // 데모 섹션 내부의 이미지나 비디오 영역인지 확인
        if (target.closest('[data-context-area]')) {
          e.preventDefault();
          e.stopPropagation();
          return false;
        }
      }
    };

    // capture: true로 이벤트를 캡처 단계에서 잡음
    document.addEventListener('contextmenu', preventDefaultContextMenu, true);
    return () => {
      document.removeEventListener('contextmenu', preventDefaultContextMenu, true);
    };
  }, [activeScenario]);

  const handleMediaAction = (action) => {
    setContextMenu(null);
    setMediaAnalysis({ type: contextMenu.type, action });
  };

  const handleInsert = (action) => {
    setUiStage('idle');
    setSelection(null);
    setResultView({ action, result: action.result });
    addToast('적용 완료! 결과를 확인하세요', 'success');
  };

  const closeResultView = () => setResultView(null);

  // 결과 뷰 렌더링
  const renderResultView = () => {
    if (!resultView) return null;

    switch (activeScenario) {
      case 'business':
        return <EmailComposeView scenario={currentScenario} actionResult={resultView.result} onClose={closeResultView} />;
      case 'pdf':
        // 퀴즈 생성인 경우 퀴즈 풀기 뷰 사용
        if (resultView.action.id === 'quiz') {
          return <QuizResultView scenario={currentScenario} actionResult={resultView.result} onClose={closeResultView} />;
        }
        return <DocumentEditorView scenario={currentScenario} actionResult={resultView.result} onClose={closeResultView} />;
      case 'youtube':
        return <YoutubeSummaryView scenario={currentScenario} actionResult={resultView.result} onClose={closeResultView} />;
      case 'article':
        return <ArticleTranslateView scenario={currentScenario} actionResult={resultView.result} onClose={closeResultView} />;
      case 'coding':
        return <CodeDiffView scenario={currentScenario} actionResult={resultView.result} actionId={resultView.action.id} onClose={closeResultView} />;
      case 'image':
        return <ImageResultView scenario={currentScenario} actionResult={resultView.result} action={resultView.action} onClose={closeResultView} />;
      case 'bugfix':
        return <BugFixView scenario={currentScenario} actionResult={resultView.result} actionId={resultView.action.id} onClose={closeResultView} />;
      default:
        return null;
    }
  };

  // 원본 콘텐츠 렌더링
  const renderOriginalContent = () => {
    switch (activeScenario) {
      case 'business':
        return (
          <div className="p-6 space-y-4">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
                {currentScenario.from.name.charAt(0)}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-white">{currentScenario.from.name}</span>
                  <span className="text-xs text-gray-500">&lt;{currentScenario.from.email}&gt;</span>
                </div>
                <div className="text-xs text-gray-500">{currentScenario.from.role}</div>
                <div className="text-xs text-gray-500 mt-1">{currentScenario.date}</div>
              </div>
            </div>
            <div className="text-lg font-medium text-white">{currentScenario.subject}</div>
            <div className="text-gray-300 whitespace-pre-wrap leading-relaxed">{currentScenario.content}</div>
          </div>
        );
      case 'pdf':
        return (
          <div className="p-6">
            <div className="text-xs text-gray-500 mb-2">{currentScenario.chapter}</div>
            <h2 className="text-xl font-bold text-white mb-4">{currentScenario.documentTitle}</h2>
            <div className="text-gray-300 whitespace-pre-wrap leading-relaxed">{currentScenario.content}</div>
          </div>
        );
      case 'youtube':
        return (
          <div className="p-6">
            <div className="aspect-video bg-gradient-to-br from-red-900/50 to-orange-900/50 rounded-xl flex items-center justify-center mb-4 cursor-pointer relative group">
              {/* 우클릭 캡처 오버레이 */}
              <div
                className="absolute inset-0 z-10 rounded-xl"
                onContextMenu={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  handleContextMenu(e, 'video');
                }}
              />
              <div className="w-16 h-16 bg-red-600 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform pointer-events-none">
                <Play className="w-8 h-8 text-white ml-1" />
              </div>
              <div className="absolute bottom-2 right-2 bg-black/80 px-2 py-0.5 rounded text-xs text-white pointer-events-none">
                {currentScenario.duration}
              </div>
              {/* 우클릭 힌트 */}
              <div className="absolute top-2 left-2 bg-indigo-500/80 px-2 py-1 rounded text-[10px] text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                우클릭으로 AI 분석
              </div>
            </div>
            <h2 className="text-lg font-bold text-white">{currentScenario.videoTitle}</h2>
            <div className="flex items-center gap-2 mt-2 text-sm text-gray-400">
              <span>{currentScenario.channel}</span>•<span>{currentScenario.views} views</span>•<span>{currentScenario.duration}</span>
            </div>
            <div className="mt-4 text-gray-400 whitespace-pre-wrap">{currentScenario.content}</div>
          </div>
        );
      case 'article':
        return (
          <div className="p-6 bg-white text-gray-900 min-h-full">
            <div className="text-sm text-green-600 font-medium mb-2">{currentScenario.source}</div>
            <h1 className="text-2xl font-bold mb-2">{currentScenario.headline}</h1>
            <div className="text-sm text-gray-500 mb-4">{currentScenario.date}</div>
            <div className="text-gray-700 whitespace-pre-wrap leading-relaxed">{currentScenario.content}</div>
          </div>
        );
      case 'coding':
        return (
          <div className="p-4 font-mono text-sm">
            <div className="text-xs text-gray-500 mb-2">// {currentScenario.fileName}</div>
            <pre className="text-gray-300 leading-6"><code>{currentScenario.content}</code></pre>
          </div>
        );
      case 'image':
        return (
          <div className="p-4 bg-[#0a0a0a]">
            {/* macOS 스타일 사진 앱 */}
            <div className="bg-[#1c1c1e] rounded-xl overflow-hidden shadow-2xl">
              {/* 앱 툴바 */}
              <div className="h-12 bg-[#2c2c2e] flex items-center justify-between px-4 border-b border-white/5">
                <div className="flex items-center gap-3">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                    <div className="w-3 h-3 rounded-full bg-[#febc2e]" />
                    <div className="w-3 h-3 rounded-full bg-[#28c840]" />
                  </div>
                  <div className="flex items-center gap-2 ml-4">
                    <ChevronLeft className="w-4 h-4 text-gray-500" />
                    <ChevronRight className="w-4 h-4 text-gray-500" />
                  </div>
                </div>
                <span className="text-sm text-gray-400">사진</span>
                <div className="flex items-center gap-2">
                  <button className="p-1.5 hover:bg-white/10 rounded"><Maximize2 className="w-4 h-4 text-gray-500" /></button>
                </div>
              </div>

              {/* 이미지 뷰어 */}
              <div className="relative aspect-[4/3] cursor-pointer group">
                {/* 실제 이미지 */}
                <img
                  src="/test-image.png"
                  alt="NearbyCursor AI 어시스턴트"
                  className="absolute inset-0 w-full h-full object-cover"
                  draggable={false}
                  onContextMenu={(e) => e.preventDefault()}
                />

                {/* 우클릭 캡처 오버레이 - 이미지 위에서 모든 우클릭을 잡음 */}
                <div
                  className="absolute inset-0 z-10"
                  onContextMenu={(e) => {
                    e.preventDefault();
                    e.stopPropagation();
                    handleContextMenu(e, 'image');
                  }}
                />

                {/* 우클릭 가이드 오버레이 */}
                <div className="absolute inset-0 z-20 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center pointer-events-none">
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-black/70 backdrop-blur-sm px-6 py-4 rounded-2xl text-center">
                    <div className="flex items-center justify-center gap-2 mb-2">
                      <div className="w-8 h-8 border-2 border-white/50 rounded-lg flex items-center justify-center">
                        <MousePointer2 className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-white font-medium">우클릭</span>
                    </div>
                    <p className="text-sm text-gray-300">AI 분석 메뉴 열기</p>
                  </div>
                </div>

                {/* 이미지 정보 오버레이 */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/60 to-transparent pointer-events-none">
                  <div className="flex items-end justify-between">
                    <div>
                      <p className="text-white font-medium">NearbyCursor_Promo.png</p>
                      <p className="text-xs text-gray-300">1920 × 1280 • 856 KB</p>
                    </div>
                    <div className="flex gap-2">
                      <span className="px-2 py-1 bg-white/20 backdrop-blur rounded text-xs text-white">PNG</span>
                      <span className="px-2 py-1 bg-white/20 backdrop-blur rounded text-xs text-white">sRGB</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 하단 썸네일 바 */}
              <div className="h-20 bg-[#1c1c1e] border-t border-white/5 flex items-center px-4 gap-2 overflow-x-auto">
                {/* 실제 이미지 썸네일 */}
                <div className="w-14 h-14 rounded-lg flex-shrink-0 ring-2 ring-blue-500 overflow-hidden">
                  <img src="/test-image.png" alt="" className="w-full h-full object-cover" />
                </div>
                {/* 플레이스홀더 썸네일들 */}
                {[2,3,4,5,6].map(i => (
                  <div
                    key={i}
                    className="w-14 h-14 rounded-lg flex-shrink-0"
                    style={{
                      background: `linear-gradient(${45 + i * 30}deg, rgba(${50+i*20},${60+i*15},${80+i*10},0.5), rgba(${30+i*10},${40+i*10},${60+i*10},0.8))`
                    }}
                  />
                ))}
              </div>
            </div>

            {/* 안내 텍스트 */}
            <div className="mt-4 text-center">
              <p className="text-gray-300 text-sm font-medium">이미지 위에서 우클릭하여 AI 기능을 체험하세요</p>
              <p className="text-gray-500 text-xs mt-1">이미지 설명, OCR 텍스트 추출, 유사 이미지 검색 등</p>
            </div>
          </div>
        );
      case 'bugfix':
        return (
          <div className="p-4 font-mono text-sm">
            <div className="flex items-center gap-2 mb-3">
              <Bug className="w-4 h-4 text-red-400" />
              <span className="text-xs text-gray-400">{currentScenario.fileName}</span>
              <span className="px-2 py-0.5 bg-red-500/20 text-red-400 text-[10px] rounded-full">
                {currentScenario.bugList?.length || 0}개 버그 발견
              </span>
            </div>
            <pre className="text-gray-300 leading-6">
              {currentScenario.content.split('\n').map((line, i) => {
                const bug = currentScenario.bugList?.find(b => b.line === i + 1);
                return (
                  <div key={i} className={`flex ${bug ? 'bg-red-500/10 border-l-2 border-red-500' : ''}`}>
                    <span className="w-8 text-gray-600 select-none text-xs">{i + 1}</span>
                    <code className={bug ? 'text-red-300' : ''}>{line}</code>
                  </div>
                );
              })}
            </pre>
            <div className="mt-4 text-xs text-gray-500">
              💡 버그가 있는 라인을 드래그해서 AI에게 수정을 요청하세요
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section ref={ref} className="relative z-10 py-20 px-6" onClick={clearSelection}>
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12 select-none">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">직접 체험해보세요</h2>
          <p className="text-gray-400 max-w-2xl mx-auto">
            <span className="text-white">텍스트 드래그</span> 또는 <span className="text-white">이미지 우클릭</span>으로 AI 기능을 체험하세요.
            <br className="hidden sm:block" />
            <span className="text-indigo-400">Alt+Space</span> 또는 버튼 클릭 → 원하는 기능 선택 → 결과 확인!
          </p>
        </motion.div>

        {/* Scenario Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {['business', 'pdf', 'youtube', 'image', 'article', 'coding', 'bugfix'].map(key => {
            const s = SCENARIOS[key];
            const Icon = s.icon;
            return (
              <motion.button
                key={s.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setActiveScenario(s.id)}
                className={`px-4 py-2.5 rounded-xl text-sm font-semibold flex items-center gap-2 ${
                  activeScenario === s.id
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/25'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{s.title}</span>
              </motion.button>
            );
          })}
        </div>

        {/* Demo Window */}
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-[#121214] rounded-2xl border border-white/10 shadow-2xl overflow-hidden"
            style={{ minHeight: '500px' }}
          >
            {/* Window Header */}
            <div className="h-12 bg-gradient-to-r from-[#1a1a1d] to-[#18181b] border-b border-white/5 flex items-center px-4 justify-between">
              <div className="flex gap-2">
                <div className="w-3 h-3 rounded-full bg-[#ff5f57]"></div>
                <div className="w-3 h-3 rounded-full bg-[#febc2e]"></div>
                <div className="w-3 h-3 rounded-full bg-[#28c840]"></div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-gray-500">{currentScenario.mockApp}</span>
                <div className="flex items-center gap-1.5">
                  <span className={`w-2 h-2 rounded-full ${resultView ? 'bg-green-500' : 'bg-blue-500'} animate-pulse`}></span>
                  <span className="text-[10px] text-gray-400">{resultView ? '결과 보기' : '원본'}</span>
                </div>
              </div>
              <div className="w-16" />
            </div>

            {/* Content */}
            <div className="relative" style={{ minHeight: '450px' }}>
              <AnimatePresence mode="wait">
                {resultView ? (
                  <motion.div
                    key="result"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    className="absolute inset-0"
                  >
                    {renderResultView()}
                  </motion.div>
                ) : (
                  <motion.div
                    key="original"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="overflow-y-auto"
                    style={{ maxHeight: '450px' }}
                    onMouseUp={handleMouseUp}
                  >
                    {renderOriginalContent()}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Hint */}
              {!selection && !resultView && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-indigo-500/10 border border-indigo-500/20 text-indigo-200 px-5 py-3 rounded-full text-sm flex items-center gap-3"
                >
                  <MousePointer2 className="w-4 h-4" />
                  <span>텍스트를 드래그해서 AI 기능을 체험하세요</span>
                </motion.div>
              )}
            </div>
          </motion.div>

          <div className="mt-4 text-center text-sm text-gray-500">
            {currentScenario.description}
          </div>
        </div>

        {/* Nearby UI */}
        <NearbyCursorUI
          uiStage={uiStage}
          setUiStage={setUiStage}
          selection={selection}
          setSelection={setSelection}
          uiPos={uiPos}
          onDragStart={onDragStart}
          isDragging={isDragging}
          currentScenario={currentScenario}
          executeAction={executeAction}
          activeAction={activeAction}
          analysisLogs={analysisLogs}
          streamedText={streamedText}
          isExpanded={isExpanded}
          setIsExpanded={setIsExpanded}
          fontSize={fontSize}
          setFontSize={setFontSize}
          onInsert={handleInsert}
          scrollY={scrollY}
        />

        {/* 우클릭 컨텍스트 메뉴 */}
        <AnimatePresence>
          {contextMenu && (
            <ContextMenu
              x={contextMenu.x}
              y={contextMenu.y}
              targetType={contextMenu.type}
              onClose={() => setContextMenu(null)}
              onAction={handleMediaAction}
            />
          )}
        </AnimatePresence>

        {/* 미디어 분석 결과 */}
        <AnimatePresence>
          {mediaAnalysis && (
            <MediaAnalysisView
              mediaType={mediaAnalysis.type}
              action={mediaAnalysis.action}
              onClose={() => setMediaAnalysis(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </section>
  );
});

// ============================================
// OTHER SECTIONS (simplified)
// ============================================
const AnimatedBackground = () => (
  <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
    <div className="absolute top-[-30%] left-[-20%] w-[1000px] h-[1000px] bg-indigo-600/[0.07] rounded-full blur-[150px] animate-pulse" />
    <div className="absolute bottom-[-30%] right-[-20%] w-[1000px] h-[1000px] bg-cyan-600/[0.07] rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '2s' }} />
  </div>
);

const Navigation = ({ scrollToSection, refs }) => (
  <motion.nav initial={{ y: -100 }} animate={{ y: 0 }} className="fixed top-0 left-0 right-0 z-50 backdrop-blur-xl bg-[#09090b]/90">
    <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center shadow-lg">
          <MousePointer2 className="text-white w-5 h-5" />
        </div>
        <span className="font-bold text-lg">NearbyCursor</span>
        <span className="text-indigo-400 text-[10px] ml-1 bg-indigo-500/10 px-2 py-0.5 rounded-full">v2.0</span>
      </div>
      <div className="hidden md:flex items-center gap-8 text-sm">
        <button onClick={() => scrollToSection(refs.demo)} className="text-gray-400 hover:text-white transition-colors">데모</button>
        <button onClick={() => scrollToSection(refs.features)} className="text-gray-400 hover:text-white transition-colors">기능</button>
        <button onClick={() => scrollToSection(refs.quiz)} className="text-gray-400 hover:text-white transition-colors">퀴즈</button>
        <button onClick={() => scrollToSection(refs.pricing)} className="text-gray-400 hover:text-white transition-colors">요금제</button>
      </div>
      <button
        onClick={() => scrollToSection(refs.pricing)}
        className="bg-indigo-600 hover:bg-indigo-500 px-5 py-2.5 rounded-full text-sm font-semibold shadow-lg transition-colors"
      >
        무료로 시작하기
      </button>
    </div>
  </motion.nav>
);

const HeroSection = ({ scrollToSection, demoRef }) => (
  <section className="relative z-10 min-h-screen flex flex-col items-center justify-center px-6">
    <div className="max-w-4xl mx-auto text-center">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2 mb-8">
        <Sparkles className="w-4 h-4 text-indigo-400" />
        <span className="text-sm text-gray-300">텍스트, 이미지, 영상 — 어디서든 AI와 함께</span>
      </motion.div>
      <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="text-5xl md:text-6xl font-bold mb-6 select-none">
        <span className="text-white">선택하고, </span>
        <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Alt+Space</span><br />
        <span className="text-white">그게 전부입니다.</span>
      </motion.h1>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="text-xl text-gray-400 mb-6 select-none">
        텍스트 드래그, 이미지 우클릭 — 어디서든 <span className="text-white">AI가 도와줍니다</span>
      </motion.p>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.25 }}
        className="flex flex-wrap justify-center gap-3 mb-10"
      >
        {[
          { icon: FileText, label: '문서 요약' },
          { icon: Languages, label: '실시간 번역' },
          { icon: Code2, label: '코드 분석' },
          { icon: Image, label: '이미지 AI' },
          { icon: Youtube, label: '영상 요약' }
        ].map((item, i) => (
          <div key={i} className="flex items-center gap-2 px-3 py-1.5 bg-white/5 rounded-full text-sm text-gray-400">
            <item.icon className="w-3.5 h-3.5" />
            {item.label}
          </div>
        ))}
      </motion.div>
      <motion.button
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        whileHover={{ scale: 1.05 }}
        onClick={() => scrollToSection(demoRef)}
        className="bg-indigo-600 hover:bg-indigo-500 px-8 py-4 rounded-full text-lg font-semibold shadow-xl flex items-center gap-3 mx-auto"
      >
        <Play className="w-5 h-5" /> 데모 체험하기
      </motion.button>
    </div>
  </section>
);

const FeaturesSection = React.forwardRef((props, ref) => (
  <section ref={ref} className="relative z-10 py-20 px-6">
    <div className="max-w-5xl mx-auto text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="mb-12"
      >
        <h2 className="text-3xl font-bold mb-4">텍스트를 넘어, 모든 미디어에서</h2>
        <p className="text-gray-400">텍스트, 이미지, 영상 — 어떤 콘텐츠든 AI가 도와줍니다</p>
      </motion.div>

      {/* 주요 기능 - 2열 강조 */}
      <div className="grid md:grid-cols-2 gap-6 mb-8">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="p-8 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/20 text-left"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-xl flex items-center justify-center flex-shrink-0">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">텍스트 드래그</h3>
              <p className="text-gray-400 mb-3">문서, 메일, 코드 어디서든 텍스트를 선택하고 Alt+Space</p>
              <div className="flex flex-wrap gap-2">
                {['요약', '번역', '답장 작성', '코드 분석'].map(tag => (
                  <span key={tag} className="px-2 py-1 bg-white/5 rounded text-xs text-gray-500">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="p-8 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 text-left"
        >
          <div className="flex items-start gap-4">
            <div className="w-12 h-12 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
              <Image className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold mb-2">이미지 우클릭</h3>
              <p className="text-gray-400 mb-3">사진 위에서 우클릭만 하면 AI 분석 메뉴가 나타납니다</p>
              <div className="flex flex-wrap gap-2">
                {['이미지 설명', 'OCR 추출', '유사 검색', 'AI 보정'].map(tag => (
                  <span key={tag} className="px-2 py-1 bg-white/5 rounded text-xs text-gray-500">{tag}</span>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 기타 기능들 */}
      <div className="grid md:grid-cols-3 gap-4">
        {[
          { icon: Mail, title: '메일 답장', desc: '영어 메일도 영어로 답장' },
          { icon: Bug, title: '버그 수정', desc: 'Before/After 비교' },
          { icon: Youtube, title: '영상 요약', desc: '긴 영상도 3줄 요약' },
          { icon: GraduationCap, title: '퀴즈 생성', desc: 'PDF로 복습 퀴즈 풀기' },
          { icon: Languages, title: '실시간 번역', desc: '외국 기사 즉시 이해' },
          { icon: Code2, title: '코드 리팩토링', desc: '모던 JS로 자동 변환' }
        ].map((item, i) => (
          <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }} className="p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 transition-colors flex items-center gap-3">
            <item.icon className="w-8 h-8 text-indigo-400 flex-shrink-0" />
            <div className="text-left">
              <h3 className="font-semibold text-sm">{item.title}</h3>
              <p className="text-xs text-gray-500">{item.desc}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
));

// 금액 섹션
const PricingSection = React.forwardRef((props, ref) => {
  const plans = [
    {
      name: 'Free',
      price: '₩0',
      period: '영원히 무료',
      desc: '개인 사용자를 위한 기본 플랜',
      features: ['하루 50회 AI 호출', '기본 텍스트 분석', '3개 시나리오 지원', '커뮤니티 지원'],
      cta: '무료로 시작',
      popular: false
    },
    {
      name: 'Pro',
      price: '₩9,900',
      period: '/월',
      desc: '전문가와 파워 유저를 위한 플랜',
      features: ['무제한 AI 호출', '모든 시나리오 지원', '이미지/영상 분석', '우선 고객 지원', 'API 액세스', '커스텀 단축키'],
      cta: 'Pro 시작하기',
      popular: true
    },
    {
      name: 'Team',
      price: '₩29,900',
      period: '/월/인당',
      desc: '팀과 기업을 위한 협업 플랜',
      features: ['Pro의 모든 기능', '팀 관리 대시보드', '사용량 분석', 'SSO 지원', '전담 매니저', 'SLA 보장'],
      cta: '영업팀 문의',
      popular: false
    }
  ];

  return (
    <section ref={ref} className="relative z-10 py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">심플한 가격 정책</h2>
          <p className="text-gray-400">필요한 만큼만 사용하세요. 언제든 업그레이드 가능합니다.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan, i) => (
            <motion.div
              key={plan.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className={`relative p-6 rounded-2xl border ${
                plan.popular
                  ? 'bg-gradient-to-b from-indigo-500/10 to-transparent border-indigo-500/30'
                  : 'bg-white/5 border-white/5'
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-1 bg-indigo-600 rounded-full text-xs font-semibold">
                  가장 인기
                </div>
              )}
              <div className="text-center mb-6">
                <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold">{plan.price}</span>
                  <span className="text-gray-400 text-sm">{plan.period}</span>
                </div>
                <p className="text-sm text-gray-500 mt-2">{plan.desc}</p>
              </div>
              <ul className="space-y-3 mb-6">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-gray-300">
                    <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`w-full py-3 rounded-xl font-semibold transition-colors ${
                  plan.popular
                    ? 'bg-indigo-600 hover:bg-indigo-500 text-white'
                    : 'bg-white/10 hover:bg-white/20 text-white'
                }`}
              >
                {plan.cta}
              </motion.button>
            </motion.div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-sm text-gray-500">
            모든 플랜에 7일 무료 체험이 포함됩니다. 신용카드 정보 없이 시작하세요.
          </p>
        </div>
      </div>
    </section>
  );
});

// 퀴즈 섹션
const ALL_QUIZ_QUESTIONS = [
  {
    question: 'NearbyCursor의 주요 기능은 무엇인가요?',
    options: ['텍스트 선택 후 AI 기능 즉시 활용', '파일 다운로드 가속', '바이러스 검사', '화면 녹화'],
    correct: 0,
    explanation: 'NearbyCursor는 텍스트를 선택하고 단축키만 누르면 AI가 번역, 요약, 코드 분석 등을 바로 도와줍니다.'
  },
  {
    question: 'AI 창을 열기 위한 단축키는 무엇인가요?',
    options: ['Ctrl + C', 'Alt + Space', 'Alt + Tab', 'F12'],
    correct: 1,
    explanation: '텍스트를 선택한 후 Alt + Space를 누르면 AI 메뉴가 열립니다.'
  },
  {
    question: '영어 메일에 답장할 때 NearbyCursor가 제공하는 기능은?',
    options: ['자동으로 삭제', '영어로 답장 작성 + 한글 번역 제공', '프린트만 가능', '첨부파일만 저장'],
    correct: 1,
    explanation: '영어 메일에 영어로 답장을 작성하고, 사용자가 이해할 수 있도록 한글 번역도 함께 제공합니다.'
  },
  {
    question: '이미지나 영상에서 AI 기능을 사용하려면?',
    options: ['더블클릭', '우클릭 컨텍스트 메뉴 사용', 'Ctrl + V', '불가능'],
    correct: 1,
    explanation: '이미지나 영상에서 우클릭하면 AI 분석, OCR, 요약 등의 기능을 사용할 수 있습니다.'
  },
  {
    question: '버그 수정 기능에서 AI가 제공하는 것은?',
    options: ['코드 삭제만', 'Before/After 비교 + 변경사항별 적용', '오류 무시', '파일 백업만'],
    correct: 1,
    explanation: 'AI가 버그를 발견하고 수정된 코드를 Before/After로 비교하여 보여주며, 각 변경사항을 개별적으로 적용할 수 있습니다.'
  },
  {
    question: 'PDF 문서에서 NearbyCursor로 할 수 있는 것은?',
    options: ['PDF 삭제', '핵심 내용 요약 및 퀴즈 생성', 'PDF 용량 줄이기', '암호 해제'],
    correct: 1,
    explanation: 'PDF 문서의 텍스트를 선택하면 AI가 내용을 요약하고, 학습용 퀴즈를 자동으로 생성해줍니다.'
  },
  {
    question: 'NearbyCursor가 지원하는 언어 기능은?',
    options: ['한국어만', '영어만', '다국어 번역 지원', '일본어만'],
    correct: 2,
    explanation: 'NearbyCursor는 영어, 일본어, 중국어 등 다양한 언어 간 번역을 지원합니다.'
  },
  {
    question: '코드 분석 시 NearbyCursor가 감지할 수 있는 것은?',
    options: ['파일 크기만', '버그, 보안 취약점, 코드 스멜', '실행 속도만', '작성자 정보'],
    correct: 1,
    explanation: 'AI가 코드를 분석하여 버그, 보안 취약점, 코드 스멜 등 다양한 문제를 감지합니다.'
  },
  {
    question: '유튜브 영상에서 NearbyCursor가 제공하는 기능은?',
    options: ['영상 다운로드', '영상 요약 및 타임스탬프 생성', '해상도 변경', '광고 제거'],
    correct: 1,
    explanation: '유튜브 영상을 우클릭하면 AI가 영상 내용을 요약하고 주요 구간의 타임스탬프를 생성해줍니다.'
  },
  {
    question: 'NearbyCursor의 결과창에서 할 수 있는 것은?',
    options: ['결과 복사 및 삽입', '게임 실행', '파일 압축', '이메일 전송만'],
    correct: 0,
    explanation: 'AI가 생성한 결과를 클립보드에 복사하거나, 현재 위치에 바로 삽입할 수 있습니다.'
  },
  {
    question: 'NearbyCursor UI가 화면에서 방해될 때는?',
    options: ['프로그램 종료', '드래그하여 위치 이동', '컴퓨터 재시작', '아무것도 못함'],
    correct: 1,
    explanation: 'NearbyCursor 창은 드래그하여 원하는 위치로 자유롭게 이동할 수 있습니다.'
  },
  {
    question: 'OCR 기능이란 무엇인가요?',
    options: ['이미지 필터 적용', '이미지에서 텍스트 추출', '이미지 크기 조절', '이미지 회전'],
    correct: 1,
    explanation: 'OCR(광학 문자 인식)은 이미지나 스크린샷에서 텍스트를 자동으로 추출하는 기능입니다.'
  }
];

const QUIZ_COUNT = 5; // 한 번에 출제되는 문제 수

const QuizSection = React.forwardRef((props, ref) => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [quizStarted, setQuizStarted] = useState(false);
  const [questions, setQuestions] = useState([]);

  // 퀴즈 시작 시 랜덤하게 문제 선택
  const startQuiz = () => {
    const shuffled = [...ALL_QUIZ_QUESTIONS].sort(() => Math.random() - 0.5);
    setQuestions(shuffled.slice(0, QUIZ_COUNT));
    setQuizStarted(true);
  };

  const handleAnswer = (index) => {
    setSelectedAnswer(index);
    if (index === questions[currentQuestion].correct) {
      setScore(score + 1);
    }
    setShowResult(true);
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    }
  };

  const resetQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setQuizStarted(false);
    setQuestions([]);
  };

  const isFinished = questions.length > 0 && currentQuestion === questions.length - 1 && showResult;

  return (
    <section ref={ref} className="relative z-10 py-20 px-6 bg-gradient-to-b from-transparent via-indigo-500/5 to-transparent">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/20 rounded-full px-4 py-2 mb-4">
            <HelpCircle className="w-4 h-4 text-amber-400" />
            <span className="text-sm text-amber-300">퀴즈로 확인하기</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">NearbyCursor를 얼마나 알고 있나요?</h2>
          <p className="text-gray-400">{QUIZ_COUNT}개의 랜덤 퀴즈로 기능을 더 잘 이해해보세요</p>
        </motion.div>

        {!quizStarted ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#121214] rounded-2xl border border-white/10 p-8 text-center"
          >
            <div className="w-20 h-20 bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Award className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-2">준비되셨나요?</h3>
            <p className="text-gray-400 mb-6">총 {QUIZ_COUNT}문제 (매번 랜덤 출제), 예상 소요 시간 2분</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={startQuiz}
              className="px-8 py-3 bg-gradient-to-r from-amber-500 to-orange-500 rounded-xl text-white font-semibold"
            >
              퀴즈 시작하기
            </motion.button>
          </motion.div>
        ) : isFinished ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-[#121214] rounded-2xl border border-white/10 p-8 text-center"
          >
            <div className={`w-20 h-20 rounded-2xl flex items-center justify-center mx-auto mb-6 ${
              score >= 4 ? 'bg-green-500' : score >= 3 ? 'bg-amber-500' : 'bg-red-500'
            }`}>
              <Award className="w-10 h-10 text-white" />
            </div>
            <h3 className="text-2xl font-bold mb-2">
              {score >= 4 ? '훌륭해요!' : score >= 3 ? '잘했어요!' : '다시 도전해보세요!'}
            </h3>
            <p className="text-4xl font-bold text-white mb-2">{score} / {questions.length}</p>
            <p className="text-gray-400 mb-6">
              {score >= 4 ? 'NearbyCursor 전문가시네요!' :
               score >= 3 ? '거의 다 알고 계시네요!' :
               '데모를 다시 체험해보세요!'}
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={resetQuiz}
              className="px-8 py-3 bg-white/10 hover:bg-white/20 rounded-xl text-white font-semibold flex items-center gap-2 mx-auto"
            >
              <RotateCcw className="w-4 h-4" /> 다시 풀기
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key={currentQuestion}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-[#121214] rounded-2xl border border-white/10 overflow-hidden"
          >
            {/* 진행률 */}
            <div className="h-1 bg-white/5">
              <div
                className="h-full bg-gradient-to-r from-amber-500 to-orange-500 transition-all"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              />
            </div>

            <div className="p-8">
              {/* 문제 번호 */}
              <div className="flex items-center justify-between mb-6">
                <span className="text-sm text-gray-500">
                  Question {currentQuestion + 1} of {questions.length}
                </span>
                <span className="text-sm text-amber-400">{score}점</span>
              </div>

              {/* 문제 */}
              <h3 className="text-xl font-bold mb-6">{questions[currentQuestion].question}</h3>

              {/* 선택지 */}
              <div className="space-y-3">
                {questions[currentQuestion].options.map((option, index) => {
                  const isCorrect = index === questions[currentQuestion].correct;
                  const isSelected = index === selectedAnswer;

                  return (
                    <motion.button
                      key={index}
                      whileHover={!showResult ? { scale: 1.01 } : {}}
                      onClick={() => !showResult && handleAnswer(index)}
                      disabled={showResult}
                      className={`w-full text-left p-4 rounded-xl border transition-all ${
                        showResult
                          ? isCorrect
                            ? 'bg-green-500/20 border-green-500/50 text-green-300'
                            : isSelected
                              ? 'bg-red-500/20 border-red-500/50 text-red-300'
                              : 'bg-white/5 border-white/5 text-gray-500'
                          : 'bg-white/5 border-white/10 hover:bg-white/10 hover:border-white/20'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${
                          showResult && isCorrect ? 'bg-green-500 text-white' :
                          showResult && isSelected ? 'bg-red-500 text-white' :
                          'bg-white/10'
                        }`}>
                          {String.fromCharCode(65 + index)}
                        </div>
                        <span>{option}</span>
                        {showResult && isCorrect && <CheckCircle2 className="w-5 h-5 ml-auto text-green-400" />}
                        {showResult && isSelected && !isCorrect && <X className="w-5 h-5 ml-auto text-red-400" />}
                      </div>
                    </motion.button>
                  );
                })}
              </div>

              {/* 설명 */}
              {showResult && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-xl"
                >
                  <div className="flex items-start gap-2">
                    <Sparkles className="w-4 h-4 text-indigo-400 mt-0.5" />
                    <p className="text-sm text-gray-300">{questions[currentQuestion].explanation}</p>
                  </div>
                </motion.div>
              )}

              {/* 다음 버튼 */}
              {showResult && !isFinished && (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  whileHover={{ scale: 1.02 }}
                  onClick={nextQuestion}
                  className="w-full mt-6 py-3 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl font-semibold flex items-center justify-center gap-2"
                >
                  다음 문제 <ArrowRight className="w-4 h-4" />
                </motion.button>
              )}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
});

const Footer = () => (
  <footer className="relative z-10 border-t border-white/5 py-8 px-6">
    <div className="max-w-5xl mx-auto flex items-center justify-between">
      <div className="flex items-center gap-2">
        <MousePointer2 className="w-5 h-5 text-indigo-400" />
        <span className="font-bold">NearbyCursor</span>
      </div>
      <span className="text-sm text-gray-500">© 2025 Cative</span>
    </div>
  </footer>
);

// ============================================
// 프로모션 팝업 (데모 구역 밖에서 사용 시)
// ============================================
const PromoPopup = ({ position, onClose }) => {
  const { addToast } = useToast();
  // 문서 기준 절대 위치로 저장 (초기 위치는 화면 기준이므로 scrollY 더함)
  const [pos, setPos] = useState({ x: position.x, y: position.y + window.scrollY });
  const [isDragging, setIsDragging] = useState(false);
  const [currentScrollY, setCurrentScrollY] = useState(window.scrollY);
  const dragOffset = useRef({ x: 0, y: 0 });

  // 스크롤 추적
  useEffect(() => {
    const handleScroll = () => setCurrentScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleDragStart = useCallback((e) => {
    e.preventDefault();
    setIsDragging(true);
    const screenY = pos.y - window.scrollY;
    dragOffset.current = { x: e.clientX - pos.x, y: e.clientY - screenY };
  }, [pos]);

  useEffect(() => {
    if (!isDragging) return;
    const handleMove = (e) => {
      setPos({
        x: e.clientX - dragOffset.current.x,
        y: (e.clientY - dragOffset.current.y) + window.scrollY
      });
    };
    const handleUp = () => setIsDragging(false);
    window.addEventListener('mousemove', handleMove);
    window.addEventListener('mouseup', handleUp);
    return () => {
      window.removeEventListener('mousemove', handleMove);
      window.removeEventListener('mouseup', handleUp);
    };
  }, [isDragging]);

  // 화면 기준 Y 계산
  const screenY = pos.y - currentScrollY;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="promo-popup fixed z-50"
      style={{
        top: screenY,
        left: pos.x
      }}
    >
      <div className="w-80 bg-gradient-to-br from-[#1a1a2e] to-[#16162a] rounded-2xl border border-indigo-500/30 shadow-2xl shadow-indigo-500/20 overflow-hidden">
        {/* 헤더 - 드래그 가능 */}
        <div className="px-4 py-3 bg-gradient-to-r from-indigo-600/20 to-purple-600/20 border-b border-white/5 flex items-center justify-between">
          <div
            className={`flex items-center gap-2 flex-1 ${isDragging ? 'cursor-grabbing' : 'cursor-grab'}`}
            onMouseDown={handleDragStart}
          >
            <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-lg flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <div>
              <span className="text-sm font-bold text-white">NearbyCursor</span>
              <p className="text-[10px] text-indigo-300">AI Assistant</p>
            </div>
          </div>
          <button onClick={onClose} onMouseDown={(e) => e.stopPropagation()} className="p-1 hover:bg-white/10 rounded-lg transition-colors">
            <X className="w-4 h-4 text-gray-400" />
          </button>
        </div>

        {/* 콘텐츠 */}
        <div className="p-4">
          <div className="text-center mb-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-indigo-500/20 rounded-full text-xs text-indigo-300 mb-3">
              <Zap className="w-3 h-3" />
              선택한 텍스트 감지됨
            </div>
            <h3 className="text-lg font-bold text-white mb-1">
              지금 바로 AI의 도움을 받아보세요
            </h3>
            <p className="text-sm text-gray-400">
              NearbyCursor를 설치하면 어디서든<br />
              텍스트 선택만으로 AI 기능을 사용할 수 있습니다
            </p>
          </div>

          {/* 기능 미리보기 */}
          <div className="space-y-2 mb-4">
            {[
              { icon: Languages, label: '번역', desc: '선택 텍스트 즉시 번역' },
              { icon: FileText, label: '요약', desc: '긴 문서 핵심 요약' },
              { icon: MessageSquare, label: '질문', desc: 'AI에게 무엇이든 물어보기' }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-3 p-2 bg-white/5 rounded-lg">
                <div className="w-8 h-8 bg-indigo-500/20 rounded-lg flex items-center justify-center">
                  <item.icon className="w-4 h-4 text-indigo-400" />
                </div>
                <div>
                  <span className="text-sm text-white font-medium">{item.label}</span>
                  <p className="text-[10px] text-gray-500">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CTA 버튼 */}
          <button
            onClick={() => {
              addToast('다운로드 페이지로 이동합니다!', 'success');
              onClose();
            }}
            className="w-full py-3 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 rounded-xl text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all shadow-lg shadow-indigo-500/25"
          >
            <Download className="w-4 h-4" />
            무료로 시작하기
          </button>

          <p className="text-center text-[10px] text-gray-500 mt-2">
            Windows, macOS 지원 • 30초 설치
          </p>
        </div>
      </div>
    </motion.div>
  );
};

// ============================================
// MAIN APP
// ============================================
const App = () => {
  const [activeScenario, setActiveScenario] = useState('business');
  const [selection, setSelection] = useState(null);
  const [uiStage, setUiStage] = useState('idle');
  const [activeAction, setActiveAction] = useState(null);
  const [streamedText, setStreamedText] = useState('');
  const [analysisLogs, setAnalysisLogs] = useState([]);
  const [isExpanded, setIsExpanded] = useState(false);
  const [fontSize, setFontSize] = useState(14);

  // 프로모션 팝업 상태
  const [promoPopup, setPromoPopup] = useState(null); // { x, y }
  const [scrollY, setScrollY] = useState(0);
  const [outsideSelection, setOutsideSelection] = useState(null);
  const [isDragging, setIsDragging] = useState(false);

  const demoRef = useRef(null);
  const featuresRef = useRef(null);
  const quizRef = useRef(null);
  const pricingRef = useRef(null);

  const { position: uiPos, setPosition: setUiPos, handleMouseDown: onDragStart } = useDraggable({ x: 0, y: 0 }, setIsDragging);

  const scrollToSection = useCallback((ref) => ref.current?.scrollIntoView({ behavior: 'smooth' }), []);

  // 스크롤 위치 추적
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // 초기값 설정
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // 데모 구역 내부에서 텍스트 선택 시 호출
  const handleMouseUp = useCallback((e) => {
    const sel = window.getSelection();
    const text = sel.toString().trim();
    if (text.length > 0) {
      try {
        const range = sel.getRangeAt(0);
        const rect = range.getBoundingClientRect();

        // 데모 구역 내부 - AI 트리거 표시
        setSelection({ text, length: text.length, rect });

        // 팝업 위치 계산 - 화면 경계 고려
        const popupWidth = 450; // 예상 팝업 너비
        const popupHeight = 400; // 예상 팝업 높이
        let x = e.clientX + 20;
        let screenY = e.clientY - 20; // 화면 기준 Y

        // 오른쪽 경계 체크
        if (x + popupWidth > window.innerWidth) {
          x = e.clientX - popupWidth - 20;
        }
        // 왼쪽 경계 체크
        if (x < 10) x = 10;

        // 하단 경계 체크
        if (screenY + popupHeight > window.innerHeight) {
          screenY = window.innerHeight - popupHeight - 20;
        }
        // 상단 경계 체크
        if (screenY < 10) screenY = 10;

        // 문서 기준 절대 위치로 저장 (스크롤 위치 포함)
        setUiPos({ x, y: screenY + window.scrollY });
        setUiStage('trigger');
      } catch (err) {
        // 에러 무시
      }
    }
  }, [setUiPos]);

  const clearSelection = useCallback((e) => {
    // AI UI나 프로모 팝업 클릭 시 무시
    if (e.target.closest('.nearby-ui') || e.target.closest('.promo-popup') || isDragging) return;
    // 텍스트 선택 중이면 무시 (mouseup 직후 click 이벤트에서 선택 유지)
    const selectedText = window.getSelection().toString().trim();
    if (selectedText.length > 0) return;
    // 선택 없을 때만 초기화
    setUiStage('idle');
    setSelection(null);
    setPromoPopup(null);
    setOutsideSelection(null);
  }, [isDragging]);

  useEffect(() => {
    const globalMouseUp = (e) => {
      // 네비게이션이나 버튼 클릭은 무시
      if (e.target.closest('button') || e.target.closest('a') || e.target.closest('nav')) return;
      // 데모 섹션 내부는 무시 (데모 자체 핸들러가 처리)
      if (demoRef.current?.contains(e.target)) return;

      const sel = window.getSelection();
      const text = sel.toString().trim();
      if (text.length > 0) {
        try {
          const range = sel.getRangeAt(0);
          const rect = range.getBoundingClientRect();

          // 선택 정보 저장 및 프로모션 팝업 표시
          const selectionData = {
            text,
            rect: { top: rect.top, right: rect.right }
          };
          setOutsideSelection(selectionData);
          // Ensure valid numbers for position
          if (typeof selectionData.rect.top === 'number' && !isNaN(selectionData.rect.top) &&
              typeof selectionData.rect.right === 'number' && !isNaN(selectionData.rect.right)) {
            setPromoPopup({
              x: Math.min(selectionData.rect.right + 20, window.innerWidth - 350),
              y: selectionData.rect.top
            });
          } else {
            // If rect values are invalid, don't show the popup
            setPromoPopup(null);
          }
        } catch (err) {
          // getRangeAt 실패 시 무시
        }
      } else {
        setOutsideSelection(null);
      }
    };

    const handleKeyDown = (e) => {
      // Alt+Space로 AI 메뉴 열기
      if (e.altKey && e.code === 'Space') {
        e.preventDefault();

        // 데모 구역 내부 선택인 경우
        if (selection && uiStage === 'trigger') {
          setUiStage('menu');
        }
      }
      if (e.code === 'Escape') {
        setUiStage('idle');
        setSelection(null);
        setPromoPopup(null);
        setOutsideSelection(null);
      }
    };

    document.addEventListener('mouseup', globalMouseUp);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mouseup', globalMouseUp);
      window.removeEventListener('keydown', handleKeyDown);
    }
  }, [selection, uiStage, outsideSelection]);

  const executeAction = useCallback((action) => {
    setActiveAction(action);
    setUiStage('analyzing');
    setAnalysisLogs([]);

    const steps = ['컨텍스트 분석 중...', '의도 파악: ' + action.label, 'AI 모델 실행 중...', '결과 생성 중...'];
    steps.forEach((step, i) => setTimeout(() => setAnalysisLogs(prev => [...prev, step]), i * 180));

    setTimeout(() => {
      setUiStage('streaming');
      // 결과 텍스트 결정
      let resultText = '';
      if (typeof action.result === 'string') {
        resultText = action.result;
      } else if (action.result.korean) {
        resultText = action.result.korean;
      } else if (action.result.content) {
        resultText = action.result.content;
      } else if (action.result.headline) {
        resultText = action.result.headline + '\n\n' + action.result.content;
      } else if (action.result.fixed) {
        // bugfix의 경우 변경 요약 표시
        resultText = `✅ ${action.result.changes?.length || 0}개 문제가 수정되었습니다.\n\n` +
          (action.result.changes?.map(c => `• [${c.type}] ${c.desc}`).join('\n') || '');
      }

      let i = 0;
      setStreamedText('');
      const interval = setInterval(() => {
        setStreamedText(resultText.slice(0, i));
        i += 4;
        if (i > resultText.length) {
          clearInterval(interval);
          setUiStage('result');
        }
      }, 8);
    }, steps.length * 180 + 100);
  }, []);

  return (
    <ToastProvider>
      <div className="min-h-screen bg-[#09090b] text-white font-sans overflow-x-hidden">
        <AnimatedBackground />
        <Navigation scrollToSection={scrollToSection} refs={{ demo: demoRef, features: featuresRef, quiz: quizRef, pricing: pricingRef }} />
        <HeroSection scrollToSection={scrollToSection} demoRef={demoRef} />
        <DemoSection
          ref={demoRef}
          activeScenario={activeScenario}
          setActiveScenario={setActiveScenario}
          selection={selection}
          setSelection={setSelection}
          uiStage={uiStage}
          setUiStage={setUiStage}
          handleMouseUp={handleMouseUp}
          clearSelection={clearSelection}
          uiPos={uiPos}
          onDragStart={onDragStart}
          isDragging={isDragging}
          executeAction={executeAction}
          activeAction={activeAction}
          analysisLogs={analysisLogs}
          streamedText={streamedText}
          isExpanded={isExpanded}
          setIsExpanded={setIsExpanded}
          fontSize={fontSize}
          setFontSize={setFontSize}
          scrollY={scrollY}
        />
        <FeaturesSection ref={featuresRef} />
        <QuizSection ref={quizRef} />
        <PricingSection ref={pricingRef} />
        <Footer />

        {/* 프로모션 팝업 (데모 구역 밖에서 텍스트 선택 시) */}
        <AnimatePresence>
          {promoPopup && (
            <PromoPopup
              position={promoPopup}
              onClose={() => setPromoPopup(null)}
            />
          )}
        </AnimatePresence>
      </div>
    </ToastProvider>
  );
};

export default App;
