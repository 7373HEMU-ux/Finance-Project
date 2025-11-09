import { PrismaClient } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

interface InvoiceData {
  invoice_id: string;
  invoice_number: string;
  vendor: {
    vendor_id: string;
    name: string;
    contact_email?: string;
    contact_phone?: string;
  };
  customer: {
    customer_id: string;
    name: string;
    contact_email?: string;
  };
  invoice_date: string;
  due_date: string;
  status: string;
  total_amount: number;
  currency: string;
  line_items: Array<{
    line_item_id: string;
    description: string;
    category: string;
    quantity: number;
    unit_price: number;
    amount: number;
  }>;
  payments: Array<{
    payment_id: string;
    payment_date: string;
    amount: number;
    payment_method: string;
    status: string;
  }>;
}

async function main() {
  console.log('🌱 Seeding database...');

  // Read JSON file
  // Path from apps/api/prisma/seed.ts to data/Analytics_Test_Data.json
  const jsonPath = path.join(__dirname, '../../../data/Analytics_Test_Data.json');
  const jsonData = JSON.parse(fs.readFileSync(jsonPath, 'utf-8')) as InvoiceData[];

  // Create vendors and customers first (with deduplication)
  const vendorMap = new Map<string, string>();
  const customerMap = new Map<string, string>();

  for (const invoice of jsonData) {
    // Handle vendor
    if (!vendorMap.has(invoice.vendor.vendor_id)) {
      const vendor = await prisma.vendor.upsert({
        where: { vendor_id: invoice.vendor.vendor_id },
        update: {},
        create: {
          vendor_id: invoice.vendor.vendor_id,
          name: invoice.vendor.name,
          contact_email: invoice.vendor.contact_email,
          contact_phone: invoice.vendor.contact_phone,
        },
      });
      vendorMap.set(invoice.vendor.vendor_id, vendor.vendor_id);
    }

    // Handle customer
    if (!customerMap.has(invoice.customer.customer_id)) {
      const customer = await prisma.customer.upsert({
        where: { customer_id: invoice.customer.customer_id },
        update: {},
        create: {
          customer_id: invoice.customer.customer_id,
          name: invoice.customer.name,
          contact_email: invoice.customer.contact_email,
        },
      });
      customerMap.set(invoice.customer.customer_id, customer.customer_id);
    }
  }

  // Create invoices with line items and payments
  for (const invoice of jsonData) {
    const invoiceRecord = await prisma.invoice.upsert({
      where: { invoice_number: invoice.invoice_number },
      update: {},
      create: {
        invoice_id: invoice.invoice_id,
        invoice_number: invoice.invoice_number,
        vendor_id: invoice.vendor.vendor_id,
        customer_id: invoice.customer.customer_id,
        invoice_date: new Date(invoice.invoice_date),
        due_date: new Date(invoice.due_date),
        status: invoice.status as any,
        total_amount: invoice.total_amount,
        currency: invoice.currency,
      },
    });

    // Create line items
    for (const lineItem of invoice.line_items) {
      await prisma.lineItem.upsert({
        where: { line_item_id: lineItem.line_item_id },
        update: {},
        create: {
          line_item_id: lineItem.line_item_id,
          invoice_id: invoiceRecord.invoice_id,
          description: lineItem.description,
          category: lineItem.category,
          quantity: lineItem.quantity,
          unit_price: lineItem.unit_price,
          amount: lineItem.amount,
        },
      });
    }

    // Create payments
    for (const payment of invoice.payments) {
      await prisma.payment.upsert({
        where: { payment_id: payment.payment_id },
        update: {},
        create: {
          payment_id: payment.payment_id,
          invoice_id: invoiceRecord.invoice_id,
          payment_date: new Date(payment.payment_date),
          amount: payment.amount,
          payment_method: payment.payment_method as any,
          status: payment.status as any,
        },
      });
    }
  }

  console.log('✅ Database seeded successfully!');
}

main()
  .catch((e) => {
    console.error('❌ Error seeding database:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

