import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

router.get('/', async (req, res) => {
  const {
    search,
    status,
    vendor_id,
    customer_id,
    startDate,
    endDate,
    page = '1',
    limit = '50',
    sortBy = 'invoice_date',
    sortOrder = 'desc',
  } = req.query;

  const pageNum = parseInt(page as string, 10);
  const limitNum = parseInt(limit as string, 10);
  const skip = (pageNum - 1) * limitNum;

  const where: any = {};

  if (search) {
    where.OR = [
      { invoice_number: { contains: search as string, mode: 'insensitive' } },
      { vendor: { name: { contains: search as string, mode: 'insensitive' } } },
      { customer: { name: { contains: search as string, mode: 'insensitive' } } },
    ];
  }

  if (status) {
    where.status = status;
  }

  if (vendor_id) {
    where.vendor_id = vendor_id;
  }

  if (customer_id) {
    where.customer_id = customer_id;
  }

  if (startDate || endDate) {
    where.invoice_date = {};
    if (startDate) {
      where.invoice_date.gte = new Date(startDate as string);
    }
    if (endDate) {
      where.invoice_date.lte = new Date(endDate as string);
    }
  }

  const [invoices, total] = await Promise.all([
    prisma.invoice.findMany({
      where,
      include: {
        vendor: {
          select: {
            name: true,
            vendor_id: true,
          },
        },
        customer: {
          select: {
            name: true,
            customer_id: true,
          },
        },
      },
      orderBy: {
        [sortBy as string]: sortOrder as 'asc' | 'desc',
      },
      skip,
      take: limitNum,
    }),
    prisma.invoice.count({ where }),
  ]);

  res.json({
    invoices: invoices.map((inv) => ({
      invoice_id: inv.invoice_id,
      invoice_number: inv.invoice_number,
      vendor: inv.vendor.name,
      vendor_id: inv.vendor.vendor_id,
      customer: inv.customer.name,
      customer_id: inv.customer.customer_id,
      invoice_date: inv.invoice_date,
      due_date: inv.due_date,
      status: inv.status,
      total_amount: Number(inv.total_amount),
      currency: inv.currency,
    })),
    pagination: {
      page: pageNum,
      limit: limitNum,
      total,
      totalPages: Math.ceil(total / limitNum),
    },
  });
});

export { router as invoicesRouter };

