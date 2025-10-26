import "./globals.css";

export const metadata={
  title:"User Dashboard",
  description:"mini user dashboard built with Next.js 14"
};

export default function RootLayout({children}){
  return(
    <html lang="en">
      <body className="min-h-screen flex flex-col bg-gray-50 text-gray-900">
        <header className="bg-blue-600 text-white shadow p-4">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-2xl sm:text-3xl font-semibold">User Dashboard</h1>
          </div>
        </header>
        <main className="flex-1 w-full max-w-6xl mx-auto p-4 sm:p-8">
          {children}
        </main>
        <footer className="w-full text-center py-4 text-gray-500 text-sm border-t mt-6">
          © {new Date().getFullYear()} | Built by Rohit Kumar 🚀
        </footer>
      </body>
    </html>
  )
}