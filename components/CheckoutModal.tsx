
import React, { useState } from 'react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
}

/** 
 * THAY URL DƯỚI ĐÂY BẰNG URL BẠN NHẬN ĐƯỢC SAU KHI DEPLOY LẠI APPS SCRIPT
 */
const APPS_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwMPMdFZXYQhsVBelGE8OLZ6-Ptomt7peN77THlZ88PAW0P2Un3VHG3CbAeKfYqLdNUVQ/exec';

const CheckoutModal: React.FC<CheckoutModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<'info' | 'payment'>('info');
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    ticketType: '1 vé - Cá nhân'
  });

  if (!isOpen) return null;

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleInfoSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      fullName: formData.fullName,
      phone: formData.phone,
      email: formData.email,
      ticketType: formData.ticketType,
      timestamp: new Date().toLocaleString('vi-VN'),
      status: 'Chờ thanh toán'
    };

    try {
      // Gửi dữ liệu automation
      await fetch(APPS_SCRIPT_URL, {
        method: 'POST',
        mode: 'no-cors',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });

      // Chuyển sang bước thanh toán
      setStep('payment');
    } catch (error) {
      console.error('Lỗi automation:', error);
      // Vẫn cho qua bước thanh toán để đảm bảo trải nghiệm người dùng
      setStep('payment');
    } finally {
      setLoading(false);
    }
  };

  const handleGoBack = () => {
    if (step === 'payment') setStep('info');
    else onClose();
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/90 backdrop-blur-xl" onClick={onClose}></div>
      
      <div className="relative w-full max-w-2xl bg-[#141625] rounded-[2.5rem] border-t-[3px] border-[#ff003c] shadow-[0_0_80px_rgba(255,0,60,0.3)] overflow-hidden animate-in fade-in zoom-in duration-300">
        
        {step === 'info' ? (
          <div className="p-8 md:p-12">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-black text-white uppercase tracking-tighter mb-2">ĐĂNG KÝ KHÓA HỌC</h2>
              <p className="text-gray-500 font-bold text-xs uppercase tracking-widest">Hệ thống sẽ tự động tạo danh sách trên Sheet</p>
            </div>

            <form onSubmit={handleInfoSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Họ và tên</label>
                  <input 
                    type="text" 
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleInputChange}
                    placeholder="Nguyễn Văn A" 
                    className="w-full bg-[#1c1f30] border border-white/5 rounded-2xl px-6 py-4 text-sm font-bold text-white focus:outline-none focus:border-[#ff003c]/40 transition-colors"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Số điện thoại</label>
                  <input 
                    type="tel" 
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    placeholder="09xxxxxxxx" 
                    className="w-full bg-[#1c1f30] border border-white/5 rounded-2xl px-6 py-4 text-sm font-bold text-white focus:outline-none focus:border-[#ff003c]/40 transition-colors"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Email</label>
                <input 
                  type="email" 
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="email@example.com" 
                  className="w-full bg-[#1c1f30] border border-white/5 rounded-2xl px-6 py-4 text-sm font-bold text-white focus:outline-none focus:border-[#ff003c]/40 transition-colors"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-gray-500 uppercase tracking-widest ml-1">Gói đăng ký</label>
                <div className="relative">
                  <select 
                    name="ticketType"
                    value={formData.ticketType}
                    onChange={handleInputChange}
                    className="w-full bg-[#1c1f30] border border-white/5 rounded-2xl px-6 py-4 text-sm font-bold text-white appearance-none focus:outline-none focus:border-[#ff003c]/40 transition-colors"
                  >
                    <option>1 vé - Cá nhân</option>
                    <option>2 vé - Nhóm bạn</option>
                    <option>3 vé - Doanh nghiệp</option>
                  </select>
                </div>
              </div>

              <div className="bg-[#1c1f30]/80 rounded-2xl p-8 flex items-center justify-between border border-white/5 mt-10">
                <span className="text-[10px] font-black text-gray-500 uppercase tracking-widest">Tổng phí ưu đãi</span>
                <span className="text-3xl font-black text-[#ff003c] tracking-tight">400.000đ</span>
              </div>

              <div className="pt-6 flex items-center justify-between gap-6">
                <button type="button" onClick={handleGoBack} className="text-gray-500 hover:text-white font-bold text-sm transition-colors px-4">Đóng</button>
                <button 
                  type="submit" 
                  disabled={loading}
                  className="flex-1 bg-[#8c3523] hover:bg-[#a13c28] text-white font-black py-5 rounded-2xl text-sm uppercase tracking-widest flex items-center justify-center gap-3 transition-all active:scale-[0.98] disabled:opacity-50"
                >
                  {loading ? 'Đang lưu dữ liệu...' : 'Tiếp tục thanh toán →'}
                </button>
              </div>
            </form>
          </div>
        ) : (
          <div className="p-8 md:p-12 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="text-center mb-10">
              <h2 className="text-3xl font-black text-white uppercase tracking-tighter mb-2">QUÉT MÃ QR</h2>
              <p className="text-gray-500 font-bold text-xs uppercase tracking-widest">SĐT của bạn đã được lưu vào danh sách chờ</p>
            </div>

            <div className="flex flex-col md:flex-row gap-10 items-center">
              <div className="w-full md:w-1/2 flex flex-col items-center">
                <div className="bg-white p-5 rounded-[2rem] w-full max-w-[240px] shadow-2xl shadow-[#ff003c]/20 ring-4 ring-white/10">
                  <img 
                    src={`https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=TAS_GLOBAL_PAYMENT_400K_${formData.phone}`} 
                    alt="Payment QR" 
                    className="w-full h-auto"
                  />
                </div>
                <p className="text-[10px] text-gray-400 mt-6 font-black uppercase tracking-widest text-center">Quét bằng App Ngân hàng bất kỳ</p>
              </div>

              <div className="w-full md:w-1/2 space-y-8 text-left">
                <div>
                  <span className="text-gray-500 text-[10px] font-black uppercase tracking-widest block mb-1">Nội dung CK:</span>
                  <div className="text-sm font-black text-[#ffb800] bg-white/[0.03] p-4 rounded-xl border border-white/5 flex items-center justify-between">
                    <span>AICONTENT_{formData.phone}</span>
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(`AICONTENT_${formData.phone}`);
                        alert('Đã copy nội dung!');
                      }}
                      className="text-[10px] text-white/40 hover:text-white transition-colors"
                    >
                      COPY
                    </button>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <span className="text-gray-500 text-[10px] font-black uppercase tracking-widest block">Chủ TK:</span>
                    <p className="text-sm font-black text-white">TAS GLOBAL ACADEMY</p>
                  </div>
                  <div>
                    <span className="text-gray-500 text-[10px] font-black uppercase tracking-widest block">STK:</span>
                    <p className="text-sm font-black text-white">0799857533</p>
                  </div>
                  <div>
                    <span className="text-gray-500 text-[10px] font-black uppercase tracking-widest block">Số tiền:</span>
                    <p className="text-xl font-black text-[#ff003c]">400.000đ</p>
                  </div>
                </div>

                <div className="bg-[#ff003c]/10 border border-[#ff003c]/20 p-4 rounded-xl">
                  <p className="text-[10px] text-gray-300 italic">
                    * Sau khi chuyển khoản, hệ thống sẽ tự động kích hoạt tài khoản của bạn.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-12 flex flex-col sm:flex-row gap-4">
              <button onClick={handleGoBack} className="flex-1 bg-white/5 hover:bg-white/10 text-white font-black py-4 rounded-2xl text-xs uppercase tracking-widest transition-colors border border-white/5">
                Quay lại
              </button>
              <button 
                onClick={onClose} 
                className="flex-[2] bg-[#ff003c] hover:bg-[#e60036] text-white font-black py-4 rounded-2xl text-xs uppercase tracking-widest transition-all shadow-[0_10px_30px_rgba(255,0,60,0.3)]"
              >
                Xác nhận đã chuyển khoản
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CheckoutModal;
