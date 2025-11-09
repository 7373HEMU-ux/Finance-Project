import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

router.get('/', async (req, res) => {
  // Get all invoices (all-time)
  const invoices = await prisma.invoice.findMany({
    select: {
      invoice_date: true,
      total_amount: true,
    },
    orderBy: {
      invoice_date: 'asc',
    },
  });

  // Group by month
  const monthlyData = new Map<string, { count: number; total: number }>();

  invoices.forEach((invoice) => {
    const month = invoice.invoice_date.toISOString().substring(0, 7); // YYYY-MM
    const existing = monthlyData.get(month) || { count: 0, total: 0 };
    monthlyData.set(month, {
      count: existing.count + 1,
      total: existing.total + Number(invoice.total_amount),
    });
  });

  // Convert to array format
  const trends = Array.from(monthlyData.entries()).map(([month, data]) => ({
    month,
    invoiceCount: data.count,
    totalSpend: data.total,
  }));

  res.json(trends);
});

export { router as invoiceTrendsRouter };

