export default function AuthLayout({ children }) {
  return (
    <div className="min-h-screen bg-canvas flex flex-col justify-center px-4 py-10">
      {children}
    </div>
  );
}
