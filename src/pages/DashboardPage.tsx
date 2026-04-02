import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import {MdTrendingUp, MdTrendingDown } from 'react-icons/md'
import { BiSolidWallet } from 'react-icons/bi'
import type { SummaryCard } from '../types/dashboard.types'
import { balanceData, categoryData } from '../constant/dashboard.constant'
import { useDarkMode } from '../hooks/useDarkMode'


const SummaryCardComponent = ({ title, value, icon, isDarkMode }: SummaryCard & { isDarkMode: boolean }) => (
  <div className={`${isDarkMode ? 'bg-gray-800 text-gray-100' : 'bg-white text-gray-800'} rounded-lg p-6 shadow-md hover:shadow-lg transition-shadow`}>
    <div className="flex items-center justify-between">
      <div>
        <p className={`text-sm ${isDarkMode ? 'text-gray-400' : 'text-gray-600'}`}>{title}</p>
        <p className="text-3xl font-bold mt-2">{value}</p>
      </div>
      <div className={`text-4xl ${isDarkMode ? 'text-gray-500' : 'text-gray-700'}`}>{icon}</div>
    </div>
  </div>
)

export default function DashboardPage() {
  const { isDarkMode } = useDarkMode()

  return (
    <main className={`flex-1 overflow-auto p-4 md:p-6 lg:p-8 ${isDarkMode ? 'bg-gray-700' : 'bg-gray-50'}`}>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <SummaryCardComponent
          title="Total Balance"
          value="$12,534"
          icon={<BiSolidWallet />}
          isDarkMode={isDarkMode}
        />
        <SummaryCardComponent
          title="Total Income"
          value="$8,200"
          icon={<MdTrendingUp />}
          isDarkMode={isDarkMode}
        />
        <SummaryCardComponent
          title="Total Expenses"
          value="$5,234"
          icon={<MdTrendingDown />}
          isDarkMode={isDarkMode}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 mb-8">
        {/* Balance Trend */}
        <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg p-6 shadow-md`}>
          <h3 className={`text-lg font-bold ${isDarkMode ? 'text-gray-100' : 'text-gray-800'} mb-4`}>Balance Trend</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={balanceData}>
              <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#444' : '#e5e7eb'} />
              <XAxis dataKey="month" stroke={isDarkMode ? '#9ca3af' : '#666'} />
              <YAxis stroke={isDarkMode ? '#9ca3af' : '#666'} />
              <Tooltip contentStyle={{ backgroundColor: isDarkMode ? '#1f2937' : '#fff', border: `1px solid ${isDarkMode ? '#444' : '#ccc'}`, color: isDarkMode ? '#f3f4f6' : '#000' }} />
              <Line type="monotone" dataKey="balance" stroke="#8884d8" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Category Breakdown */}
        <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg p-6 shadow-md`}>
          <h3 className={`text-lg font-bold ${isDarkMode ? 'text-gray-100' : 'text-gray-800'} mb-4`}>Spending by Category</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, value }) => `${name}: $${value}`}
                outerRadius={80}
                fill="#8884d8"
                dataKey="value"
              >
                {categoryData.map((entry) => (
                  <Cell key={`cell-${entry.name}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip contentStyle={{ backgroundColor: isDarkMode ? '#1f2937' : '#fff', border: `1px solid ${isDarkMode ? '#444' : '#ccc'}`, color: isDarkMode ? '#f3f4f6' : '#000' }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Quick Insights */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Highest Spending */}
        <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg p-6 shadow-md`}>
          <h3 className={`text-lg font-bold ${isDarkMode ? 'text-gray-100' : 'text-gray-800'} mb-4`}>Highest Spending Category</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className={isDarkMode ? 'text-gray-400' : 'text-gray-600'}>Entertainment</span>
              <span className="font-bold text-lg text-red-600">$9,800</span>
            </div>
            <div className={`w-full ${isDarkMode ? 'bg-gray-700' : 'bg-gray-200'} rounded-full h-2`}>
              <div className="bg-red-500 h-2 rounded-full" style={{ width: '50%' }}></div>
            </div>
            <p className={`text-sm ${isDarkMode ? 'text-gray-500' : 'text-gray-500'} mt-2`}>Your top spending category this month</p>
          </div>
        </div>

        {/* Monthly Comparison */}
        <div className={`${isDarkMode ? 'bg-gray-800' : 'bg-white'} rounded-lg p-6 shadow-md`}>
          <h3 className={`text-lg font-bold ${isDarkMode ? 'text-gray-100' : 'text-gray-800'} mb-4`}>Monthly Comparison</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart
              data={[
                { month: 'May', expenses: 4234, income: 7500 },
                { month: 'Jun', expenses: 5234, income: 8200 },
              ]}
            >
              <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? '#444' : '#e5e7eb'} />
              <XAxis dataKey="month" stroke={isDarkMode ? '#9ca3af' : '#666'} />
              <YAxis stroke={isDarkMode ? '#9ca3af' : '#666'} />
              <Tooltip contentStyle={{ backgroundColor: isDarkMode ? '#1f2937' : '#fff', border: `1px solid ${isDarkMode ? '#444' : '#ccc'}`, color: isDarkMode ? '#f3f4f6' : '#000' }} />
              <Legend />
              <Bar dataKey="income" fill="#82ca9d" />
              <Bar dataKey="expenses" fill="#ffc658" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </main>
  )
}
