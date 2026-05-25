```react
import React, { useState, useEffect, useMemo, useRef } from 'react';
import { initializeApp } from 'firebase/app';
import { 
  getAuth, 
  onAuthStateChanged, 
  signInAnonymously, 
  signInWithCustomToken 
} from 'firebase/auth';
import { 
  getFirestore, 
  collection, 
  query, 
  onSnapshot, 
  addDoc, 
  updateDoc, 
  doc,
  serverTimestamp 
} from 'firebase/firestore';
import { 
  Calendar, 
  Clock, 
  User, 
  Menu, 
  X, 
  Instagram, 
  MessageCircle, 
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  LogOut,
  Settings,
  AlertCircle,
  AlertTriangle,
  Copy,
  Loader2
} from 'lucide-react';

// --- Firebase Configuration ---
const firebaseConfig = typeof __firebase_config !== 'undefined' ? JSON.parse(__firebase_config) : {};
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);
const appId = typeof __app_id !== 'undefined' ? __app_id : 'nabi-pilates-app';

// --- Decorative SVG Components ---
const ButterflyIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
    <path d="M12 22C12 22 11 18 7 15C3 12 2 8 5 5C8 2 12 6 12 6C12 6 16 2 19 5C22 8 21 12 17 15C13 18 12 22 12 22Z" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M12 12V22" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M9 13C9 13 8.5 16 7 17" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M15 13C15 13 15.5 16 17 17" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const BowIcon = ({ className }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
    <path d="M12 12L4 8L8 16L12 12ZM12 12L20 8L16 16L12 12Z" fill="currentColor" fillOpacity="0.2"/>
    <path d="M12 12C12 12 14 16 15 20" strokeLinecap="round" strokeLinejoin="round"/>
    <circle cx="12" cy="12" r="2" fill="currentColor"/>
  </svg>
);

// --- Constants ---
const CLASS_TYPES = [
  { category: '首次體驗課', name: '墊上皮拉提斯', id: 'first_mat' },
  { category: '首次體驗課', name: '器械皮拉提斯', id: 'first_eq' },
  { category: '一對一正式課程', name: '墊上皮拉提斯', id: '1v1_mat' },
  { category: '一對一正式課程', name: '器械皮拉提斯', id: '1v1_eq' },
  { category: '一對二正式課程', name: '墊上皮拉提斯', id: '1v2_mat' }
];

const generateTimeSlots = () => {
  const slots = [];
  for (let i = 10; i <= 21; i++) {
    slots.push(`${i}:00`);
  }
  return slots;
};
const TIME_SLOTS = generateTimeSlots();

// --- Cute Custom Calendar Component ---
const CuteCalendar = ({ selectedDate, onSelectDate }) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [currentMonth, setCurrentMonth] = useState(new Date(today.getFullYear(), today.getMonth(), 1));

  const handlePrevMonth = (e) => {
    e.preventDefault(); 
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
  };
  const handleNextMonth = (e) => {
    e.preventDefault(); 
    setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
  };

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayIndex = new Date(year, month, 1).getDay();

  const days = [];
  for (let i = 0; i < firstDayIndex; i++) days.push(null);
  for (let i = 1; i <= daysInMonth; i++) days.push(i);

  const formatToYYYYMMDD = (y, m, d) => {
    return `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
  };

  const monthNames = ["1月", "2月", "3月", "4月", "5月", "6月", "7月", "8月", "9月", "10月", "11月", "12月"];
  const weekDays = ["日", "一", "二", "三", "四", "五", "六"];

  return (
    <div className="bg-white/80 backdrop-blur-sm border-2 border-[#e6edf5] rounded-3xl p-5 shadow-sm max-w-sm w-full mx-auto sm:mx-0 relative overflow-hidden transition-all duration-300 transform-gpu">
      <div className="absolute top-0 left-0 right-0 h-2 flex justify-around opacity-30">
         {[...Array(10)].map((_, i) => (
           <div key={i} className="w-3 h-3 rounded-full bg-[#9cb1ce] -mt-1.5"></div>
         ))}
      </div>

      <div className="flex justify-between items-center mb-4 mt-2 px-2">
        <button type="button" onClick={handlePrevMonth} className="p-1 text-[#647c9e] hover:bg-[#f0f4f8] rounded-full transition-colors"><ChevronLeft className="w-5 h-5"/></button>
        <div className="font-serif text-[#4a5568] font-medium text-lg">
          {year} 年 {monthNames[month]}
        </div>
        <button type="button" onClick={handleNextMonth} className="p-1 text-[#647c9e] hover:bg-[#f0f4f8] rounded-full transition-colors"><ChevronRight className="w-5 h-5"/></button>
      </div>
      
      <div className="grid grid-cols-7 gap-1 text-center mb-2">
        {weekDays.map(day => (
          <div key={day} className="text-xs font-medium text-[#8da5c7]">{day}</div>
        ))}
      </div>
      
      <div className="grid grid-cols-7 gap-1 text-center">
        {days.map((day, idx) => {
          if (day === null) return <div key={`empty-${idx}`} className="p-2"></div>;
          
          const dateStr = formatToYYYYMMDD(year, month, day);
          const dateObj = new Date(year, month, day);
          const isPast = dateObj < today;
          const isSelected = selectedDate === dateStr;

          return (
            <div key={day} className="flex justify-center p-0.5">
              <button
                type="button"
                disabled={isPast}
                onClick={(e) => { e.preventDefault(); onSelectDate(dateStr); }}
                className={`relative w-9 h-9 flex items-center justify-center rounded-full text-sm transition-all duration-200 ${
                  isPast 
                    ? 'text-gray-300 cursor-not-allowed' 
                    : isSelected 
                      ? 'bg-[#9cb1ce] text-white shadow-md shadow-[#9cb1ce]/40 font-medium scale-110' 
                      : 'text-gray-600 hover:bg-[#f0f4f8] hover:text-[#7f99be]'
                }`}
              >
                {day}
                {isSelected && <span className="absolute -bottom-1 w-1.5 h-1.5 rounded-full bg-white shadow-sm"></span>}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};


export default function App() {
  const [user, setUser] = useState(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [currentView, setCurrentView] = useState('home'); 
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [bookings, setBookings] = useState([]);
  
  const [userProfile, setUserProfile] = useState({ name: '', phone: '' });
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [targetViewAfterLogin, setTargetViewAfterLogin] = useState('book');
  
  // 社群彈窗狀態
  const [socialModal, setSocialModal] = useState({ show: false, type: '' });
  const [copySuccess, setCopySuccess] = useState(false);

  // --- Auth & Data Fetching ---
  useEffect(() => {
    const initAuth = async () => {
      try {
        if (typeof __initial_auth_token !== 'undefined' && __initial_auth_token) {
          await signInWithCustomToken(auth, __initial_auth_token);
        } else {
          await signInAnonymously(auth);
        }
      } catch (err) {
        console.error("Auth error:", err);
      }
    };
    initAuth();

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      const savedProfile = localStorage.getItem('nabi_profile');
      if (savedProfile) {
        const parsed = JSON.parse(savedProfile);
        setUserProfile(parsed);
        if (parsed.isAdmin) setIsAdmin(true);
      }
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    if (!user) return;
    const q = query(collection(db, 'artifacts', appId, 'public', 'data', 'bookings'));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setBookings(data);
    }, (error) => {
      console.error("Error fetching bookings:", error);
    });
    return () => unsubscribe();
  }, [user]);

  // --- Helpers ---
  const activeBookings = useMemo(() => bookings.filter(b => b.status === 'active'), [bookings]);
  
  // 解決 iPhone/Safari 解析日期錯誤的問題 (替換為斜線)
  const myBookings = useMemo(() => bookings.filter(b => b.userId === user?.uid).sort((a, b) => {
    const timeA = new Date(`${a.date.replace(/-/g, '/')} ${a.time}`).getTime();
    const timeB = new Date(`${b.date.replace(/-/g, '/')} ${b.time}`).getTime();
    return timeB - timeA;
  }), [bookings, user]);
  
  const allBookingsSorted = useMemo(() => {
    return [...bookings].sort((a, b) => {
      const timeA = new Date(`${a.date.replace(/-/g, '/')} ${a.time}`).getTime();
      const timeB = new Date(`${b.date.replace(/-/g, '/')} ${b.time}`).getTime();
      return timeB - timeA;
    });
  }, [bookings]);

  // --- Handlers ---
  const handleNav = (view) => {
    setCurrentView(view);
    setIsMenuOpen(false);
    setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }, 50);
  };

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const name = fd.get('name');
    const phone = fd.get('phone');
    const password = fd.get('password');

    if (password === 'nabiadmin') {
      setIsAdmin(true);
      const profile = { name: 'Admin', phone: '000', isAdmin: true };
      setUserProfile(profile);
      localStorage.setItem('nabi_profile', JSON.stringify(profile));
      handleNav('admin');
    } else {
      const profile = { name, phone, isAdmin: false };
      setUserProfile(profile);
      localStorage.setItem('nabi_profile', JSON.stringify(profile));
      handleNav(targetViewAfterLogin);
    }
    setShowLoginModal(false);
  };

  const handleLogout = () => {
    setUserProfile({ name: '', phone: '' });
    setIsAdmin(false);
    localStorage.removeItem('nabi_profile');
    handleNav('home');
  };

  const 