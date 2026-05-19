import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Video, 
  CalendarCheck, 
  Wallet, 
  TrendingUp, 
  Plus, 
  Eye, 
  Heart,
  MessageCircle,
  MoreVertical,
  Star
} from 'lucide-react';
import './LawyerDashboard.css';

const LawyerDashboard = () => {
  const navigate = useNavigate();

  // Mock Data
  const stats = [
    { id: 2, label: 'المواعيد القادمة', value: '4', icon: <CalendarCheck size={20} />, color: '#0369a1' },
    { id: 3, label: 'أرباح الشهر', value: '4,500 د.م', icon: <Wallet size={20} />, color: '#16a34a' },
    { id: 4, label: 'تقييم الحساب', value: '4.9/5', icon: <Star size={20} />, color: '#d97706' },
  ];

  const recentMessages = [
    { id: 1, name: 'محمد أمين', lastMsg: 'شكرا جزيلا أستاذ على النصيحة', time: '14:20', unread: 0 },
    { id: 2, name: 'سارة العلمي', lastMsg: 'هل يمكننا تأجيل الموعد؟', time: 'أمس', unread: 2 },
    { id: 3, name: 'ياسين بنعلي', lastMsg: 'أرسلت لك الملفات المطلوبة', time: 'الأربعاء', unread: 0 },
  ];

  const appointments = [
    { id: 1, clientName: 'محمد أمين', type: 'استشارة قانون العمل', date: 'اليوم، 14:00', status: 'مؤكد', statusType: 'success' },
    { id: 2, clientName: 'سارة العلمي', type: 'تأسيس شركة SARL', date: 'غداً، 11:00', status: 'قيد الانتظار', statusType: 'warning' },
    { id: 3, clientName: 'ياسين بنعلي', type: 'استشارة عقارية', date: 'الخميس، 16:30', status: 'مؤكد', statusType: 'success' },
  ];

  return (
    <div className="lawyer-db-wrapper" dir="rtl">
      
      {/* Header Area */}
      <header className="ldb-header animate-fade-in">
        <div className="ldb-welcome">
          <h1>مرحباً، <span className="text-primary">ذ. عمر الحسيني</span> 👋</h1>
          <p>إليك ملخص أداء مكتبك ومواعيدك اليوم.</p>
        </div>
      </header>

      {/* Stats Section */}
      <section className="ldb-stats-section animate-slide-up">
        {stats.map(stat => (
          <div key={stat.id} className="ldb-stat-card">
            <div className="stat-card-top">
              <div className="stat-icon-wrapper" style={{ backgroundColor: `${stat.color}15`, color: stat.color }}>
                {stat.icon}
              </div>
              <div className="stat-trend"><TrendingUp size={12} /> +8%</div>
            </div>
            <div className="stat-card-body">
              <h3 className="stat-val">{stat.value}</h3>
              <p className="stat-name">{stat.label}</p>
            </div>
          </div>
        ))}
      </section>

      {/* Main Grid */}
      <div className="ldb-main-grid animate-slide-up-delay">
        
        {/* Recent Messages */}
        <div className="ldb-card animate-slide-up">
          <div className="ldb-card-header">
            <div>
              <h3>الرسائل الأخيرة</h3>
              <p>تواصل مع العملاء الذين استفسروا عن خدماتك</p>
            </div>
          </div>
          <div className="ldb-video-list">
            {recentMessages.map((msg) => (
              <div key={msg.id} className="ldb-video-item" style={{ cursor: 'pointer' }} onClick={() => navigate('/lawyer-messages')}>
                <div className="item-avatar" style={{ width: '44px', height: '44px', fontSize: '16px', borderRadius: '12px' }}>
                  {msg.name.charAt(0)}
                </div>
                <div className="video-info" style={{ marginRight: '12px' }}>
                   <h4 style={{ fontSize: '15px', marginBottom: '4px' }}>{msg.name}</h4>
                   <span className="video-date" style={{ fontSize: '12px', fontWeight: '500' }}>{msg.lastMsg}</span>
                </div>
                <div className="video-metrics" style={{ minWidth: '70px', alignItems: 'flex-end', justifyContent: 'center' }}>
                   <span className="video-date" style={{ fontSize: '11px' }}>{msg.time}</span>
                   {msg.unread > 0 && (
                     <span style={{ 
                       background: '#ef4444', 
                       color: 'white', 
                       fontSize: '10px', 
                       fontWeight: '800', 
                       padding: '2px 6px', 
                       borderRadius: '20px', 
                       marginTop: '4px' 
                     }}>
                       {msg.unread}
                     </span>
                   )}
                </div>
              </div>
            ))}
          </div>
          <button className="ldb-view-all" onClick={() => navigate('/lawyer-messages')}>عرض جميع الرسائل</button>
        </div>

        {/* Upcoming Appointments */}
        <div className="ldb-card animate-slide-up">
          <div className="ldb-card-header">
            <div>
              <h3>المواعيد القادمة</h3>
              <p>جدول الاستشارات مع العملاء</p>
            </div>
          </div>
          <div className="ldb-list">
            {appointments.map(app => (
              <div key={app.id} className="ldb-list-item">
                <div className="item-main">
                   <div className="item-avatar">{app.clientName.charAt(0)}</div>
                   <div className="item-text">
                      <h4>{app.clientName}</h4>
                      <div className="item-meta">
                        <span>{app.type}</span>
                        <span className="meta-dot">•</span>
                        <span>{app.date}</span>
                      </div>
                   </div>
                </div>
                <div className="item-actions">
                  <div className={`status-pill ${app.statusType}`}>{app.status}</div>
                  <button className="join-call-btn" disabled={app.status !== 'مؤكد'}>
                    دخول للمكالمة
                  </button>
                </div>
              </div>
            ))}
          </div>
          <button className="ldb-view-all">جدول المواعيد الكامل</button>
        </div>

      </div>
    </div>
  );
};

export default LawyerDashboard;
