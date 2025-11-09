import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

router.get('/', async (req, res) => {
  // Total Spend (All-time)
  const totalSpend = await prisma.invoice.aggregate({
    _sum: {
      total_amount: true,
    },
  });

  // Total Invoices Processed (All-time)
  const totalInvoices = await prisma.invoice.count();

  // Documents Uploaded (total invoices in system)
  const documentsUploaded = await prisma.invoice.count();

  // Average Invoice Value (All-time)
  const avgInvoiceValue = await prisma.invoice.aggregate({
    _avg: {
      total_amount: true,
    },
  });

  res.json({
    totalSpend: Number(totalSpend._sum.total_amount || 0),
    totalInvoicesProcessed: totalInvoices,
    documentsUploaded,
    averageInvoiceValue: Number(avgInvoiceValue._avg.total_amount || 0),
  });
});

export { router as statsRouter };

