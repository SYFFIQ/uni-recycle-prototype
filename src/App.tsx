import { useState, useEffect, type Dispatch, type SetStateAction, type FormEvent } from 'react';
import { 
  Home, ScanLine, Gift, Map as MapIcon, Truck, User, 
  Star, ChevronRight, Camera, CheckCircle, 
  Leaf, Trophy, Wind, AlertCircle, LogOut, 
  MapPin, Route, Zap, Info, Barcode, Image as ImageIcon,
  Navigation, Footprints, Check,
  SmartphoneNfc, QrCode, RefreshCw, Wallet, ArrowRightLeft
} from 'lucide-react';

// --- SHARED TYPES ---
type SetTab = Dispatch<SetStateAction<string>>;
type ShowToast = (message: string) => void;

interface Reward {
  id: number;
  title: string;
  desc: string;
  cost: number;
  icon: string;
  category: string;
  type: 'wallet' | 'qr' | 'physical' | 'digital';
  brandColor?: string;
}

// --- MAIN APPLICATION COMPONENT ---
export default function App() {
  const [appState, setAppState] = useState('splash'); // splash, auth, main
  const [currentTab, setCurrentTab] = useState('home');
  const [points, setPoints] = useState(1250);
  const [merits, setMerits] = useState(12.0); // Added merits state
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  // Auto-transition from splash to auth
  useEffect(() => {
    if (appState === 'splash') {
      const timer = setTimeout(() => setAppState('auth'), 2500);
      return () => clearTimeout(timer);
    }
  }, [appState]);

  const showToast: ShowToast = (message) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(''), 3000);
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center font-sans">
      {/* Mobile Device Wrapper */}
      <div className="w-full max-w-[400px] h-[100dvh] sm:h-[850px] bg-gray-50 sm:rounded-[2.5rem] sm:shadow-2xl relative overflow-hidden flex flex-col sm:border-8 border-gray-900">
        
        {/* Splash Screen */}
        {appState === 'splash' && (
          <div className="flex-1 bg-green-600 flex flex-col items-center justify-center text-white transition-opacity duration-500">
            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center mb-6 shadow-lg animate-pulse">
              <Leaf className="w-12 h-12 text-green-600" />
            </div>
            <h1 className="text-4xl font-bold mb-2">Uni Recycle</h1>
            <p className="text-green-100 text-sm tracking-wide">Sustainable Campus, Rewarding Future</p>
          </div>
        )}

        {/* Auth Screen */}
        {appState === 'auth' && (
          <AuthScreen onLogin={() => setAppState('main')} />
        )}

        {/* Main Application */}
        {appState === 'main' && (
          <>
            <div className="flex-1 overflow-y-auto pb-20 scrollbar-hide">
              {currentTab === 'home' && <HomeScreen points={points} setPoints={setPoints} quizCompleted={quizCompleted} setQuizCompleted={setQuizCompleted} showToast={showToast} setCurrentTab={setCurrentTab} />}
              {currentTab === 'scan' && <ScanScreen points={points} setPoints={setPoints} showToast={showToast} setCurrentTab={setCurrentTab} />}
              {currentTab === 'map' && <MapScreen />}
              {currentTab === 'pickup' && <PickupScreen showToast={showToast} />}
              {currentTab === 'rewards' && <RewardsScreen points={points} setPoints={setPoints} merits={merits} setMerits={setMerits} showToast={showToast} />}
              {currentTab === 'profile' && <ProfileScreen points={points} onLogout={() => setAppState('auth')} />}
            </div>
            <BottomNav currentTab={currentTab} setCurrentTab={setCurrentTab} />
          </>
        )}

        {/* Global Toast Notification */}
        {toastMessage && (
          <div className="absolute top-10 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-6 py-3 rounded-full shadow-lg z-50 text-sm font-medium animate-fade-in-down flex items-center gap-2 w-max max-w-[90%]">
            <CheckCircle className="w-4 h-4 text-green-400 shrink-0" />
            {toastMessage}
          </div>
        )}
      </div>
    </div>
  );
}

// --- SCREENS ---

function AuthScreen({ onLogin }: { onLogin: () => void }) {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="flex-1 bg-white flex flex-col p-8">
      <div className="flex-1 flex flex-col justify-center">
        <div className="flex justify-center mb-6">
           <div className="w-16 h-16 bg-green-600 rounded-2xl flex items-center justify-center shadow-md">
              <Leaf className="w-8 h-8 text-white" />
           </div>
        </div>
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-2">Uni Recycle</h2>
        <p className="text-center text-gray-500 mb-8 text-sm">Sustainable Campus, Rewarding Future</p>

        <div className="flex gap-4 mb-6 border-b border-gray-200">
          <button 
            className={`pb-2 flex-1 font-semibold text-sm transition-colors ${isLogin ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-400'}`}
            onClick={() => setIsLogin(true)}
          >
            Login
          </button>
          <button 
            className={`pb-2 flex-1 font-semibold text-sm transition-colors ${!isLogin ? 'text-green-600 border-b-2 border-green-600' : 'text-gray-400'}`}
            onClick={() => setIsLogin(false)}
          >
            Sign Up
          </button>
        </div>

        <div className="space-y-4">
          {!isLogin && (
            <div>
              <label className="text-xs font-medium text-gray-500 mb-1 block">Full Name</label>
              <input type="text" placeholder="Enter your name" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
          )}
          <div>
            <label className="text-xs font-medium text-gray-500 mb-1 block">University Email</label>
            <input type="email" placeholder="your.email@uitm.edu.my" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>
          {!isLogin && (
            <div>
              <label className="text-xs font-medium text-gray-500 mb-1 block">Student ID</label>
              <input type="text" placeholder="2025XXXXXX" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
            </div>
          )}
          <div>
            <label className="text-xs font-medium text-gray-500 mb-1 block">Password</label>
            <input type="password" placeholder="••••••••" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-green-500" />
          </div>
        </div>

        {isLogin && (
          <div className="flex justify-between items-center mt-4">
            <label className="flex items-center text-xs text-gray-500">
              <input type="checkbox" className="mr-2 rounded text-green-600 focus:ring-green-500" />
              Remember me
            </label>
            <a href="#" className="text-xs text-green-600 font-medium">Forgot password?</a>
          </div>
        )}

        <button 
          onClick={onLogin}
          className="w-full bg-green-600 text-white rounded-xl py-3.5 mt-8 font-semibold shadow-md shadow-green-200 hover:bg-green-700 active:scale-95 transition-all"
        >
          {isLogin ? 'LOG IN' : 'CREATE ACCOUNT'}
        </button>
      </div>
    </div>
  );
}

