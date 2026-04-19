export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-muted">
      <div className="text-center">
        <h3
          className=" text-2xl md:text-3xl font-bold text-primary-12 mb-3"
          style={{ fontFamily: 'var(--font-cormorant)' }}
        >
          404
        </h3>
        <p className=" text-2xl md:text-3xl font-bold text-primary-12 mb-3"
          style={{ fontFamily: 'var(--font-cormorant)' }}>Oops! Page not found</p>
        <a href="/" className="text-[#C9960C] underline cursor-pointer" style={{ fontFamily: 'var(--font-manrope)' }}>
          Return to Home
        </a>
      </div>
    </div>
  );
}
