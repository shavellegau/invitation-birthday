"use client";

import { useState } from "react";

export default function Home() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false); 
  
  const [formData, setFormData] = useState({
    nama: "",
    kehadiran: "Akan Hadir",
    ucapan: "",
  });

  const kehadiranOptions = [
    { value: "Akan Hadir", label: "Akan Hadir" },
    { value: "Mungkin Hadir", label: "Mungkin Hadir" },
    { value: "Tidak Hadir", label: "Tidak Hadir" },
  ];

  const handleChange = (e: any) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: any) => {
    e.preventDefault();
    setLoading(true);

    const sheetdbUrl = "https://sheetdb.io/api/v1/sxx6w2lumedcu"; 

    try {
      const response = await fetch(sheetdbUrl, {
        method: "POST",
        headers: {
          "Accept": "application/json",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ data: formData }), 
      });

      if (response.ok) {
        setSuccess(true);
        setFormData({ nama: "", kehadiran: "Akan Hadir", ucapan: "" });
      }
    } catch (error) {
      console.error("Error submitting form", error);
      alert("Waduh, gagal ngirim nih. Coba lagi ya!");
    } finally {
      setLoading(false);
    }
  };

  const selectedKehadiranLabel = kehadiranOptions.find(option => option.value === formData.kehadiran)?.label;

  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-b from-[#FAFAFA] to-[#F0F0F0] p-6 font-['Lato',_sans-serif]">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.06)] p-10 sm:p-12 transition-all duration-500">
        
        <div className="text-center mb-12">
          <h1 className="font-['Playfair_Display',_serif] text-3xl sm:text-4xl font-normal text-gray-800 tracking-[0.15em] uppercase">
            Devin's Birthday
          </h1>
          <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-[#89CFF0] to-transparent mx-auto mt-5 opacity-70"></div>
          <p className="text-sm text-gray-400 mt-5 tracking-widest uppercase text-[11px] font-semibold">
            Undangan Ulang Tahun
          </p>
        </div>

        {success ? (
          <div className="text-center py-10 animate-fade-in">
            <div className="w-16 h-16 bg-[#DAA520]/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-8 h-8 text-[#89CFF0]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <p className="text-xl font-['Playfair_Display',_serif] text-gray-800 tracking-wide mb-2">Terima Kasih!</p>
            <p className="text-sm text-gray-500 font-light leading-relaxed">
              Konfirmasi kehadiran Anda telah kami terima dengan baik.
            </p>
          </div>
        ) : (
          /* Form Section */
          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* Input Nama */}
            <div className="relative">
              <label className="block text-[10px] font-bold text-gray-400 mb-2 tracking-[0.2em] uppercase">
                Nama Lengkap
              </label>
              <input 
                type="text" 
                name="nama"
                required
                value={formData.nama}
                onChange={handleChange}
                placeholder="Masukkan nama Anda" 
                className="w-full px-0 py-2 border-b border-gray-200 focus:outline-none focus:border-[#89CFF0] text-gray-700 text-sm tracking-wide placeholder:text-gray-300 placeholder:font-light bg-transparent transition-colors duration-300 focus:ring-0" 
              />
            </div>

            <div className="relative">
              <label className="block text-[10px] font-bold text-gray-400 mb-2 tracking-[0.2em] uppercase">
                Konfirmasi Kehadiran
              </label>
              <div className="relative">
                <button
                  type="button"
                  className={`w-full px-4 py-2.5 border border-gray-200 rounded-lg text-left text-sm tracking-wide bg-transparent transition-colors duration-300 cursor-pointer focus:outline-none ${isDropdownOpen ? 'border-[#89CFF0] ring-2 ring-[#89CFF0]/20' : 'focus:border-[#89CFF0]'} flex items-center justify-between`}
                  onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                  aria-haspopup="listbox"
                  aria-expanded={isDropdownOpen}
                >
                  <span className={formData.kehadiran === "" ? "text-gray-300" : "text-gray-700"}>
                    {selectedKehadiranLabel}
                  </span>
                  <svg className={`h-4 w-4 text-gray-400 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180' : ''}`} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20">
                    <path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z" />
                  </svg>
                </button>

                {isDropdownOpen && (
                  <ul
                    className="absolute z-10 w-full mt-2 bg-white border border-gray-100 rounded-lg shadow-xl shadow-gray-100 max-h-60 overflow-auto focus:outline-none text-sm transition-all duration-300 origin-top"
                    role="listbox"
                  >
                    {kehadiranOptions.map((option, index) => (
                      <li
                        key={index}
                        className={`px-4 py-2.5 cursor-pointer flex items-center justify-between group ${formData.kehadiran === option.value ? 'bg-[#89CFF0]/10 text-[#89CFF0]' : 'text-gray-700'} hover:bg-gray-50`}
                        role="option"
                        aria-selected={formData.kehadiran === option.value}
                        onClick={() => {
                          setFormData({ ...formData, kehadiran: option.value });
                          setIsDropdownOpen(false);
                        }}
                      >
                        <span>{option.label}</span>
                        {formData.kehadiran === option.value && (
                           <svg className="h-5 w-5 text-[#89CFF0]" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        )}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="relative">
              <label className="block text-[10px] font-bold text-gray-400 mb-2 tracking-[0.2em] uppercase">
                Pesan Rahasia (Opsional)
              </label>
              <textarea 
                name="ucapan"
                value={formData.ucapan}
                onChange={handleChange}
                placeholder="Tulis ucapan spesialmu di sini..." 
                rows={3} 
                className="w-full px-0 py-2 border-b border-gray-200 focus:outline-none focus:border-[#89CFF0] text-gray-700 text-sm tracking-wide placeholder:text-gray-300 placeholder:font-light bg-transparent transition-colors duration-300 focus:ring-0 resize-none"
              />
            </div>

            <div className="pt-4">
              <button 
                type="submit" 
                disabled={loading}
                className="w-full bg-[#89CFF0] text-white text-[11px] font-bold py-4 rounded-full hover:bg-[#89CFF0] hover:shadow-[0_8px_20px_-6px_rgba(218,165,32,0.6)] transition-all duration-300 tracking-[0.2em] uppercase disabled:opacity-70 disabled:hover:shadow-none"
              >
                {loading ? "Mengirim..." : "Kirim RSVP"}
              </button>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}