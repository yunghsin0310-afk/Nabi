import React, { useState, useEffect, useMemo, useRef } from 'react';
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
  const [user, setUser] = useState({ uid: 'demo-user' });
  const [isAdmin, setIsAdmin] = useState(false);
  const [currentView, setCurrentView] = useState('home'); 
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [bookings, setBookings] = useState([]);
  
  const [userProfile, setUserProfile] = useState({ name: '', phone: '' });
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [targetViewAfterLogin, setTargetViewAfterLogin] = useState('book');
  
  const [socialModal, setSocialModal] = useState({ show: false, type: '' });
  const [copySuccess, setCopySuccess] = useState(false);

  // 預約表單狀態
  const [bookingForm, setBookingForm] = useState({
    date: '',
    time: '',
    classType: '',
    notes: ''
  });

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

  const handleBooking = (e) => {
    e.preventDefault();
    if (!bookingForm.date || !bookingForm.time || !bookingForm.classType) {
      alert('請填寫所有必填欄位');
      return;
    }
    const newBooking = {
      id: Date.now().toString(),
      ...bookingForm,
      userId: user?.uid,
      userName: userProfile.name,
      userPhone: userProfile.phone,
      status: 'active',
      createdAt: new Date().toISOString()
    };
    setBookings([...bookings, newBooking]);
    setBookingForm({ date: '', time: '', classType: '', notes: '' });
    alert('預約成功！');
    handleNav('mybookings');
  };

  const handleCancelBooking = (bookingId) => {
    if (confirm('確定要取消預約嗎？')) {
      setBookings(bookings.filter(b => b.id !== bookingId));
      alert('預約已取消');
    }
  };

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

  // --- Views ---
  const HomeView = () => (
    <div className="min-h-screen bg-gradient-to-b from-[#f8fafd] to-white flex flex-col items-center justify-center px-4 py-8">
      <div className="text-center mb-8">
        <ButterflyIcon className="w-16 h-16 mx-auto mb-4 text-[#9cb1ce]" />
        <h1 className="text-4xl font-bold text-[#4a5568] mb-2">Nabi Pilates</h1>
        <p className="text-lg text-[#647c9e]">優雅的身心運動體驗</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-2xl w-full mb-8">
        <button
          onClick={() => {
            if (!userProfile.name) {
              setTargetViewAfterLogin('book');
              setShowLoginModal(true);
            } else {
              handleNav('book');
            }
          }}
          className="bg-[#9cb1ce] hover:bg-[#8da5c7] text-white font-semibold py-4 px-6 rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
        >
          <Calendar className="w-5 h-5" />
          預約課程
        </button>
        <button
          onClick={() => {
            if (!userProfile.name) {
              setTargetViewAfterLogin('mybookings');
              setShowLoginModal(true);
            } else {
              handleNav('mybookings');
            }
          }}
          className="bg-[#e6edf5] hover:bg-[#d5dde8] text-[#4a5568] font-semibold py-4 px-6 rounded-xl transition-all duration-200 flex items-center justify-center gap-2"
        >
          <CheckCircle2 className="w-5 h-5" />
          我的預約
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl w-full mb-8">
        <div className="bg-white border-2 border-[#e6edf5] rounded-2xl p-6 text-center">
          <BowIcon className="w-8 h-8 mx-auto mb-2 text-[#9cb1ce]" />
          <h3 className="font-semibold text-[#4a5568] mb-1">首次體驗</h3>
          <p className="text-sm text-[#647c9e]">專為初學者設計</p>
        </div>
        <div className="bg-white border-2 border-[#e6edf5] rounded-2xl p-6 text-center">
          <User className="w-8 h-8 mx-auto mb-2 text-[#9cb1ce]" />
          <h3 className="font-semibold text-[#4a5568] mb-1">一對一課程</h3>
          <p className="text-sm text-[#647c9e]">個性化指導</p>
        </div>
        <div className="bg-white border-2 border-[#e6edf5] rounded-2xl p-6 text-center">
          <Clock className="w-8 h-8 mx-auto mb-2 text-[#9cb1ce]" />
          <h3 className="font-semibold text-[#4a5568] mb-1">靈活時間</h3>
          <p className="text-sm text-[#647c9e]">符合您的日程</p>
        </div>
      </div>

      {userProfile.name && (
        <div className="bg-white border-2 border-[#e6edf5] rounded-2xl p-6 max-w-2xl w-full text-center mb-8">
          <p className="text-[#4a5568] font-semibold mb-2">歡迎回來，{userProfile.name}！</p>
          <p className="text-sm text-[#647c9e]">您有 {myBookings.length} 筆預約</p>
        </div>
      )}
    </div>
  );

  const BookingView = () => (
    <div className="min-h-screen bg-gradient-to-b from-[#f8fafd] to-white px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-[#4a5568] mb-6">預約課程</h2>
        
        <form onSubmit={handleBooking} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-[#4a5568] mb-3">選擇日期</label>
            <CuteCalendar 
              selectedDate={bookingForm.date} 
              onSelectDate={(date) => setBookingForm({...bookingForm, date})}
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#4a5568] mb-3">選擇時間</label>
            <div className="grid grid-cols-4 gap-2">
              {TIME_SLOTS.map(time => (
                <button
                  key={time}
                  type="button"
                  onClick={() => setBookingForm({...bookingForm, time})}
                  className={`py-2 px-3 rounded-lg font-medium transition-all ${
                    bookingForm.time === time
                      ? 'bg-[#9cb1ce] text-white'
                      : 'bg-[#e6edf5] text-[#4a5568] hover:bg-[#d5dde8]'
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#4a5568] mb-3">課程類型</label>
            <select
              value={bookingForm.classType}
              onChange={(e) => setBookingForm({...bookingForm, classType: e.target.value})}
              className="w-full px-4 py-3 border-2 border-[#e6edf5] rounded-lg focus:outline-none focus:border-[#9cb1ce] bg-white"
            >
              <option value="">-- 請選擇課程類型 --</option>
              {CLASS_TYPES.map(cls => (
                <option key={cls.id} value={cls.id}>
                  {cls.category} - {cls.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-[#4a5568] mb-3">備註（選填）</label>
            <textarea
              value={bookingForm.notes}
              onChange={(e) => setBookingForm({...bookingForm, notes: e.target.value})}
              placeholder="例如：有特殊需求或健康狀況..."
              className="w-full px-4 py-3 border-2 border-[#e6edf5] rounded-lg focus:outline-none focus:border-[#9cb1ce] h-24 resize-none"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-[#9cb1ce] hover:bg-[#8da5c7] text-white font-semibold py-3 px-6 rounded-xl transition-all duration-200"
          >
            確認預約
          </button>
        </form>
      </div>
    </div>
  );

  const MyBookingsView = () => (
    <div className="min-h-screen bg-gradient-to-b from-[#f8fafd] to-white px-4 py-8">
      <div className="max-w-2xl mx-auto">
        <h2 className="text-3xl font-bold text-[#4a5568] mb-6">我的預約</h2>
        
        {myBookings.length === 0 ? (
          <div className="bg-white border-2 border-[#e6edf5] rounded-2xl p-8 text-center">
            <Calendar className="w-12 h-12 mx-auto mb-4 text-[#9cb1ce] opacity-50" />
            <p className="text-[#647c9e]">還沒有預約。<br/>
              <button onClick={() => handleNav('book')} className="text-[#9cb1ce] hover:underline">立即預約</button>
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {myBookings.map(booking => (
              <div key={booking.id} className="bg-white border-2 border-[#e6edf5] rounded-2xl p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-semibold text-[#4a5568] text-lg mb-2">
                      {CLASS_TYPES.find(c => c.id === booking.classType)?.name || booking.classType}
                    </h3>
                    <div className="flex gap-4 text-sm text-[#647c9e]">
                      <span className="flex items-center gap-1">
                        <Calendar className="w-4 h-4" />
                        {booking.date}
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {booking.time}
                      </span>
                    </div>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                    booking.status === 'active'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-gray-100 text-gray-700'
                  }`}>
                    {booking.status === 'active' ? '預約中' : '已取消'}
                  </span>
                </div>
                {booking.notes && (
                  <p className="text-sm text-[#647c9e] mb-4 italic">備註：{booking.notes}</p>
                )}
                <button
                  onClick={() => handleCancelBooking(booking.id)}
                  className="w-full bg-red-100 hover:bg-red-200 text-red-700 font-medium py-2 px-4 rounded-lg transition-all"
                >
                  取消預約
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const AdminView = () => (
    <div className="min-h-screen bg-gradient-to-b from-[#f8fafd] to-white px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-3xl font-bold text-[#4a5568] mb-6">管理後台</h2>
        
        <div className="bg-white border-2 border-[#e6edf5] rounded-2xl p-6 mb-6">
          <h3 className="font-semibold text-[#4a5568] mb-4">所有預約 ({allBookingsSorted.length})</h3>
          
          {allBookingsSorted.length === 0 ? (
            <p className="text-[#647c9e]">暫無預約</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="border-b-2 border-[#e6edf5]">
                  <tr>
                    <th className="text-left py-2 px-2 text-[#4a5568]">客戶</th>
                    <th className="text-left py-2 px-2 text-[#4a5568]">課程</th>
                    <th className="text-left py-2 px-2 text-[#4a5568]">日期</th>
                    <th className="text-left py-2 px-2 text-[#4a5568]">時間</th>
                    <th className="text-left py-2 px-2 text-[#4a5568]">狀態</th>
                  </tr>
                </thead>
                <tbody>
                  {allBookingsSorted.map(booking => (
                    <tr key={booking.id} className="border-b border-[#e6edf5]">
                      <td className="py-2 px-2">{booking.userName}</td>
                      <td className="py-2 px-2">{CLASS_TYPES.find(c => c.id === booking.classType)?.name}</td>
                      <td className="py-2 px-2">{booking.date}</td>
                      <td className="py-2 px-2">{booking.time}</td>
                      <td className="py-2 px-2">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          booking.status === 'active'
                            ? 'bg-green-100 text-green-700'
                            : 'bg-gray-100 text-gray-700'
                        }`}>
                          {booking.status === 'active' ? '有效' : '已取消'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#f8fafd]">
      {/* Header */}
      <header className="bg-white border-b-2 border-[#e6edf5] sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleNav('home')}>
            <ButterflyIcon className="w-6 h-6 text-[#9cb1ce]" />
            <span className="font-bold text-[#4a5568]">Nabi</span>
          </div>
          
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <nav className="hidden md:flex gap-4 items-center">
            {userProfile.name && (
              <>
                <button onClick={() => handleNav('book')} className="text-[#647c9e] hover:text-[#4a5568]">預約</button>
                <button onClick={() => handleNav('mybookings')} className="text-[#647c9e] hover:text-[#4a5568]">我的預約</button>
                {isAdmin && <button onClick={() => handleNav('admin')} className="text-[#647c9e] hover:text-[#4a5568]">管理</button>}
                <div className="flex items-center gap-2 text-[#4a5568]">
                  <User className="w-4 h-4" />
                  <span className="text-sm">{userProfile.name}</span>
                </div>
                <button onClick={handleLogout} className="flex items-center gap-1 bg-red-100 hover:bg-red-200 text-red-700 px-3 py-1 rounded-lg text-sm">
                  <LogOut className="w-4 h-4" />
                  登出
                </button>
              </>
            )}
            {!userProfile.name && (
              <button
                onClick={() => setShowLoginModal(true)}
                className="bg-[#9cb1ce] hover:bg-[#8da5c7] text-white px-4 py-2 rounded-lg font-medium"
              >
                登入
              </button>
            )}
          </nav>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden border-t-2 border-[#e6edf5] bg-white">
            <div className="flex flex-col gap-2 p-4">
              {userProfile.name && (
                <>
                  <button onClick={() => handleNav('book')} className="text-left py-2 text-[#647c9e]">預約</button>
                  <button onClick={() => handleNav('mybookings')} className="text-left py-2 text-[#647c9e]">我的預約</button>
                  {isAdmin && <button onClick={() => handleNav('admin')} className="text-left py-2 text-[#647c9e]">管理</button>}
                  <div className="text-left py-2 text-[#4a5568] font-semibold">{userProfile.name}</div>
                  <button onClick={handleLogout} className="text-left py-2 text-red-700 font-medium">登出</button>
                </>
              )}
              {!userProfile.name && (
                <button onClick={() => setShowLoginModal(true)} className="text-left py-2 text-[#9cb1ce] font-medium">登入</button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main>
        {currentView === 'home' && <HomeView />}
        {currentView === 'book' && userProfile.name && <BookingView />}
        {currentView === 'mybookings' && userProfile.name && <MyBookingsView />}
        {currentView === 'admin' && isAdmin && <AdminView />}
      </main>

      {/* Login Modal */}
      {showLoginModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-8 max-w-md w-full">
            <h3 className="text-2xl font-bold text-[#4a5568] mb-6">登入</h3>
            <form onSubmit={handleLoginSubmit} className="space-y-4">
              <input
                type="text"
                name="name"
                placeholder="您的名字"
                required
                className="w-full px-4 py-2 border-2 border-[#e6edf5] rounded-lg focus:outline-none focus:border-[#9cb1ce]"
              />
              <input
                type="tel"
                name="phone"
                placeholder="聯絡電話"
                required
                className="w-full px-4 py-2 border-2 border-[#e6edf5] rounded-lg focus:outline-none focus:border-[#9cb1ce]"
              />
              <input
                type="password"
                name="password"
                placeholder="密碼"
                className="w-full px-4 py-2 border-2 border-[#e6edf5] rounded-lg focus:outline-none focus:border-[#9cb1ce]"
              />
              <button
                type="submit"
                className="w-full bg-[#9cb1ce] hover:bg-[#8da5c7] text-white font-semibold py-2 px-4 rounded-lg transition-all"
              >
                登入
              </button>
            </form>
            <button
              onClick={() => setShowLoginModal(false)}
              className="mt-4 w-full text-[#647c9e] hover:text-[#4a5568] font-medium"
            >
              取消
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