function HomeScreen({ points, setPoints, quizCompleted, setQuizCompleted, showToast, setCurrentTab }: {
  points: number;
  setPoints: Dispatch<SetStateAction<number>>;
  quizCompleted: boolean;
  setQuizCompleted: Dispatch<SetStateAction<boolean>>;
  showToast: ShowToast;
  setCurrentTab: SetTab;
}) {
  const handleQuizAnswer = (isCorrect: boolean) => {
    if (quizCompleted) return;
    if (isCorrect) {
      setPoints(p => p + 10);
      showToast('Correct! +10 Points earned');
    } else {
      showToast('Not quite! The correct answer is Greasy pizza boxes.');
    }
    setQuizCompleted(true);
  };

  return (
    <div className="p-5 pb-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-6 pt-4">
        <div>
          <h1 className="text-gray-500 text-sm">Welcome to Uni Recycle</h1>
          <h2 className="text-xl font-bold text-gray-800">Hi, Muhamad! 👋</h2>
        </div>
        <div className="w-10 h-10 bg-gray-200 rounded-full overflow-hidden border-2 border-white shadow-sm">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Muhamad&backgroundColor=b6e3f4" alt="Profile" />
        </div>
      </div>

      {/* Points Card */}
      <div className="bg-gradient-to-br from-green-600 to-green-500 rounded-3xl p-6 text-white mb-6 shadow-lg shadow-green-200 relative overflow-hidden">
        <div className="absolute -right-4 -top-4 w-32 h-32 bg-white opacity-10 rounded-full blur-2xl"></div>
        <p className="text-green-100 text-sm mb-1">Welcome Back!</p>
        <p className="font-medium mb-4">You're making a difference</p>
        <div className="flex justify-between items-end">
          <div>
            <p className="text-green-100 text-xs mb-1">Your Points</p>
            <div className="flex items-center gap-2">
              <span className="text-4xl font-bold tracking-tight">{points.toLocaleString()}</span>
              <Star className="w-6 h-6 text-yellow-400 fill-current" />
            </div>
          </div>
          <div className="text-right">
            <p className="text-green-100 text-xs mb-1">This Month</p>
            <p className="text-sm font-semibold flex items-center justify-end gap-1">
              <span className="text-green-200">↗</span> +320 pts
            </p>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-4 gap-2 mb-6">
        <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
          <Trophy className="w-5 h-5 text-yellow-500 mb-1" />
          <p className="font-bold text-gray-800 text-sm">#12</p>
          <p className="text-[9px] text-gray-500 font-medium">Rank</p>
        </div>
        <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
          <Leaf className="w-5 h-5 text-green-500 mb-1" />
          <p className="font-bold text-gray-800 text-sm">47</p>
          <p className="text-[9px] text-gray-500 font-medium">Recycled</p>
        </div>
        <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
          <Wind className="w-5 h-5 text-blue-400 mb-1" />
          <p className="font-bold text-gray-800 text-sm">23kg</p>
          <p className="text-[9px] text-gray-500 font-medium">CO₂ Saved</p>
        </div>
        <div className="bg-white p-3 rounded-2xl shadow-sm border border-gray-100 flex flex-col items-center text-center">
          <Zap className="w-5 h-5 text-purple-500 mb-1" />
          <p className="font-bold text-gray-800 text-sm">8/10</p>
          <p className="text-[9px] text-gray-500 font-medium">Goal</p>
        </div>
      </div>

      {/* Daily Eco-Quiz */}
      <div className="bg-white rounded-2xl p-5 mb-6 shadow-sm border border-gray-100">
        <div className="flex items-center gap-2 mb-3">
          <span className="bg-yellow-100 p-1.5 rounded-lg"><Star className="w-4 h-4 text-yellow-600" /></span>
          <h3 className="font-bold text-gray-800 text-sm">Daily Eco-Quiz</h3>
        </div>
        <p className="text-sm text-gray-600 mb-4 font-medium">What shouldn't you put in a recycling bin?</p>
        
        {quizCompleted ? (
          <div className="bg-green-50 text-green-700 p-4 rounded-xl text-sm text-center font-medium border border-green-100">
            Thanks for playing today! Come back tomorrow for more points.
          </div>
        ) : (
          <div className="space-y-2">
            {['Cardboard', 'Metal cans', 'Greasy pizza boxes', 'Glass bottles'].map((option, i) => (
              <button 
                key={i}
                onClick={() => handleQuizAnswer(option === 'Greasy pizza boxes')}
                className="w-full text-left px-4 py-3 rounded-xl border border-gray-200 text-sm text-gray-700 hover:bg-green-50 hover:border-green-300 transition-colors"
              >
                {option}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Campus Impact Chart */}
      <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 mb-6">
        <div className="flex justify-between items-end mb-6">
          <h3 className="font-bold text-gray-800 text-sm leading-tight">Campus Impact (KG)<br/><span className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">THIS WEEK</span></h3>
          <p className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-1 rounded-md">TOTAL: 280 KG</p>
        </div>
        <div className="relative h-32 flex items-end justify-around pb-2 border-b border-gray-100 mt-2">
          {/* Y-axis labels mock */}
          <div className="absolute left-0 top-0 bottom-0 w-6 flex flex-col justify-between text-[10px] text-gray-400 font-medium pb-2">
             <span>120</span>
             <span>90</span>
             <span>60</span>
             <span>30</span>
             <span>0</span>
          </div>
          
          <div className="w-10 bg-[#7B9AF3] rounded-t-lg h-[95%] relative group">
             <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 bg-gray-800 text-white text-[10px] px-2 py-1 rounded transition-opacity">120</div>
          </div>
          <div className="w-10 bg-[#49C998] rounded-t-lg h-[65%] relative group">
             <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 bg-gray-800 text-white text-[10px] px-2 py-1 rounded transition-opacity">85</div>
          </div>
          <div className="w-10 bg-[#F4B44A] rounded-t-lg h-[40%] relative group">
             <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 bg-gray-800 text-white text-[10px] px-2 py-1 rounded transition-opacity">45</div>
          </div>
          <div className="w-10 bg-[#837CF8] rounded-t-lg h-[25%] relative group">
             <div className="absolute -top-6 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 bg-gray-800 text-white text-[10px] px-2 py-1 rounded transition-opacity">30</div>
          </div>
        </div>
        <div className="flex justify-around text-[10px] text-gray-500 font-bold mt-2 ml-4">
          <span>Paper</span><span>Plastic</span><span>Metal</span><span>Glass</span>
        </div>
      </div>

      {/* How to Use the App */}
      <div className="mb-6">
        <div className="flex justify-between items-center mb-3 px-1">
          <h3 className="font-bold text-gray-800 text-sm">How to Use the App</h3>
          <button className="text-xs text-green-600 font-bold flex items-center gap-1">VIEW GUIDE <ChevronRight className="w-3 h-3" /></button>
        </div>
        <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide snap-x">
          {[
            { step: '1', title: 'Scan Recyclable Waste', desc: 'Use AI Photo or Barcode Scanner to identify items and earn points.', icon: ScanLine, tab: 'scan' },
            { step: '2', title: 'Schedule Pickup', desc: 'Have multiple items? Schedule a doorstep pickup directly from your hostel.', icon: Truck, tab: 'pickup' },
            { step: '3', title: 'Redeem Rewards', desc: 'Use points for cafe vouchers or uni merits.', icon: Gift, tab: 'rewards' }
          ].map((item, idx) => (
            <div key={idx} onClick={() => setCurrentTab(item.tab)} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 min-w-[240px] snap-center cursor-pointer hover:border-green-300 transition-colors">
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-700 font-bold text-sm shrink-0">
                  {item.step}
                </div>
                <div>
                  <h4 className="font-bold text-gray-800 text-sm mb-1">{item.title}</h4>
                  <p className="text-xs text-gray-500 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div>
        <h3 className="font-bold text-gray-800 mb-3 text-sm px-1">Recent Activity</h3>
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
          {[
            { item: 'Plastic Bottle', time: '2 hours ago', pts: '+15' },
            { item: 'Aluminum Can', time: '5 hours ago', pts: '+20' },
            { item: 'Old Newspaper', time: '1 day ago', pts: '+10' },
          ].map((log, i) => (
            <div key={i} className="flex justify-between items-center p-4 border-b border-gray-50 last:border-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center">
                  <Leaf className="w-5 h-5 text-green-600" />
                </div>
                <div>
                  <p className="font-medium text-sm text-gray-800">{log.item}</p>
                  <p className="text-xs text-gray-400">{log.time}</p>
                </div>
              </div>
              <span className="font-bold text-green-600 text-sm">{log.pts} pts</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ScanScreen({ setPoints, setCurrentTab }: {
  points: number;
  setPoints: Dispatch<SetStateAction<number>>;
  showToast: ShowToast;
  setCurrentTab: SetTab;
}) {
  const [scanState, setScanState] = useState('idle'); // idle, scanning, success
  const [scanMode, setScanMode] = useState('photo'); // 'photo' or 'barcode'

  const handleScan = () => {
    setScanState('scanning');
    setTimeout(() => {
      setScanState('success');
      setPoints(p => p + 15);
    }, 2000);
  };

  return (
    <div className="flex flex-col h-full bg-gray-900 text-white relative">
      {/* Top Bar */}
      <div className="p-5 flex justify-between items-center z-10 bg-gradient-to-b from-gray-900 to-transparent">
        <h2 className="font-bold">Smart Recycling</h2>
        <div className="bg-gray-800 rounded-full px-3 py-1 flex items-center gap-2 text-[10px] border border-gray-700 font-medium tracking-wide">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span> {scanMode === 'photo' ? 'AI READY' : 'SCANNER ACTIVE'}
        </div>
      </div>

      {/* Main Area */}
      <div className="flex-1 relative flex flex-col items-center justify-center p-6">
        
        {scanState === 'idle' && (
          <>
            <div className="text-center mb-6 max-w-xs z-10 mt-[-2rem]">
              <p className="text-gray-300 text-sm">
                {scanMode === 'photo' 
                  ? 'Use AI to instantly identify waste for plastic bottles and aluminum cans.' 
                  : 'Position the barcode within the frame to identify the item.'}
              </p>
            </div>

            {/* Scan Mode Toggle */}
            <div className="bg-gray-800 p-1 rounded-xl flex gap-1 mb-10 z-10">
              <button 
                onClick={() => setScanMode('photo')}
                className={`flex-1 px-6 py-2 rounded-lg text-xs font-bold transition-all ${scanMode === 'photo' ? 'bg-gray-700 text-white shadow-sm' : 'text-gray-400 hover:text-gray-200'}`}
              >
                AI PHOTO
              </button>
              <button 
                onClick={() => setScanMode('barcode')}
                className={`flex-1 px-6 py-2 rounded-lg text-xs font-bold transition-all ${scanMode === 'barcode' ? 'bg-gray-700 text-white shadow-sm' : 'text-gray-400 hover:text-gray-200'}`}
              >
                SMART BARCODE
              </button>
            </div>

            {/* Viewfinder frame */}
            <div className={`transition-all duration-300 border-2 border-dashed border-gray-500 flex items-center justify-center relative bg-gray-800 bg-opacity-40
                ${scanMode === 'photo' ? 'w-64 h-64 rounded-3xl' : 'w-72 h-40 rounded-xl'}
            `}>
               {scanMode === 'photo' ? (
                 <Camera className="w-10 h-10 text-gray-500" />
               ) : (
                 <div className="flex flex-col items-center justify-center">
                   <Barcode className="w-12 h-12 text-gray-500 mb-2" />
                   <div className="w-48 h-0.5 bg-red-500/50 shadow-[0_0_8px_#ef4444]"></div>
                 </div>
               )}
               
               {/* Frame Corners */}
               <div className={`absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-green-500 ${scanMode === 'photo' ? 'rounded-tl-3xl' : 'rounded-tl-xl'}`}></div>
               <div className={`absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-green-500 ${scanMode === 'photo' ? 'rounded-tr-3xl' : 'rounded-tr-xl'}`}></div>
               <div className={`absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-green-500 ${scanMode === 'photo' ? 'rounded-bl-3xl' : 'rounded-bl-xl'}`}></div>
               <div className={`absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-green-500 ${scanMode === 'photo' ? 'rounded-br-3xl' : 'rounded-br-xl'}`}></div>
            </div>
            
            <div className="flex gap-4 mt-10 z-10">
              {scanMode === 'photo' && (
                <button className="bg-gray-800 p-4 rounded-full hover:bg-gray-700 transition-colors border border-gray-700">
                  <ImageIcon className="w-6 h-6 text-gray-300" />
                </button>
              )}
              <button 
                onClick={handleScan}
                className="bg-green-600 px-8 py-4 rounded-full font-bold shadow-lg shadow-green-900 hover:bg-green-500 transition-colors flex items-center justify-center gap-2 min-w-[180px]"
              >
                {scanMode === 'photo' ? <Camera className="w-5 h-5" /> : <ScanLine className="w-5 h-5" />}
                {scanMode === 'photo' ? 'START SCANNING' : 'SCAN BARCODE'}
              </button>
            </div>
          </>
        )}

        {scanState === 'scanning' && (
          <div className="flex flex-col items-center justify-center">
            <div className={`border-2 border-green-500 flex items-center justify-center relative bg-gray-800 overflow-hidden
               ${scanMode === 'photo' ? 'w-64 h-64 rounded-3xl' : 'w-72 h-40 rounded-xl'}
            `}>
               {/* Scanning laser animation */}
               <div className="absolute top-0 left-0 w-full h-1 bg-green-400 shadow-[0_0_15px_#4ade80] animate-[scan_1.5s_ease-in-out_infinite]"></div>
               {scanMode === 'photo' ? (
                 <ScanLine className="w-16 h-16 text-green-500 animate-pulse" />
               ) : (
                 <Barcode className="w-16 h-16 text-green-500 animate-pulse" />
               )}
            </div>
            <p className="mt-8 font-medium text-green-400 animate-pulse">Analyzing item...</p>
          </div>
        )}

        {scanState === 'success' && (
          <div className="absolute inset-0 bg-green-600 flex flex-col items-center justify-center p-6 z-20 animate-fade-in">
             <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mb-6 shadow-xl">
                <CheckCircle className="w-10 h-10 text-green-600" />
             </div>
             <h2 className="text-2xl font-bold mb-1 text-center">Item Identified!</h2>
             <p className="text-green-200 text-sm mb-8 text-center">Excellent! This item is recyclable.</p>
             
             <div className="bg-green-700/50 border border-green-500 rounded-2xl w-full p-6 text-center backdrop-blur-sm mb-8">
                <p className="text-xs text-green-300 font-bold tracking-wider mb-2 uppercase">Category</p>
                <p className="text-xl font-bold mb-4 flex items-center justify-center gap-2">
                  PET Bottle <span className="bg-green-500 text-xs px-2 py-0.5 rounded-full shadow-sm">Plastic</span>
                </p>
                <div className="h-px bg-green-500/50 w-full my-4"></div>
                <p className="text-xs text-green-300 font-bold tracking-wider mb-2 uppercase">Points Earned</p>
                <p className="text-4xl font-bold text-yellow-400 drop-shadow-md">+15 ✨</p>
             </div>

             <div className="w-full space-y-3">
               <button 
                 onClick={() => {
                   setScanState('idle');
                   setCurrentTab('pickup');
                 }}
                 className="w-full bg-white text-green-700 font-bold py-4 rounded-xl shadow-lg flex justify-center items-center gap-2 hover:bg-gray-50 active:scale-95 transition-all"
               >
                 <Truck className="w-5 h-5" /> Schedule for Pickup
               </button>
               <button 
                 onClick={() => setScanState('idle')}
                 className="w-full bg-transparent border-2 border-white/30 text-white font-bold py-4 rounded-xl hover:bg-white/10 flex justify-center items-center gap-2 active:scale-95 transition-all"
               >
                 Scan Another
               </button>
             </div>
          </div>
        )}

      </div>
      
      {/* Stats Bar at Bottom */}
      {scanState === 'idle' && (
        <div className="bg-gray-900 border-t border-gray-800 p-4 flex justify-around text-center pb-24 sm:pb-4">
          <div>
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1">Items Scanned</p>
            <p className="font-bold text-gray-200">1,248</p>
          </div>
          <div className="w-px bg-gray-700"></div>
          <div>
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-1">Detections</p>
            <p className="font-bold text-gray-200 text-green-400">99.2%</p>
          </div>
        </div>
      )}
    </div>
  );
}

function MapScreen() {
  const [routeActive, setRouteActive] = useState(false);
  const [startLoc, setStartLoc] = useState('Kolej Alpha');
  const [endLoc, setEndLoc] = useState('FSKM Block');

  const locations = [
    'Kolej Alpha', 'Kolej Beta', 'FSKM Block', 'Library (PTA)', 'Pusat Pelajar', 'Kompleks Sukan'
  ];

  // UiTM Arau specific locations for bins
  const bins = [
    { name: 'PTA Library Bin', location: 'Ground Floor, Foyer', capacity: 20, status: 'Available', type: 'All Waste' },
    { name: 'Pusat Pelajar Bin', location: 'Student Center Hub', capacity: 60, status: 'Filling', type: 'All Waste' },
    { name: 'Kompleks Sukan Bin', location: 'Near Main Entrance', capacity: 95, status: 'Full', type: 'All Waste' },
  ];

  const handleGenerateRoute = (e: FormEvent) => {
    e.preventDefault();
    if(startLoc !== endLoc) {
      setRouteActive(true);
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <div className="p-5 pb-4 bg-white z-10 shadow-sm relative border-b border-gray-100 flex justify-between items-center">
        <div>
          <h2 className="font-bold text-xl text-gray-800">Campus Map</h2>
          <p className="text-xs text-gray-500 mt-1">UiTM Perlis Arau Campus</p>
        </div>
        <div className="bg-green-50 p-2 rounded-xl border border-green-100">
           <MapIcon className="w-6 h-6 text-green-600" />
        </div>
      </div>
      
      {/* Scrollable Main Content */}
      <div className="flex-1 overflow-y-auto pb-6">
        
        {/* Abstract Stylized Node Map instead of fake street map */}
        <div className="h-56 bg-gray-900 relative overflow-hidden flex-shrink-0">
          {/* Subtle Grid */}
          <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)', backgroundSize: '30px 30px' }}></div>
          
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 400 250">
            {/* Base Paths (Grey) */}
            <path d="M 50 200 L 120 150 L 250 150 L 320 80" fill="none" stroke="#374151" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M 120 150 L 150 70 L 250 150" fill="none" stroke="#374151" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/>
            
            {/* Active Route Path (Animated Glow) */}
            {routeActive && (
              <path d="M 50 200 L 120 150 L 250 150" fill="none" stroke="#4ade80" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" className="animate-[dash_2s_linear_infinite]" strokeDasharray="10 10"/>
            )}
          </svg>

          {/* Node Markers */}
          {/* Start: Kolej Alpha */}
          <div className="absolute top-[190px] left-[40px] flex flex-col items-center">
             <div className={`w-5 h-5 rounded-full border-4 shadow-lg ${routeActive ? 'bg-white border-green-500' : 'bg-gray-700 border-gray-600'}`}></div>
             <span className="text-[8px] text-white font-bold mt-1 bg-black/50 px-1.5 py-0.5 rounded">Kolej Alpha</span>
          </div>

          {/* Node: Pusat Pelajar (Bin) */}
          <div className="absolute top-[140px] left-[110px] flex flex-col items-center">
             <div className={`w-6 h-6 rounded-full border-4 shadow-[0_0_15px_rgba(74,222,128,0.5)] flex items-center justify-center ${routeActive ? 'bg-green-500 border-white' : 'bg-green-900 border-green-700'}`}>
               <Leaf className="w-3 h-3 text-white" />
             </div>
             <span className="text-[8px] text-green-300 font-bold mt-1 bg-black/50 px-1.5 py-0.5 rounded">Pusat Pelajar Bin</span>
          </div>

          {/* Destination: FSKM */}
          <div className="absolute top-[140px] left-[240px] flex flex-col items-center">
             <div className={`w-5 h-5 rounded-full border-4 shadow-lg ${routeActive ? 'bg-blue-500 border-white' : 'bg-gray-700 border-gray-600'}`}></div>
             <span className="text-[8px] text-white font-bold mt-1 bg-black/50 px-1.5 py-0.5 rounded">FSKM Block</span>
          </div>
          
          {/* Other Nodes */}
          <div className="absolute top-[60px] left-[140px] flex flex-col items-center opacity-60">
             <div className="w-4 h-4 rounded-full border-2 bg-gray-700 border-gray-600"></div>
          </div>
          <div className="absolute top-[70px] left-[310px] flex flex-col items-center opacity-60">
             <div className="w-4 h-4 rounded-full border-2 bg-gray-700 border-gray-600"></div>
          </div>
        </div>

        <div className="p-5">
          {/* Feature: Smart Route Gamification (Innovation) */}
          <div className="bg-white border border-gray-200 rounded-2xl mb-6 shadow-sm overflow-hidden">
            <div className="bg-green-600 p-4 text-white">
              <h3 className="font-bold text-sm flex items-center gap-2">
                <Navigation className="w-4 h-4" /> Smart Commute Drop-off
              </h3>
              <p className="text-[11px] text-green-100 mt-1 leading-relaxed">Don't go out of your way. Let us find the nearest recycling bin directly on your path to class.</p>
            </div>

            <div className="p-4">
              {!routeActive ? (
                <form onSubmit={handleGenerateRoute} className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                      <Footprints className="w-4 h-4 text-gray-500" />
                    </div>
                    <div className="flex-1">
                      <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Starting Point</label>
                      <select 
                        value={startLoc} 
                        onChange={(e) => setStartLoc(e.target.value)} 
                        className="w-full text-sm font-medium bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 focus:outline-none focus:border-green-500 appearance-none"
                      >
                        {locations.map(loc => <option key={loc}>{loc}</option>)}
                      </select>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center shrink-0 border border-blue-100">
                      <MapPin className="w-4 h-4 text-blue-500" />
                    </div>
                    <div className="flex-1">
                      <label className="text-[9px] font-bold text-gray-400 uppercase tracking-widest block mb-1">Destination</label>
                      <select 
                        value={endLoc} 
                        onChange={(e) => setEndLoc(e.target.value)} 
                        className="w-full text-sm font-medium bg-gray-50 border border-gray-200 rounded-lg px-3 py-2.5 focus:outline-none focus:border-blue-400 appearance-none"
                      >
                        {locations.map(loc => <option key={loc}>{loc}</option>)}
                      </select>
                    </div>
                  </div>
                  
                  <button type="submit" className="w-full bg-gray-900 text-white font-bold text-sm py-3.5 rounded-xl shadow-md hover:bg-gray-800 transition-colors mt-2 flex items-center justify-center gap-2">
                    <Route className="w-4 h-4" /> Generate Route
                  </button>
                </form>
              ) : (
                <div className="animate-fade-in">
                  <div className="flex justify-between items-center mb-4 pb-4 border-b border-gray-100">
                    <div>
                      <h4 className="font-bold text-gray-800 text-sm">Suggested Route</h4>
                      <p className="text-[11px] text-gray-500 flex items-center gap-1 mt-0.5"><Footprints className="w-3 h-3"/> 8 mins total walk</p>
                    </div>
                    <div className="bg-green-50 text-green-700 px-3 py-1.5 rounded-lg border border-green-100 text-center">
                      <p className="text-[9px] font-bold uppercase tracking-wider">CO2 Saved</p>
                      <p className="font-bold text-sm">0.2 kg</p>
                    </div>
                  </div>

                  {/* Step-by-step Timeline UI */}
                  <div className="relative pl-4 space-y-6 pb-2">
                    {/* Line connecting steps */}
                    <div className="absolute left-[23px] top-2 bottom-4 w-0.5 bg-gray-200"></div>
                    
                    {/* Step 1: Start */}
                    <div className="flex gap-4 items-start relative z-10">
                      <div className="w-4 h-4 rounded-full bg-gray-800 border-2 border-white shadow-sm mt-0.5 shrink-0"></div>
                      <div>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wide">Start</p>
                        <p className="font-semibold text-sm text-gray-800">{startLoc}</p>
                      </div>
                    </div>

                    {/* Step 2: Bin Dropoff */}
                    <div className="flex gap-4 items-start relative z-10">
                      <div className="w-6 h-6 -ml-1 rounded-full bg-green-500 border-2 border-white shadow-md flex items-center justify-center shrink-0 mt-0.5">
                        <Leaf className="w-3 h-3 text-white" />
                      </div>
                      <div className="bg-green-50 border border-green-100 rounded-xl p-3 w-full">
                        <p className="text-[10px] text-green-600 font-bold uppercase tracking-wide mb-1 flex items-center gap-1">
                          <Check className="w-3 h-3"/> Drop-off Point (+10 pts)
                        </p>
                        <p className="font-bold text-sm text-gray-800">Pusat Pelajar Bin</p>
                        <p className="text-[11px] text-gray-500 mt-1">Accepts All Waste • 60% Capacity</p>
                      </div>
                    </div>

                    {/* Step 3: End */}
                    <div className="flex gap-4 items-start relative z-10">
                      <div className="w-4 h-4 rounded-full bg-blue-500 border-2 border-white shadow-sm mt-0.5 shrink-0"></div>
                      <div>
                        <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wide">Destination</p>
                        <p className="font-semibold text-sm text-gray-800">{endLoc}</p>
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => setRouteActive(false)} 
                    className="w-full text-xs text-gray-500 font-bold mt-4 py-2 hover:bg-gray-50 rounded-lg transition-colors border border-gray-100"
                  >
                    Plan Another Route
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Quick Bin List */}
          <h3 className="font-bold text-gray-800 mb-3 flex items-center gap-2 text-sm px-1 mt-6">
            <AlertCircle className="w-4 h-4 text-gray-400" /> All Locations Status
          </h3>
          
          <div className="space-y-3">
            {bins.map((bin, idx) => (
              <div key={idx} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                <div className={`w-12 h-12 rounded-full flex flex-col items-center justify-center shrink-0 border-2 ${
                  bin.capacity > 80 ? 'border-red-100 bg-red-50 text-red-600' : 
                  bin.capacity > 50 ? 'border-yellow-100 bg-yellow-50 text-yellow-600' : 'border-green-100 bg-green-50 text-green-600'
                }`}>
                  <span className="font-bold text-sm">{bin.capacity}%</span>
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-800 text-sm">{bin.name}</h4>
                  <p className="text-[10px] text-gray-400 flex items-center gap-1 mt-1">
                    <MapPin className="w-3 h-3" /> {bin.location}
                  </p>
                  <p className="text-[10px] font-medium text-gray-500 mt-1">Accepts: {bin.type}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function PickupScreen({ showToast }: { showToast: ShowToast }) {
  const [isScheduled, setIsScheduled] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsScheduled(true);
    showToast('Pickup requested successfully!');
    setTimeout(() => setIsScheduled(false), 4000);
  };

  if (isScheduled) {
    return (
      <div className="h-full flex flex-col justify-center items-center p-6 bg-gray-50 text-center animate-fade-in">
        <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-6">
          <Truck className="w-12 h-12 text-green-600" />
        </div>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Pickup Scheduled!</h2>
        <p className="text-gray-500 text-sm mb-8">Your doorstep collection has been confirmed.</p>
        <div className="bg-white border border-gray-100 w-full p-4 rounded-xl shadow-sm text-left">
          <p className="text-xs text-gray-400 mb-1">Details</p>
          <p className="font-semibold text-gray-800 text-sm mb-1">Tomorrow, 10:00 AM</p>
          <p className="text-sm text-gray-600">Kolej Alpha, Block A, Room 102</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-5 pb-8">
      <div className="bg-green-50 text-green-800 p-4 rounded-2xl mb-6 flex items-start gap-3 border border-green-100">
        <div className="bg-green-200 p-2 rounded-full shrink-0">
          <Info className="w-5 h-5 text-green-700" />
        </div>
        <div>
          <h3 className="font-bold text-sm">Bulk Collection Service</h3>
          <p className="text-xs mt-1 text-green-700/80 leading-relaxed">Have too much to carry? Schedule a pickup directly from your hostel or office within UiTM Perlis.</p>
        </div>
      </div>

      <h2 className="text-xl font-bold text-gray-800 mb-4 px-1">Schedule Pickup</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 space-y-5">
          <div>
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-2 block">Item Category</label>
            <select className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 appearance-none font-medium">
              <option>Glass Bottles</option>
              <option>Plastic (PET/HDPE)</option>
              <option>Cardboard & Paper</option>
              <option>E-Waste</option>
            </select>
          </div>
          
          <div>
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-2 block">Quantity (Items / Bags)</label>
            <input type="number" defaultValue="10" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 font-medium" />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-2 block">Date</label>
              <input type="date" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-3 text-sm focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 font-medium text-gray-600" />
            </div>
            <div>
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-2 block">Time</label>
              <input type="time" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-3 py-3 text-sm focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 font-medium text-gray-600" />
            </div>
          </div>

          <div>
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-2 block">Location within UiTM</label>
            <input type="text" placeholder="e.g. Kolej Alpha, Block A, Room 102" className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 font-medium placeholder-gray-400" />
          </div>
          
          <div>
            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-2 block">Instructions (Optional)</label>
            <textarea placeholder="Where should we wait? Any gate code?" rows={2} className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-green-500 focus:ring-2 focus:ring-green-100 resize-none font-medium placeholder-gray-400"></textarea>
          </div>
        </div>

        <button type="submit" className="w-full bg-green-600 text-white rounded-xl py-4 font-bold shadow-md shadow-green-200 hover:bg-green-700 active:scale-95 transition-all text-sm uppercase tracking-wider mt-4">
          Confirm Pickup
        </button>
      </form>

      {/* Upcoming Collections Section */}
      <div className="mt-8">
        <h3 className="font-bold text-gray-800 mb-4 px-1">Upcoming Collections</h3>
        <div className="space-y-3">
          
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-green-50 p-2.5 rounded-xl border border-green-100">
                <Truck className="w-5 h-5 text-green-600" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-gray-800">Glass Collection</h4>
                <p className="text-[10px] text-gray-400 mt-0.5">JUL 28, 2026 • 10:58 AM</p>
              </div>
            </div>
            <span className="bg-blue-50 text-blue-600 border border-blue-100 text-[9px] font-bold px-2 py-1 rounded-md uppercase tracking-wide">
              Scheduled
            </span>
          </div>
          
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between opacity-60">
            <div className="flex items-center gap-3">
              <div className="bg-gray-50 p-2.5 rounded-xl border border-gray-200">
                <CheckCircle className="w-5 h-5 text-gray-400" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-gray-500">Plastic & Paper</h4>
                <p className="text-[10px] text-gray-400 mt-0.5">JUL 15, 2026 • 03:45 PM</p>
              </div>
            </div>
            <span className="bg-gray-100 text-gray-500 border border-gray-200 text-[9px] font-bold px-2 py-1 rounded-md uppercase tracking-wide">
              Completed
            </span>
          </div>

        </div>
      </div>
    </div>
  );
}

function RewardsScreen({ points, setPoints, merits, setMerits, showToast }: {
  points: number;
  setPoints: Dispatch<SetStateAction<number>>;
  merits: number;
  setMerits: Dispatch<SetStateAction<number>>;
  showToast: ShowToast;
}) {
  const [activeModal, setActiveModal] = useState<Reward | null>(null); // stores the reward being redeemed
  const [modalState, setModalState] = useState('confirm'); // confirm, loading, success

  // Innovation: Categorizing reward redemption types for advanced interactions
  const rewards: Reward[] = [
    { id: 1, title: 'Mixue RM5 Voucher', desc: 'Direct inject to Mixue App Wallet', cost: 200, icon: '🍦', category: 'Food', type: 'wallet', brandColor: 'bg-red-500' },
    { id: 2, title: 'Campus Coffee', desc: 'Free standard iced coffee', cost: 300, icon: '☕', category: 'Food', type: 'qr' },
    { id: 3, title: 'Eco Water Bottle', desc: 'Reusable stainless steel bottle', cost: 1500, icon: '🚰', category: 'Merch', type: 'physical' },
    { id: 4, title: 'Library Late Fee Waiver', desc: 'Waive up to RM10 in late fees', cost: 500, icon: '📚', category: 'Services', type: 'digital' },
  ];

  const handleConvertMerit = () => {
    if (points >= 500) {
      setPoints(p => p - 500);
      setMerits(m => m + 0.5);
      showToast('Successfully converted 500 Pts to 0.5 Merits!');
    } else {
      showToast('Not enough points to convert.');
    }
  };

  const openRedeemModal = (reward: Reward) => {
    if (points >= reward.cost) {
      setActiveModal(reward);
      setModalState('confirm');
    } else {
      showToast('Not enough points to redeem this item.');
    }
  };

  const processRedemption = () => {
    setModalState('loading');
    setTimeout(() => {
      setPoints(p => p - (activeModal?.cost ?? 0));
      setModalState('success');
    }, 2500);
  };

  return (
    <div className="p-5 pb-8 min-h-full relative">
      <h2 className="text-xl font-bold text-gray-800 mb-1">Reward Hub</h2>
      <p className="text-xs text-gray-500 mb-6">Turn your recycling efforts into rewards or university merits.</p>
      
      {/* Enhanced Points & Merit Section */}
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 mb-6 overflow-hidden">
        <div className="p-5 flex justify-between items-center border-b border-gray-50">
          <div>
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Available Points</p>
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-yellow-400 fill-current" />
              <span className="text-3xl font-bold text-gray-800">{points.toLocaleString()}</span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">Student Merits</p>
            <div className="flex items-center justify-end gap-1">
              <Trophy className="w-4 h-4 text-blue-500" />
              <span className="text-2xl font-bold text-gray-800">{merits.toFixed(1)}</span>
            </div>
          </div>
        </div>
        
        {/* Merit Conversion Action Area */}
        <div className="bg-blue-50/50 p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-blue-100 p-2 rounded-full text-blue-600 shrink-0">
              <ArrowRightLeft className="w-4 h-4" />
            </div>
            <div>
              <p className="text-xs font-bold text-gray-800">Convert to Merit</p>
              <p className="text-[10px] text-gray-500 font-medium">Rate: 500 pts = 0.5 merits</p>
            </div>
          </div>
          <button 
            onClick={handleConvertMerit}
            className={`text-xs font-bold px-4 py-2 rounded-xl transition-all shadow-sm ${points >= 500 ? 'bg-blue-600 text-white hover:bg-blue-700 active:scale-95' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
          >
            Convert 500 Pts
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-hide">
        {['All', 'Food & Drink', 'Merchandise', 'Services'].map((tab, i) => (
          <button key={i} className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-colors ${i === 0 ? 'bg-green-600 text-white shadow-sm' : 'bg-white text-gray-500 border border-gray-200'}`}>
            {tab}
          </button>
        ))}
      </div>

      {/* Rewards List */}
      <div className="space-y-4">
        {rewards.map((reward) => (
          <div key={reward.id} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4 relative overflow-hidden group hover:border-green-300 transition-colors cursor-pointer">
            
            {/* Innovative Tagging */}
            {reward.type === 'wallet' && (
              <div className="absolute top-0 right-0 bg-red-50 text-red-600 text-[8px] font-bold px-2 py-1 rounded-bl-lg flex items-center gap-1 border-b border-l border-red-100">
                <SmartphoneNfc className="w-3 h-3" /> DIRECT TO APP
              </div>
            )}
            {reward.type === 'qr' && (
              <div className="absolute top-0 right-0 bg-purple-50 text-purple-600 text-[8px] font-bold px-2 py-1 rounded-bl-lg flex items-center gap-1 border-b border-l border-purple-100">
                <QrCode className="w-3 h-3" /> SECURE QR
              </div>
            )}

            <div className="w-14 h-14 bg-green-50 rounded-xl flex items-center justify-center text-2xl shrink-0 border border-green-100">
              {reward.icon}
            </div>
            <div className="flex-1 pt-1">
              <p className="text-[10px] font-bold text-green-600 uppercase tracking-wider mb-0.5">{reward.category}</p>
              <h4 className="font-bold text-sm text-gray-800 leading-tight">{reward.title}</h4>
              <p className="text-[11px] text-gray-500 mt-0.5 line-clamp-1">{reward.desc}</p>
            </div>
            <div className="flex flex-col items-end gap-2 shrink-0">
              <span className="font-bold text-sm flex items-center gap-1 text-gray-700">
                {reward.cost} <Star className="w-3 h-3 text-yellow-400 fill-current" />
              </span>
              <button 
                onClick={() => openRedeemModal(reward)}
                className={`text-[10px] uppercase tracking-wider font-bold px-4 py-1.5 rounded-lg transition-colors ${points >= reward.cost ? 'bg-green-600 text-white hover:bg-green-700 shadow-sm' : 'bg-gray-100 text-gray-400 cursor-not-allowed'}`}
              >
                Redeem
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Advanced Redemption Modal */}
      {activeModal && (
        <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-[2rem] p-6 shadow-2xl relative overflow-hidden animate-fade-in-down">
            
            {/* Close button */}
            {modalState !== 'loading' && (
              <button onClick={() => setActiveModal(null)} className="absolute top-4 right-4 w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-200">
                ✕
              </button>
            )}

            {/* Modal Flow: Wallet Injection (Mixue Innovation) */}
            {activeModal.type === 'wallet' && (
              <div className="text-center pt-2">
                {modalState === 'confirm' && (
                  <>
                    <div className="w-20 h-20 bg-red-50 rounded-full mx-auto flex items-center justify-center mb-4">
                      <Wallet className="w-10 h-10 text-red-500" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-800 mb-2">App Integration</h3>
                    <p className="text-sm text-gray-500 mb-6 leading-relaxed">
                      Link your UniID to securely transfer this RM5 voucher directly into your Mixue App Wallet. No manual codes needed.
                    </p>
                    <button onClick={processRedemption} className="w-full bg-red-500 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-red-200 active:scale-95 transition-all">
                      <SmartphoneNfc className="w-5 h-5" /> Inject to Mixue Wallet
                    </button>
                  </>
                )}
                {modalState === 'loading' && (
                  <div className="py-8">
                    <RefreshCw className="w-12 h-12 text-red-500 animate-spin mx-auto mb-4" />
                    <p className="font-bold text-gray-800">Connecting to Mixue...</p>
                    <p className="text-xs text-gray-500 mt-1">Authenticating UniID token</p>
                  </div>
                )}
                {modalState === 'success' && (
                  <div className="py-4 animate-fade-in">
                    <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                    <h3 className="text-xl font-bold text-gray-800 mb-2">Injection Complete!</h3>
                    <p className="text-sm text-gray-500 mb-6">Your RM5 voucher is now available inside your Mixue app.</p>
                    <button onClick={() => setActiveModal(null)} className="w-full bg-gray-100 text-gray-800 font-bold py-3.5 rounded-xl hover:bg-gray-200 active:scale-95 transition-all">
                      Done
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Modal Flow: Dynamic Secure QR (On-Campus Coffee Innovation) */}
            {activeModal.type === 'qr' && (
              <div className="text-center pt-2">
                {modalState === 'confirm' && (
                  <>
                    <div className="w-20 h-20 bg-purple-50 rounded-full mx-auto flex items-center justify-center mb-4">
                      <QrCode className="w-10 h-10 text-purple-600" />
                    </div>
                    <h3 className="text-lg font-bold text-gray-800 mb-2">Generate Secure Pass</h3>
                    <p className="text-sm text-gray-500 mb-6 leading-relaxed">
                      This will generate a time-limited dynamic QR code. Only generate this when you are at the cafe counter.
                    </p>
                    <button onClick={processRedemption} className="w-full bg-purple-600 text-white font-bold py-3.5 rounded-xl flex items-center justify-center gap-2 shadow-lg shadow-purple-200 active:scale-95 transition-all">
                      Generate QR Code
                    </button>
                  </>
                )}
                {modalState === 'loading' && (
                  <div className="py-8">
                    <RefreshCw className="w-12 h-12 text-purple-600 animate-spin mx-auto mb-4" />
                    <p className="font-bold text-gray-800">Encrypting Pass...</p>
                  </div>
                )}
                {modalState === 'success' && (
                  <div className="py-2 animate-fade-in">
                    <p className="text-[10px] font-bold text-red-500 uppercase tracking-widest mb-2 animate-pulse">Expires in 04:59</p>
                    <div className="w-48 h-48 bg-white border-4 border-gray-100 mx-auto mb-4 p-2 rounded-xl relative">
                       {/* Mock Animated QR representing a secure dynamic code */}
                       <div className="w-full h-full bg-[url('https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg')] bg-contain bg-no-repeat bg-center opacity-80"></div>
                       <div className="absolute inset-0 bg-gradient-to-b from-transparent via-purple-400/20 to-transparent w-full h-[20%] animate-[scan_2s_ease-in-out_infinite]"></div>
                    </div>
                    <h3 className="text-sm font-bold text-gray-800 mb-1">Campus Coffee Redemption</h3>
                    <p className="text-xs text-gray-500 mb-6">Show this dynamic screen to the barista.</p>
                    <button onClick={() => setActiveModal(null)} className="w-full bg-gray-100 text-gray-800 font-bold py-3.5 rounded-xl hover:bg-gray-200 active:scale-95 transition-all">
                      Close
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Standard Redemptions (Fallback) */}
            {['physical', 'digital'].includes(activeModal.type) && (
              <div className="text-center pt-2">
                 {modalState === 'confirm' && (
                   <>
                     <div className="text-4xl mb-4">{activeModal.icon}</div>
                     <h3 className="text-lg font-bold text-gray-800 mb-2">Redeem {activeModal.title}?</h3>
                     <p className="text-sm text-gray-500 mb-6">This will deduct {activeModal.cost} points from your balance.</p>
                     <button onClick={processRedemption} className="w-full bg-green-600 text-white font-bold py-3.5 rounded-xl shadow-lg shadow-green-200 active:scale-95 transition-all">
                       Confirm Redemption
                     </button>
                   </>
                 )}
                 {modalState === 'loading' && (
                   <div className="py-8">
                     <RefreshCw className="w-12 h-12 text-green-600 animate-spin mx-auto mb-4" />
                   </div>
                 )}
                 {modalState === 'success' && (
                   <div className="py-4 animate-fade-in">
                     <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
                     <h3 className="text-xl font-bold text-gray-800 mb-2">Success!</h3>
                     <p className="text-sm text-gray-500 mb-6">Check your registered email for the claim instructions.</p>
                     <button onClick={() => setActiveModal(null)} className="w-full bg-gray-100 text-gray-800 font-bold py-3.5 rounded-xl active:scale-95 transition-all">
                       Awesome
                     </button>
                   </div>
                 )}
              </div>
            )}

          </div>
        </div>
      )}
    </div>
  );
}

function ProfileScreen({ points, onLogout }: { points: number; onLogout: () => void }) {
  return (
    <div className="p-5 pb-8">
      {/* Header Profile */}
      <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 text-center mb-6 mt-4 relative">
        <button className="absolute top-4 right-4 text-gray-400 hover:text-gray-600">
           <User className="w-5 h-5" />
        </button>
        <div className="w-20 h-20 bg-gray-100 rounded-full mx-auto mb-3 border-4 border-green-50 flex items-center justify-center overflow-hidden">
          <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=Muhamad&backgroundColor=b6e3f4" alt="Profile" className="w-full h-full object-cover" />
        </div>
        <h2 className="text-xl font-bold text-gray-800">Muhamad Azman</h2>
        <p className="text-xs text-gray-500 mb-4 font-medium">Faculty of Computer Science • UiTM Perlis</p>
        
        <div className="flex justify-center gap-8 border-t border-gray-100 pt-4">
          <div>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wide">TOTAL POINTS</p>
            <p className="font-bold text-lg text-gray-800 flex items-center justify-center gap-1 mt-1">
              {points.toLocaleString()} <Star className="w-4 h-4 text-yellow-400 fill-current" />
            </p>
          </div>
          <div className="w-px bg-gray-100"></div>
          <div>
            <p className="text-[10px] text-gray-400 font-bold uppercase tracking-wide">CAMPUS RANK</p>
            <p className="font-bold text-lg text-gray-800 flex items-center justify-center gap-1 mt-1">
              #12 <Trophy className="w-4 h-4 text-yellow-500" />
            </p>
          </div>
        </div>
      </div>

      {/* Leaderboard Snippet */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-5 mb-6">
        <div className="flex justify-between items-center mb-4 px-1">
          <h3 className="font-bold text-gray-800 text-sm">Top Contributors</h3>
          <button className="text-xs text-green-600 font-bold">VIEW ALL</button>
        </div>
        <div className="space-y-3">
          {[
            { rank: 1, name: 'Azman', pts: 2450 },
            { rank: 2, name: 'Nurul', pts: 2120 },
            { rank: 3, name: 'Firdaus', pts: 1890 },
          ].map((user, i) => (
            <div key={i} className="flex items-center justify-between p-2 rounded-xl hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <span className={`w-6 text-center font-bold text-sm ${i===0 ? 'text-yellow-500' : i===1 ? 'text-gray-400' : i===2 ? 'text-amber-600' : 'text-gray-500'}`}>
                  {user.rank}
                </span>
                <div className="w-8 h-8 bg-gray-200 rounded-full overflow-hidden border border-gray-100">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${user.name}`} alt={user.name} />
                </div>
                <span className="font-medium text-sm text-gray-700">{user.name}</span>
              </div>
              <span className="text-sm font-bold text-gray-800 flex items-center gap-1">
                {user.pts} <Star className="w-3 h-3 text-yellow-400 fill-current" />
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Settings Options */}
      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-6">
        <button className="w-full flex items-center justify-between p-4 border-b border-gray-50 hover:bg-gray-50 transition-colors">
          <div className="flex items-center gap-3 text-gray-700 text-sm font-semibold">
            <div className="p-1.5 bg-gray-100 rounded-lg"><User className="w-4 h-4 text-gray-500" /></div> Account Settings
          </div>
          <ChevronRight className="w-4 h-4 text-gray-300" />
        </button>
        <button className="w-full flex items-center justify-between p-4 hover:bg-gray-50 transition-colors">
          <div className="flex items-center gap-3 text-gray-700 text-sm font-semibold">
             <div className="p-1.5 bg-gray-100 rounded-lg"><AlertCircle className="w-4 h-4 text-gray-500" /></div> Help & Support
          </div>
          <ChevronRight className="w-4 h-4 text-gray-300" />
        </button>
      </div>

      <button 
        onClick={onLogout}
        className="w-full py-4 text-sm font-bold text-red-500 bg-red-50 rounded-2xl flex items-center justify-center gap-2 hover:bg-red-100 transition-colors border border-red-100 active:scale-95"
      >
        <LogOut className="w-4 h-4" /> SIGN OUT
      </button>
    </div>
  );
}

// --- NAVIGATION COMPONENT ---

function BottomNav({ currentTab, setCurrentTab }: { currentTab: string; setCurrentTab: SetTab }) {
  const tabs = [
    { id: 'home', icon: Home, label: 'HOME' },
    { id: 'scan', icon: ScanLine, label: 'SCAN' },
    { id: 'map', icon: MapIcon, label: 'MAPS' },
    { id: 'pickup', icon: Truck, label: 'PICKUP' },
    { id: 'rewards', icon: Gift, label: 'REWARDS' },
    { id: 'profile', icon: User, label: 'PROFILE' }
  ];

  return (
    <div className="absolute bottom-0 w-full bg-white border-t border-gray-200 px-2 py-3 pb-safe flex justify-between items-center shadow-[0_-4px_20px_-10px_rgba(0,0,0,0.1)] z-50">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = currentTab === tab.id;
        return (
          <button
            key={tab.id}
            onClick={() => setCurrentTab(tab.id)}
            className={`flex flex-col items-center justify-center w-full min-w-0 transition-all duration-200 ${isActive ? 'text-green-600 scale-110' : 'text-gray-400 hover:text-gray-500'}`}
          >
            <div className={`p-1.5 rounded-xl ${isActive ? 'bg-green-50 text-green-600' : ''}`}>
              <Icon className="w-5 h-5 sm:w-6 sm:h-6" strokeWidth={isActive ? 2.5 : 2} />
            </div>
            <span className={`text-[8px] sm:text-[9px] font-bold mt-0.5 tracking-wide ${isActive ? 'text-green-600' : 'text-gray-400'}`}>
              {tab.label}
            </span>
          </button>
        );
      })}
    </div>
  );
}

// Global styles injected for custom animations
const styleSheet = document.createElement("style");
styleSheet.innerText = `
  @keyframes scan {
    0% { transform: translateY(-120px); opacity: 0; }
    10% { opacity: 1; }
    90% { opacity: 1; }
    100% { transform: translateY(120px); opacity: 0; }
  }
  @keyframes fade-in {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  @keyframes fade-in-down {
    from { opacity: 0; transform: translate(-50%, -20px); }
    to { opacity: 1; transform: translate(-50%, 0); }
  }
  @keyframes dash {
    to {
      stroke-dashoffset: -20;
    }
  }
  .animate-fade-in {
    animation: fade-in 0.3s ease-out forwards;
  }
  .animate-fade-in-down {
    animation: fade-in-down 0.3s cubic-bezier(0.16, 1, 0.3, 1) forwards;
  }
  .pb-safe {
    padding-bottom: env(safe-area-inset-bottom, 1rem);
  }
  .scrollbar-hide::-webkit-scrollbar {
    display: none;
  }
  .scrollbar-hide {
    -ms-overflow-style: none;
    scrollbar-width: none;
  }
`;
document.head.appendChild(styleSheet);