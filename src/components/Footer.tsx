export default function Footer() {
  return (
    <footer className="text-center py-8 px-4 text-gray-400 dark:text-gray-500 text-sm border-t border-white/5 space-y-1">
      <p>India Crime Analytics &middot; Data sourced from NCRB reports &middot; 2018&ndash;2025</p>
      <p>
        Made with <span className="text-red-500">&hearts;</span> by{' '}
        <a
          href="https://github.com/Rudra202"
          target="_blank"
          rel="noopener noreferrer"
          className="text-orange-400 hover:text-orange-300 hover:underline transition-colors"
        >
          Rudy
        </a>
      </p>
    </footer>
  );
}
