export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
      <div className="container mx-auto px-4 py-16">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Lighthouse AI Analyzer
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            AI驱动的网站性能分析工具
          </p>
          <button className="bg-blue-600 text-white px-8 py-3 rounded-lg text-lg hover:bg-blue-700 transition-colors">
            开始分析
          </button>
        </div>

        {/* Features */}
        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <div className="text-4xl mb-4">🚀</div>
            <h3 className="text-xl font-semibold mb-2">性能分析</h3>
            <p className="text-gray-600">使用Lighthouse分析网站性能指标</p>
          </div>

          <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <div className="text-4xl mb-4">🤖</div>
            <h3 className="text-xl font-semibold mb-2">AI建议</h3>
            <p className="text-gray-600">AI生成专业的优化建议</p>
          </div>

          <div className="p-6 bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow">
            <div className="text-4xl mb-4">📊</div>
            <h3 className="text-xl font-semibold mb-2">可视化</h3>
            <p className="text-gray-600">直观的性能数据展示</p>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-16 text-center">
          <div className="grid md:grid-cols-4 gap-6">
            <div className="p-4">
              <div className="text-3xl font-bold text-blue-600">100+</div>
              <div className="text-gray-600">性能指标</div>
            </div>
            <div className="p-4">
              <div className="text-3xl font-bold text-blue-600">AI</div>
              <div className="text-gray-600">智能分析</div>
            </div>
            <div className="p-4">
              <div className="text-3xl font-bold text-blue-600">实时</div>
              <div className="text-gray-600">快速反馈</div>
            </div>
            <div className="p-4">
              <div className="text-3xl font-bold text-blue-600">免费</div>
              <div className="text-gray-600">开源工具</div>
            </div>
          </div>
        </div>
      </div>
    </main>
  )
}
