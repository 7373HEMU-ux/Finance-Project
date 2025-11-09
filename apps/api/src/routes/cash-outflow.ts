import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

router.get('/', async (req, res) => {
  const { startDate, endDate } = req.query;

  // Default: show next 90 days, or use provided dates
  const start = startDate ? new Date(startDate as string) : new Date();
  const end = endDate
    ? new Date(endDate as string)
    : new Date(Date.now() + 90 * 24 * 60 * 60 * 1000); // 90 days from now

  // Get pending and overdue invoices with due dates in the range
  // Also include invoices that are pending/overdue regardless of date if no date range specified
  const whereClause: any = {
    status: {
      in: ['pending', 'overdue'],
    },
  };

  // Only filter by date if dates are provided, otherwise show all pending/overdue
  if (startDate || endDate) {
    whereClause.due_date = {
      gte: start,
      lte: end,
    };
  } else {
    // If no date range, show all pending/overdue invoices (for historical data)
    // But prioritize future dates by ordering
    whereClause.due_date = {
      gte: new Date('2020-01-01'), // Include all dates from reasonable past
    };
  }

  const invoices = await prisma.invoice.findMany({
    where: whereClause,
    select: {
      due_date: true,
      total_amount: true,
      status: true,
    },
    orderBy: {
      due_date: 'asc',
    },
  });

  // Group by date
  const dailyOutflow = new Map<string, number>();

  invoices.forEach((invoice) => {
    const date = invoice.due_date.toISOString().split('T')[0]; // YYYY-MM-DD
    const existing = dailyOutflow.get(date) || 0;
    dailyOutflow.set(date, existing + Number(invoice.total_amount));
  });

  const result = Array.from(dailyOutflow.entries())
    .map(([date, amount]) => ({
      date,
      amount,
    }))
    .sort((a, b) => a.date.localeCompare(b.date)); // Ensure sorted by date

  res.json(result);
});

export { router as cashOutflowRouter };

