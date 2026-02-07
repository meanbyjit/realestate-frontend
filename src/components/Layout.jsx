import Navbar from "./Navbar";

export default function Layout({ children }) {
  return (
    <div>
      <Navbar />
      <div className="max-w-5xl mx-auto p-6">
        {children}
      </div>
    </div>
  );
}
