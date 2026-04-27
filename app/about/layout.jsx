export default function AboutLayout({ children }) {
  return (
    <html>
      <body className="min-h-full flex flex-col">
        <h2 className="text-red-600">About layout Navbar</h2>
        {children}
      </body>
    </html>
  );
}
