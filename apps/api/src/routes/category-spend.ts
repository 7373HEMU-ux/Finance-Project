import { Router } from 'express';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

router.get('/', async (req, res) => {
  const lineItems = await prisma.lineItem.findMany({
    select: {
      category: true,
      amount: true,
    },
  });

  const categorySpend = new Map<string, number>();

  lineItems.forEach((item) => {
    const existing = categorySpend.get(item.category) || 0;
    categorySpend.set(item.category, existing + Number(item.amount));
  });

  const result = Array.from(categorySpend.entries()).map(([category, total]) => ({
    category,
    totalSpend: total,
  }));

  res.json(result);
});

export { router as categorySpendRouter };

