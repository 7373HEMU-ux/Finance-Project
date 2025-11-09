import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

router.get('/top10', async (req, res) => {
  const vendors = await prisma.vendor.findMany({
    include: {
      invoices: {
        select: {
          total_amount: true,
        },
      },
    },
  });

  const vendorSpend = vendors
    .map((vendor) => ({
      vendor_id: vendor.vendor_id,
      name: vendor.name,
      totalSpend: vendor.invoices.reduce(
        (sum, inv) => sum + Number(inv.total_amount),
        0
      ),
    }))
    .sort((a, b) => b.totalSpend - a.totalSpend)
    .slice(0, 10);

  res.json(vendorSpend);
});

export { router as vendorsRouter };

