'use client'

import { useEffect, useState } from 'react'
import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { formatCurrency } from '@/lib/utils'
import { fetchStats, fetchInvoiceTrends, fetchTopVendors, fetchCategorySpend, fetchCashOutflow } from '@/lib/api'
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

interface Stats {
  totalSpend: number
  totalInvoicesProcessed: number
  documentsUploaded: number
  averageInvoiceValue: number
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#8dd1e1', '#d084d0']

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null)
  const [trends, setTrends] = useState<any[]>([])
  const [topVendors, setTopVendors] = useState<any[]>([])
  const [categorySpend, setCategorySpend] = useState<any[]>([])
  const [cashOutflow, setCashOutflow] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function loadData() {
      try {
        const [statsData, trendsData, vendorsData, categoryData, outflowData] = await Promise.all([
          fetchStats(),
          fetchInvoiceTrends(),
          fetchTopVendors(),
          fetchCategorySpend(),
          fetchCashOutflow(),
        ])
        setStats(statsData)
        setTrends(trendsData)
        setTopVendors(vendorsData)
        setCategorySpend(categoryData)
        setCashOutflow(outflowData)
      } catch (error) {
        console.error('Failed to load dashboard data:', error)
        // Set empty data on error so UI can show helpful message
        setStats({
          totalSpend: 0,
          totalInvoicesProcessed: 0,
          documentsUploaded: 0,
          averageInvoiceValue: 0,
        })
        setTrends([])
        setTopVendors([])
        setCategorySpend([])
        setCashOutflow([])
      } finally {
        setLoading(false)
      }
    }
    loadData()
  }, [])

  // Check if we have an error (empty data after loading)
  const hasError = !loading && (!stats || (stats.totalSpend === 0 && stats.totalInvoicesProcessed === 0))

  if (loading) {
    return (
      <MainLayout>
        <div className="flex items-center justify-center h-96">
          <div className="text-muted-foreground">Loading dashboard...</div>
        </div>
      </MainLayout>
    )
  }

  if (hasError) {
    return (
      <MainLayout>
        <div className="space-y-6">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
            <p className="text-muted-foreground">Overview of your invoice analytics</p>
          </div>
          <Card className="border-yellow-200 bg-yellow-50 dark:bg-yellow-950 dark:border-yellow-900">
            <CardHeader>
              <CardTitle className="text-yellow-800 dark:text-yellow-200">Database Not Connected</CardTitle>
              <CardDescription className="text-yellow-700 dark:text-yellow-300">
                The dashboard needs a PostgreSQL database to display data.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="text-sm text-yellow-800 dark:text-yellow-200">
                <p className="font-semibold mb-2">Quick Setup Options:</p>
                <ol className="list-decimal list-inside space-y-2 ml-2">
                  <li>
                    <strong>Cloud Database (Fastest - 5 min):</strong>
                    <ul className="list-disc list-inside ml-4 mt-1">
                      <li>Go to <a href="https://supabase.com" target="_blank" rel="noopener noreferrer" className="underline">supabase.com</a> (free)</li>
                      <li>Create project and copy connection string</li>
                      <li>Update <code className="bg-yellow-100 dark:bg-yellow-900 px-1 rounded">apps/api/.env</code> with DATABASE_URL</li>
                      <li>Run: <code className="bg-yellow-100 dark:bg-yellow-900 px-1 rounded">npm run db:migrate && npm run db:seed</code></li>
                    </ul>
                  </li>
                  <li>
                    <strong>Docker (If installed):</strong>
                    <ul className="list-disc list-inside ml-4 mt-1">
                      <li>Run: <code className="bg-yellow-100 dark:bg-yellow-900 px-1 rounded">docker compose up -d</code></li>
                      <li>Then: <code className="bg-yellow-100 dark:bg-yellow-900 px-1 rounded">npm run db:migrate && npm run db:seed</code></li>
                    </ul>
                  </li>
                </ol>
              </div>
              <div className="pt-2">
                <p className="text-xs text-yellow-700 dark:text-yellow-300">
                  See <code className="bg-yellow-100 dark:bg-yellow-900 px-1 rounded">SETUP_DATABASE_NOW.md</code> for detailed instructions.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </MainLayout>
    )
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Overview of your invoice analytics</p>
        </div>

        {/* Overview Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Spend</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(stats?.totalSpend || 0)}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Invoices Processed</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.totalInvoicesProcessed || 0}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Documents Uploaded</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.documentsUploaded || 0}</div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Avg Invoice Value</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(stats?.averageInvoiceValue || 0)}</div>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid gap-4 md:grid-cols-2">
          {/* Invoice Volume + Value Trend */}
          <Card>
            <CardHeader>
              <CardTitle>Invoice Volume + Value Trend</CardTitle>
              <CardDescription>Monthly invoice count and total spend</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={trends}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis yAxisId="left" />
                  <YAxis yAxisId="right" orientation="right" />
                  <Tooltip />
                  <Legend />
                  <Line yAxisId="left" type="monotone" dataKey="invoiceCount" stroke="#8884d8" name="Invoice Count" />
                  <Line yAxisId="right" type="monotone" dataKey="totalSpend" stroke="#82ca9d" name="Total Spend ($)" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Spend by Category */}
          <Card>
            <CardHeader>
              <CardTitle>Spend by Category</CardTitle>
              <CardDescription>Distribution of spending across categories</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={categorySpend}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ category, percent }) => `${category} ${(percent * 100).toFixed(0)}%`}
                    outerRadius={80}
                    fill="#8884d8"
                    dataKey="totalSpend"
                  >
                    {categorySpend.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value: number) => formatCurrency(value)} />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Top 10 Vendors */}
          <Card>
            <CardHeader>
              <CardTitle>Spend by Vendor (Top 10)</CardTitle>
              <CardDescription>Top vendors by total spend</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={topVendors} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis type="number" />
                  <YAxis dataKey="name" type="category" width={150} />
                  <Tooltip formatter={(value: number) => formatCurrency(value)} />
                  <Bar dataKey="totalSpend" fill="#8884d8" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Cash Outflow Forecast */}
          <Card>
            <CardHeader>
              <CardTitle>Cash Outflow Forecast</CardTitle>
              <CardDescription>Expected payments by date</CardDescription>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={cashOutflow}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip formatter={(value: number) => formatCurrency(value)} />
                  <Bar dataKey="amount" fill="#ff8042" />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>
      </div>
    </MainLayout>
  )
}

