'use client'

import { useState } from 'react'
import { MainLayout } from '@/components/layout/main-layout'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { chatWithData } from '@/lib/api'
import { Send, Code, Database } from 'lucide-react'
import { formatCurrency } from '@/lib/utils'
import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

interface ChatMessage {
  query: string
  sql: string
  results: any[]
  chartType?: string
}

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8', '#82ca9d', '#ffc658', '#ff7300', '#8dd1e1', '#d084d0']

export default function ChatPage() {
  const [query, setQuery] = useState('')
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState<ChatMessage[]>([])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!query.trim() || loading) return

    const userQuery = query.trim()
    setQuery('')
    setLoading(true)

    try {
      const response = await chatWithData(userQuery)
      setMessages((prev) => [
        ...prev,
        {
          query: userQuery,
          sql: response.sql,
          results: response.results,
          chartType: response.chart_type,
        },
      ])
    } catch (error: any) {
      console.error('Failed to process query:', error)
      console.error('Error details:', {
        message: error.message,
        errorData: error.errorData,
        status: error.status,
        stack: error.stack
      })
      
      let errorMessage = 'Failed to process query. Please try again.'
      
      // Extract error message from various sources
      if (error.errorData) {
        // Check for specific error types
        if (error.errorData.error === 'Chat service unavailable') {
          errorMessage = `Chat service is not available.\n\n${error.errorData.message}\n\n${error.errorData.details || ''}`
        } else if (error.errorData.detail) {
          // FastAPI uses 'detail' field
          errorMessage = error.errorData.detail
        } else if (error.errorData.message) {
          errorMessage = error.errorData.message
        } else if (error.errorData.error) {
          errorMessage = error.errorData.error
        }
      }
      
      // Fallback to error.message if we still don't have a message
      if (errorMessage === 'Failed to process query. Please try again.' && error.message) {
        // Check for network/fetch errors
        if (error.message.includes('fetch') || error.message.includes('network') || error.message.includes('Failed to fetch')) {
          errorMessage = 'Chat service is not available. Please make sure the Vanna AI service is running on port 8000.\n\nTo start it: cd services/vanna && python app.py'
        } else {
          errorMessage = error.message
        }
      }
      
      // If still empty, provide a generic but helpful message
      if (!errorMessage || errorMessage.trim() === '') {
        errorMessage = `An error occurred while processing your query.${error.status ? ` (Status: ${error.status})` : ''}\n\nPlease check:\n- Vanna AI service is running\n- GROQ_API_KEY is configured\n- Database is connected\n\nCheck the browser console for more details.`
      }
      
      alert(errorMessage)
    } finally {
      setLoading(false)
    }
  }

  const renderChart = (message: ChatMessage) => {
    if (!message.results || message.results.length === 0) return null

    const chartType = message.chartType || 'table'
    const data = message.results

    if (chartType === 'bar') {
      // Determine if horizontal or vertical
      const firstKey = Object.keys(data[0])[0]
      const secondKey = Object.keys(data[0])[1]
      const isNumeric = typeof data[0][secondKey] === 'number'

      if (isNumeric && data.length <= 10) {
        return (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis type="number" />
              <YAxis dataKey={firstKey} type="category" width={150} />
              <Tooltip formatter={(value: number) => (typeof value === 'number' ? formatCurrency(value) : value)} />
              <Bar dataKey={secondKey} fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        )
      } else {
        return (
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={data}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey={firstKey} />
              <YAxis />
              <Tooltip formatter={(value: number) => (typeof value === 'number' ? formatCurrency(value) : value)} />
              <Bar dataKey={secondKey} fill="#8884d8" />
            </BarChart>
          </ResponsiveContainer>
        )
      }
    }

    if (chartType === 'line') {
      const firstKey = Object.keys(data[0])[0]
      const secondKey = Object.keys(data[0])[1]
      return (
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey={firstKey} />
            <YAxis />
            <Tooltip formatter={(value: number) => (typeof value === 'number' ? formatCurrency(value) : value)} />
            <Line type="monotone" dataKey={secondKey} stroke="#8884d8" />
          </LineChart>
        </ResponsiveContainer>
      )
    }

    if (chartType === 'pie') {
      const firstKey = Object.keys(data[0])[0]
      const secondKey = Object.keys(data[0])[1]
      return (
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              label={({ [firstKey]: label, [secondKey]: value, percent }) =>
                `${label} ${(percent * 100).toFixed(0)}%`
              }
              outerRadius={80}
              fill="#8884d8"
              dataKey={secondKey}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value: number) => formatCurrency(value)} />
          </PieChart>
        </ResponsiveContainer>
      )
    }

    return null
  }

  return (
    <MainLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Chat with Data</h1>
          <p className="text-muted-foreground">Ask questions about your invoice data in natural language</p>
        </div>

        {/* Chat Input */}
        <Card>
          <CardContent className="p-6">
            <form onSubmit={handleSubmit} className="flex gap-2">
              <Input
                placeholder="e.g., What's the total spend in the last 90 days?"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                disabled={loading}
                className="flex-1"
              />
              <Button type="submit" disabled={loading || !query.trim()}>
                <Send className="h-4 w-4 mr-2" />
                {loading ? 'Processing...' : 'Send'}
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Chat Messages */}
        <div className="space-y-4">
          {messages.length === 0 && (
            <Card>
              <CardContent className="p-12 text-center text-muted-foreground">
                <Database className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p className="text-lg font-medium mb-2">Start a conversation by asking a question about your data</p>
                <p className="text-sm mb-6">Ask questions in natural language about invoices, vendors, customers, payments, and spending</p>
                <div className="mt-6 text-left space-y-4">
                  <div>
                    <p className="font-semibold mb-2 text-foreground">📊 Spending & Totals:</p>
                    <ul className="list-disc list-inside space-y-1 text-sm">
                      <li>&quot;What&apos;s the total spend this year?&quot;</li>
                      <li>&quot;Show me total spending by month&quot;</li>
                      <li>&quot;What&apos;s the average invoice amount?&quot;</li>
                      <li>&quot;How much did we spend on Infrastructure?&quot;</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold mb-2 text-foreground">🏢 Vendors & Customers:</p>
                    <ul className="list-disc list-inside space-y-1 text-sm">
                      <li>&quot;List top 5 vendors by total spend&quot;</li>
                      <li>&quot;Which vendor has the most invoices?&quot;</li>
                      <li>&quot;Show all customers and their total invoice amounts&quot;</li>
                      <li>&quot;What vendors did we pay in January 2024?&quot;</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold mb-2 text-foreground">📋 Invoices:</p>
                    <ul className="list-disc list-inside space-y-1 text-sm">
                      <li>&quot;Show all pending invoices&quot;</li>
                      <li>&quot;List overdue invoices&quot;</li>
                      <li>&quot;How many invoices were paid in 2024?&quot;</li>
                      <li>&quot;Show invoices with amount greater than $10,000&quot;</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold mb-2 text-foreground">💰 Payments:</p>
                    <ul className="list-disc list-inside space-y-1 text-sm">
                      <li>&quot;Show all payments made by wire transfer&quot;</li>
                      <li>&quot;What&apos;s the total amount paid this year?&quot;</li>
                      <li>&quot;List failed payments&quot;</li>
                      <li>&quot;Show payment methods and their counts&quot;</li>
                    </ul>
                  </div>
                  <div>
                    <p className="font-semibold mb-2 text-foreground">📦 Categories & Line Items:</p>
                    <ul className="list-disc list-inside space-y-1 text-sm">
                      <li>&quot;Show spending by category&quot;</li>
                      <li>&quot;What categories have the highest spending?&quot;</li>
                      <li>&quot;List all line items for a specific invoice&quot;</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          )}

          {messages.map((message, index) => (
            <div key={index} className="space-y-4">
              {/* User Query */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Your Question</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm">{message.query}</p>
                </CardContent>
              </Card>

              {/* SQL Query */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base flex items-center gap-2">
                    <Code className="h-4 w-4" />
                    Generated SQL
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <pre className="bg-muted p-4 rounded-md overflow-x-auto text-sm">
                    <code>{message.sql}</code>
                  </pre>
                </CardContent>
              </Card>

              {/* Results */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-base">Results</CardTitle>
                  <CardDescription>{message.results.length} row(s) returned</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Chart */}
                  {message.chartType && message.chartType !== 'table' && renderChart(message)}

                  {/* Table */}
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead className="border-b bg-muted/50">
                        <tr>
                          {message.results.length > 0 &&
                            Object.keys(message.results[0]).map((key) => (
                              <th key={key} className="px-4 py-2 text-left font-medium">
                                {key}
                              </th>
                            ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y">
                        {message.results.map((row, rowIndex) => (
                          <tr key={rowIndex} className="hover:bg-muted/50">
                            {Object.values(row).map((value: any, colIndex) => (
                              <td key={colIndex} className="px-4 py-2">
                                {typeof value === 'number' && value > 1000
                                  ? formatCurrency(value)
                                  : String(value)}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </MainLayout>
  )
}


