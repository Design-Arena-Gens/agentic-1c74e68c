export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h1 className="text-6xl font-bold text-gray-800 mb-4">
            مرحباً بك
          </h1>
          <p className="text-2xl text-gray-600">
            موقع إلكتروني حديث ومتطور
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">🚀</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-3">سريع</h2>
            <p className="text-gray-600">
              تقنيات حديثة لأداء عالي السرعة
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">✨</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-3">جميل</h2>
            <p className="text-gray-600">
              تصميم عصري وجذاب للعين
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-lg p-8 hover:shadow-xl transition-shadow">
            <div className="text-4xl mb-4">💪</div>
            <h2 className="text-2xl font-bold text-gray-800 mb-3">قوي</h2>
            <p className="text-gray-600">
              مبني بأحدث التقنيات العالمية
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-2xl p-12 text-center">
          <h2 className="text-4xl font-bold text-gray-800 mb-6">
            ابدأ رحلتك الآن
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            موقع مبني بتقنية Next.js وReact مع تصميم احترافي باستخدام Tailwind CSS
          </p>
          <button className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-10 py-4 rounded-full text-lg font-semibold hover:from-blue-700 hover:to-indigo-700 transform hover:scale-105 transition-all shadow-lg">
            ابدأ الآن
          </button>
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-4 bg-white rounded-full px-8 py-4 shadow-lg">
            <span className="text-gray-700">مبني بواسطة</span>
            <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
              Next.js + TypeScript + Tailwind CSS
            </span>
          </div>
        </div>
      </div>
    </main>
  );
}
