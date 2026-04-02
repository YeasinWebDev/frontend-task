import { BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { categoryBreakdown, monthlyComparison, spendingTrend, top5Expenses } from '../constant/insights.constant'
import { useDarkMode } from '../hooks/useDarkMode'
import type { InsightCard } from '../types/insight.types'


const InsightCardComponent = ({ title, value, description, icon, isDarkMode }: InsightCard & { isDarkMode: boolean }) => (
  <div className={`rounded-lg p-6 shadow-md ${isDarkMode ? 'bg-gray-800 text-gray-100' : 'bg-white text-gray-900'}`}>
    <div className="flex items-start justify-between">
      <div>
        <p className={`text-sm ${isDarkMode ? 'opacity-80' : 'opacity-90'}`}>{title}</p>
        <p className="text-3xl font-bold mt-2">{value}</p>
        <p className={`text-xs ${isDarkMode ? 'opacity-70' : 'opacity-75'} mt-2`}>{description}</p>
      </div>
      <div className="text-4xl">{icon}</div>
    </div>
  </div>
)

export default function InsightsPage() {
  const { isDarkMode } = useDarkMode()
  const avgMonthlySpend = (monthlyComparison.reduce((sum, m) => sum + m.spent, 0) / monthlyComparison.length).toFixed(0)
  const budgetComparison = (
    ((5234 - 3000) / 3000) * 100
  ).toFixed(1)

  return (
    <main className={`flex-1 overflow-auto p-4 md:p-6 lg:p-8 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>

      <div className="mb-6">
        <h2 className={`text-2xl font-bold mb-4 ${isDarkMode ? 'text-gray-100' : 'text-gray-800'}`}>Analytics & Insights</h2>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <InsightCardComponent
          title="Average Monthly Spend"
          value={`$${avgMonthlySpend}`}
          description="Based on last 6 months"
          icon="📊"
          isDarkMode={isDarkMode}
        />
        <InsightCardComponent
          title="Budget Status"
          value={`${budgetComparison}%`}
          description="Over budget this month"
          icon="⚠️"
          isDarkMode={isDarkMode}
        />
        <InsightCardComponent
          title="Top Category"
          value="Shopping"
          description="$1,500 spent (28.6%)"
          icon="🛍️"
          isDarkMode={isDarkMode}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Monthly Comparison vs Budget */}
        <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg p-6 shadow-md`}>
          <h3 className={`text-lg font-bold mb-4 ${isDarkMode ? 'text-gray-100' : 'text-gray-800'}`}>Monthly Spending vs Budget</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={monthlyComparison}>
              <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#444' : '#e5e7eb'} />
              <XAxis dataKey="month" angle={-45} textAnchor="end" height={100} stroke={isDarkMode ? '#9ca3af' : '#666'} />
              <YAxis stroke={isDarkMode ? '#9ca3af' : '#666'} />
              <Tooltip contentStyle={{ backgroundColor: isDarkMode ? '#1f2937' : '#fff', border: `1px solid ${isDarkMode ? '#444' : '#ccc'}`, color: isDarkMode ? '#f3f4f6' : '#000' }} />
              <Legend />
              <Bar dataKey="spent" fill="#ff7c7c" name="Spent" />
              <Bar dataKey="budget" fill="#82ca9d" name="Budget" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Weekly Spending Trend */}
        <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg p-6 shadow-md`}>
          <h3 className={`text-lg font-bold mb-4 ${isDarkMode ? 'text-gray-100' : 'text-gray-800'}`}>Weekly Spending Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={spendingTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#444' : '#e5e7eb'} />
              <XAxis dataKey="week" stroke={isDarkMode ? '#9ca3af' : '#666'} />
              <YAxis stroke={isDarkMode ? '#9ca3af' : '#666'} />
              <Tooltip contentStyle={{ backgroundColor: isDarkMode ? '#1f2937' : '#fff', border: `1px solid ${isDarkMode ? '#444' : '#ccc'}`, color: isDarkMode ? '#f3f4f6' : '#000' }} />
              <Line type="monotone" dataKey="amount" stroke="#8884d8" strokeWidth={3} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Category Breakdown and Top 5 */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Category Distribution */}
        <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg p-6 shadow-md`}>
          <h3 className={`text-lg font-bold mb-4 ${isDarkMode ? 'text-gray-100' : 'text-gray-800'}`}>Spending Distribution by Category</h3>
          <div className="space-y-4">
            {categoryBreakdown.map((category) => (
              <div key={category.name}>
                <div className="flex justify-between mb-1">
                  <span className={`text-sm font-medium ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>{category.name}</span>
                  <span className={`text-sm font-bold ${isDarkMode ? 'text-gray-100' : 'text-gray-900'}`}>${category.value}</span>
                </div>
                <div className={`w-full rounded-full h-2 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'}`}>
                  <div
                    className="bg-blue-500 h-2 rounded-full"
                    style={{ width: `${category.percentage}%` }}
                  ></div>
                </div>
                <p className={`text-xs ${isDarkMode ? 'text-gray-500' : 'text-gray-500'} mt-1`}>{category.percentage}% of total</p>
              </div>
            ))}
          </div>
        </div>

        {/* Top 5 Expenses */}
        <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg p-6 shadow-md`}>
          <h3 className={`text-lg font-bold mb-4 ${isDarkMode ? 'text-gray-100' : 'text-gray-800'}`}>Top 5 Expenses</h3>
          <div className="space-y-3">
            {top5Expenses.map((expense) => (
              <div
                key={expense.rank}
                className={`flex items-center justify-between p-3 rounded-lg transition ${isDarkMode ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-50 hover:bg-gray-100'}`}
              >
                <div className="flex items-center gap-3">
                  <div className={`w-8 h-8 rounded-full ${isDarkMode ? 'bg-blue-600' : 'bg-blue-500'} text-white flex items-center justify-center text-sm font-bold`}>
                    {expense.rank}
                  </div>
                  <div>
                    <p className={`text-sm font-medium ${isDarkMode ? 'text-gray-100' : 'text-gray-800'}`}>{expense.item}</p>
                    <p className={`text-xs ${isDarkMode ? 'text-gray-500' : 'text-gray-500'}`}>{expense.date}</p>
                  </div>
                </div>
                <span className="font-bold text-red-600">${expense.amount}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Insights & Observations */}
      <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg p-6 shadow-md`}>
        <h3 className={`text-lg font-bold mb-4 ${isDarkMode ? 'text-gray-100' : 'text-gray-800'}`}>📌 Key Observations</h3>
        <div className={`space-y-3 ${isDarkMode ? 'text-gray-300' : 'text-gray-700'}`}>
          <p className="flex items-start gap-3">
            <span className="text-green-600 font-bold text-lg">✓</span>
            <span>Your spending has increased by <strong>74.1%</strong> compared to your budget this month. Consider reviewing discretionary spending.</span>
          </p>
          <p className="flex items-start gap-3">
            <span className="text-orange-600 font-bold text-lg">!</span>
            <span>Shopping is your top category at <strong>28.6%</strong>. This is higher than usual. Look for opportunities to reduce in this area.</span>
          </p>
          <p className="flex items-start gap-3">
            <span className="text-blue-600 font-bold text-lg">ℹ️</span>
            <span>Your average monthly spending is <strong>${avgMonthlySpend}</strong>. June is showing above average behavior.</span>
          </p>
          <p className="flex items-start gap-3">
            <span className="text-purple-600 font-bold text-lg">📈</span>
            <span>There's a consistent upward trend in week-over-week spending. Consider setting daily spending limits.</span>
          </p>
        </div>
      </div>
    </main>
  )
}
