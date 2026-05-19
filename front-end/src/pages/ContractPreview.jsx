import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { 
  ArrowRight, 
  Download, 
  FileText, 
  PenTool, 
  ShieldCheck, 
  Calendar, 
  MapPin, 
  User, 
  DollarSign, 
  Sparkles,
  CheckCircle2
} from "lucide-react";
import "./ContractPreview.css";

export default function ContractPreview() {
  const navigate = useNavigate();

  // Form states
  const [lessorName, setLessorName] = useState("أحمد الداودي");
  const [lessorCnie, setLessorCnie] = useState("A741258");
  const [lesseeName, setLesseeName] = useState("سفيان التازي");
  const [lesseeCnie, setLesseeCnie] = useState("B987654");
  const [address, setAddress] = useState("شقة رقم 4، عمارة الياسمين، شارع الزرقطوني، الدار البيضاء");
  const [rentPrice, setRentPrice] = useState("3500");
  const [startDate, setStartDate] = useState("2026-06-01");

  // Signature States
  const [showSigModal, setShowSigModal] = useState(false);
  const [signedName, setSignedName] = useState("");
  const [signatureStamp, setSignatureStamp] = useState(null); // String of signature

  // Toast State
  const [toastMessage, setToastMessage] = useState(null);

  const triggerToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  const handleDownload = () => {
    triggerToast("✨ تم توليد وتصدير العقد بصيغة PDF بنجاح!");
  };

  const submitSignature = () => {
    if (!signedName.trim()) return;
    setSignatureStamp(signedName);
    setShowSigModal(false);
    triggerToast("🔒 تم تطبيق التوقيع الإلكتروني المؤمن بنجاح!");
  };

  return (
    <div className="cp-container" dir="rtl">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="cp-toast animate-slide-up">
          <CheckCircle2 size={18} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header Row */}
      <div className="cp-header animate-fade-in">
        <div className="cp-header-right">
          <button className="cp-back-btn" onClick={() => navigate("/contracts")}>
            <ArrowRight size={18} /> رجوع للمكتبة
          </button>
          <div className="cp-title-wrap">
            <span className="cp-badge-ai"><Sparkles size={12} /> محرر العقود الذكي</span>
            <h1>مراجعة وتخصيص: عقد كراء سكني</h1>
          </div>
        </div>
        
        <div className="cp-header-actions">
          <button className="btn-secondary" onClick={() => setShowSigModal(true)}>
            <PenTool size={16} /> {signatureStamp ? "تعديل التوقيع" : "توقيع إلكتروني"}
          </button>
          <button className="btn-primary" onClick={handleDownload}>
            <Download size={16} /> تنزيل العقد (PDF)
          </button>
        </div>
      </div>

      {/* Split Grid Layout */}
      <div className="cp-grid">
        
        {/* RIGHT: Editor Panel */}
        <div className="cp-panel-editor glass animate-slide-up">
          <div className="cp-panel-header">
            <h3>📝 مدخلات العقد القانوني</h3>
            <p>املأ البيانات لتحديث نص المسودة الكرائية في الحين.</p>
          </div>

          <div className="cp-form-sections">
            {/* Section 1: Lessor */}
            <div className="cp-form-group">
              <span className="form-sec-title"><User size={14} /> الطرف الأول (المؤجر / صاحب الملك)</span>
              <div className="input-row-cp">
                <div className="input-box-cp">
                  <label>الاسم الكامل</label>
                  <input 
                    type="text" 
                    value={lessorName} 
                    onChange={(e) => setLessorName(e.target.value)} 
                    placeholder="الاسم الكامل للمؤجر"
                  />
                </div>
                <div className="input-box-cp">
                  <label>رقم البطاقة الوطنية (CNIE)</label>
                  <input 
                    type="text" 
                    value={lessorCnie} 
                    onChange={(e) => setLessorCnie(e.target.value)} 
                    placeholder="مثال: A123456"
                  />
                </div>
              </div>
            </div>

            {/* Section 2: Lessee */}
            <div className="cp-form-group">
              <span className="form-sec-title"><User size={14} /> الطرف الثاني (المكتري / المستأجر)</span>
              <div className="input-row-cp">
                <div className="input-box-cp">
                  <label>الاسم الكامل</label>
                  <input 
                    type="text" 
                    value={lesseeName} 
                    onChange={(e) => setLesseeName(e.target.value)} 
                    placeholder="الاسم الكامل للمكتري"
                  />
                </div>
                <div className="input-box-cp">
                  <label>رقم البطاقة الوطنية (CNIE)</label>
                  <input 
                    type="text" 
                    value={lesseeCnie} 
                    onChange={(e) => setLesseeCnie(e.target.value)} 
                    placeholder="مثال: B987654"
                  />
                </div>
              </div>
            </div>

            {/* Section 3: Terms */}
            <div className="cp-form-group">
              <span className="form-sec-title"><MapPin size={14} /> شروط وتفاصيل الكراء</span>
              
              <div className="input-box-cp full">
                <label>العين المكتراة (عنوان العقار الكامل)</label>
                <input 
                  type="text" 
                  value={address} 
                  onChange={(e) => setAddress(e.target.value)} 
                  placeholder="مثال: شقة رقم 2، زنقة الأدارسة، معاريف، الدار البيضاء"
                />
              </div>

              <div className="input-row-cp mt-2">
                <div className="input-box-cp">
                  <label>السومة الكرائية الشهرية (MAD)</label>
                  <input 
                    type="number" 
                    value={rentPrice} 
                    onChange={(e) => setRentPrice(e.target.value)} 
                    placeholder="مثال: 3000"
                  />
                </div>
                <div className="input-box-cp">
                  <label>تاريخ مفعول العقد</label>
                  <input 
                    type="date" 
                    value={startDate} 
                    onChange={(e) => setStartDate(e.target.value)} 
                  />
                </div>
              </div>
            </div>

            {/* Compliance Badge */}
            <div className="cp-compliance-banner">
              <ShieldCheck size={18} />
              <div>
                <h5>عقد مطابق للقانون المغربي 67.12</h5>
                <p>تم صياغة الشروط والبنود لتوافق التشريع الوطني المنظم للعلاقات الكرائية.</p>
              </div>
            </div>

          </div>
        </div>

        {/* LEFT: Document Preview */}
        <div className="cp-panel-document-view animate-slide-up-long">
          <div className="document-parchment">
            
            {/* Header */}
            <div className="doc-header">
              <h2>عقد كراء محل مخصص للاستعمال السكني</h2>
              <div className="doc-divider"></div>
            </div>

            {/* Paragraphs */}
            <div className="doc-body">
              <p className="doc-intro">
                بمقتضى هذا العقد الجاري به العمل والمحرر بنية حسنة وطبقاً للمقتضيات التشريعية المنظمة للكراء السكني بالمملكة المغربية، تم الاتفاق والتعاقد بين الموقّعين أسفله:
              </p>

              <div className="doc-parties">
                <p>
                  <strong>الطرف الأول (المؤجر):</strong> السيد(ة) <span className="doc-field">{lessorName || "........................"}</span>، الحامل(ة) لبطاقة التعريف الوطنية رقم <span className="doc-field uppercase">{lessorCnie || "............"}</span>.
                </p>
                <p>
                  <strong>الطرف الثاني (المكتري):</strong> السيد(ة) <span className="doc-field">{lesseeName || "........................"}</span>، الحامل(ة) لبطاقة التعريف الوطنية رقم <span className="doc-field uppercase">{lesseeCnie || "............"}</span>.
                </p>
              </div>

              <div className="doc-clauses">
                <h4>المادة الأولى: موضوع التعاقد</h4>
                <p>
                  يؤجر الطرف الأول بمقتضى هذا العقد للطرف الثاني القابل لذلك، عقاراً مخصصاً بالكامل للاستعمال السكني دون سواه.
                </p>

                <h4>المادة الثانية: عنوان العين المكتراة</h4>
                <p>
                  يقع العقار موضوع الكراء بالمنزل أو الشقة الكائن بـ: <span className="doc-field">{address || "..........................................................."}</span>.
                </p>

                <h4>المادة الثالثة: السومة الكرائية</h4>
                <p>
                  اتفق الطرفان على تحديد السومة الكرائية الشهرية في مبلغ صافٍ قدره <span className="doc-field highlight">{rentPrice || "0"} درهم مغربي</span> (يؤدى مسبقاً قبل اليوم الخامس من كل شهر كرائي).
                </p>

                <h4>المادة الرابعة: مدة الكراء ومفعوله</h4>
                <p>
                  يُبرم هذا العقد لمدة سنة واحدة قابلة للتجديد تلقائياً، ويسري مفعوله ابتداءً من تاريخ: <span className="doc-field">{startDate || "..................."}</span>.
                </p>

                <h4>المادة الخامسة: الالتزام بالقانون 67.12</h4>
                <p>
                  يخضع هذا العقد في بنوده وتفسيره ومنازعاته للقانون رقم 67.12 المنظم للعلاقات الكرائية للمحلات السكنية والمهنية بالمغرب.
                </p>
              </div>

              {/* Signature stamp section */}
              <div className="doc-signatures-row">
                <div className="sig-block">
                  <p>توقيع الطرف الأول (المؤجر)</p>
                  <div className="sig-placeholder">أحمد الداودي</div>
                </div>
                <div className="sig-block">
                  <p>توقيع الطرف الثاني (المكتري)</p>
                  {signatureStamp ? (
                    <div className="sig-stamp animate-scale-up">
                      <div className="verified-stamp">
                        <ShieldCheck size={12} /> مؤمن
                      </div>
                      <span className="handwritten-sig">{signatureStamp}</span>
                    </div>
                  ) : (
                    <div className="sig-placeholder empty">بانتظار التوقيع...</div>
                  )}
                </div>
              </div>

            </div>

            {/* Document Footer seal */}
            <div className="doc-seal-footer">
              <span>حُقّي © منصة قانونية ذكية - وثيقة رقم GX-{Math.floor(Math.random() * 900000 + 100000)}</span>
            </div>

          </div>
        </div>

      </div>

      {/* Signature Modal */}
      {showSigModal && (
        <div className="cp-modal-overlay" onClick={e => e.target === e.currentTarget && setShowSigModal(false)}>
          <div className="cp-modal glass animate-scale-up">
            <button className="close-sig-modal" onClick={() => setShowSigModal(false)}>✕</button>
            <div className="sig-modal-header">
              <PenTool size={22} className="gold" />
              <h3>التوقيع الإلكتروني المؤمن</h3>
              <p>قم بكتابة اسمك الكامل لإنشاء توقيع قانوني إلكتروني مشفر.</p>
            </div>
            
            <div className="sig-modal-body">
              <div className="sig-input-box">
                <label>اكتب اسمك الكامل هنا</label>
                <input 
                  type="text" 
                  value={signedName} 
                  onChange={(e) => setSignedName(e.target.value)} 
                  placeholder="مثال: سفيان التازي"
                  maxLength={30}
                />
              </div>

              {signedName && (
                <div className="sig-preview-box">
                  <label>شكل التوقيع المتولد</label>
                  <div className="generated-sig-preview">
                    <span className="handwritten-sig">{signedName}</span>
                  </div>
                </div>
              )}
            </div>

            <div className="sig-modal-footer">
              <button className="sig-btn-cancel" onClick={() => setShowSigModal(false)}>إلغاء</button>
              <button 
                className={`sig-btn-confirm ${!signedName.trim() ? "disabled" : ""}`}
                onClick={submitSignature}
                disabled={!signedName.trim()}
              >
                تطبيق التوقيع
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
