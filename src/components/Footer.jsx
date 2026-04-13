const Footer = () => (
  <footer className="bg-dark text-white py-12">
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      <div className="text-center">
        {/* Logo */}
        <div className="mb-4">
          <span className="font-display text-2xl text-primary font-extrabold">Forum Anak</span>{' '}
          <span className="font-heading text-xl font-bold text-white">Kota Semarang</span>
        </div>

        <p className="font-body text-white/60 text-sm mb-2">
          Wadah Partisipasi Anak &middot; Pelopor &amp; Pelapor
        </p>

        <p className="font-body text-white/40 text-xs mb-6 max-w-md mx-auto">
          Di bawah naungan Dinas Pemberdayaan Perempuan dan Perlindungan Anak (DP3A) Kota Semarang
        </p>

        {/* Social links */}
        <div className="flex gap-4 justify-center mb-6">
          <a
            href="https://instagram.com/forumanaksemarang"
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-colors text-white"
            aria-label="Instagram"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <circle cx="12" cy="12" r="5" />
              <circle cx="17.5" cy="6.5" r="1.5" fill="currentColor" stroke="none" />
            </svg>
          </a>
          <a
            href="https://tiktok.com/@forumanaksemarang"
            target="_blank"
            rel="noopener noreferrer"
            className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors text-white"
            aria-label="TikTok"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 00-.79-.05A6.34 6.34 0 003.15 15.2a6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V8.87a8.16 8.16 0 004.76 1.52V6.94a4.85 4.85 0 01-1-.25z" />
            </svg>
          </a>
        </div>

        <div className="border-t border-white/10 pt-6">
          <p className="font-body text-white/40 text-xs">
            &copy; 2025 Forum Anak Kota Semarang. All rights reserved.
          </p>
          <p className="font-body text-white/25 text-xs mt-1">
            Demo website by Synthesis Lab
          </p>
        </div>
      </div>
    </div>
  </footer>
)

export default Footer
