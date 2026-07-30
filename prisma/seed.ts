import { PrismaClient, Role, DealStatus, TaskStatus, TaskPriority, InvoiceStatus } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  await prisma.activityLog.deleteMany();
  await prisma.invoiceItem.deleteMany();
  await prisma.invoice.deleteMany();
  await prisma.note.deleteMany();
  await prisma.task.deleteMany();
  await prisma.deal.deleteMany();
  await prisma.contact.deleteMany();
  await prisma.event.deleteMany();
  await prisma.company.deleteMany();
  await prisma.user.deleteMany();

  const adminPassword = await bcrypt.hash('admin123', 10);
  const managerPassword = await bcrypt.hash('manager123', 10);
  const salesPassword = await bcrypt.hash('sales123', 10);
  const viewerPassword = await bcrypt.hash('viewer123', 10);

  const admin = await prisma.user.create({
    data: { name: 'Admin User', email: 'admin@raxcrm.uz', hashedPassword: adminPassword, role: Role.ADMIN },
  });
  const manager = await prisma.user.create({
    data: { name: 'Manager User', email: 'manager@raxcrm.uz', hashedPassword: managerPassword, role: Role.MANAGER },
  });
  const sales = await prisma.user.create({
    data: { name: 'Sales Rep', email: 'sales@raxcrm.uz', hashedPassword: salesPassword, role: Role.SALES },
  });
  const viewer = await prisma.user.create({
    data: { name: 'Viewer User', email: 'viewer@raxcrm.uz', hashedPassword: viewerPassword, role: Role.VIEWER },
  });

  const companyData = [
    { name: 'Tashkent IT Solutions', slug: 'tashkent-it-solutions', industry: 'Technology', city: 'Tashkent', country: 'Uzbekistan' },
    { name: 'Samarkand Ceramics', slug: 'samarkand-ceramics', industry: 'Manufacturing', city: 'Samarkand', country: 'Uzbekistan' },
    { name: 'Bukhara Textiles', slug: 'bukhara-textiles', industry: 'Textile', city: 'Bukhara', country: 'Uzbekistan' },
    { name: 'Fergana Logistics', slug: 'fergana-logistics', industry: 'Logistics', city: 'Fergana', country: 'Uzbekistan' },
    { name: 'Khiva Export Co', slug: 'khiva-export-co', industry: 'Export', city: 'Khiva', country: 'Uzbekistan' },
    { name: 'Navoi Mining Group', slug: 'navoi-mining-group', industry: 'Mining', city: 'Navoi', country: 'Uzbekistan' },
    { name: 'Andijan Foods', slug: 'andijan-foods', industry: 'Food', city: 'Andijan', country: 'Uzbekistan' },
    { name: 'Namangan Auto Parts', slug: 'namangan-auto-parts', industry: 'Automotive', city: 'Namangan', country: 'Uzbekistan' },
  ];

  const companies = [] as any[];
  for (const c of companyData) {
    const created = await prisma.company.create({ data: c });
    companies.push(created);
  }

  const contactInputs = [
    { firstName: 'Aziz', lastName: 'Karimov', email: 'aziz@tashkentit.uz', phone: '+998901234567', jobTitle: 'CEO', companyIndex: 0 },
    { firstName: 'Dilnoza', lastName: 'Rakhmonova', email: 'dilnoza@tashkentit.uz', phone: '+998901234568', jobTitle: 'CTO', companyIndex: 0 },
    { firstName: 'Bekzod', lastName: 'Tursunov', email: 'bekzod@ceramics.uz', phone: '+998901234569', jobTitle: 'Director', companyIndex: 1 },
    { firstName: 'Nigora', lastName: 'Umarova', email: 'nigora@textiles.uz', phone: '+998901234570', jobTitle: 'Purchasing', companyIndex: 2 },
    { firstName: 'Jasur', lastName: 'Ismoilov', email: 'jasur@logistics.uz', phone: '+998901234571', jobTitle: 'Operations', companyIndex: 3 },
    { firstName: 'Gulnora', lastName: 'Ergasheva', email: 'gulnora@export.uz', phone: '+998901234572', jobTitle: 'Sales Lead', companyIndex: 4 },
    { firstName: 'Shavkat', lastName: 'Oripov', email: 'shavkat@mining.uz', phone: '+998901234573', jobTitle: 'Procurement', companyIndex: 5 },
    { firstName: 'Malika', lastName: 'Bozorova', email: 'malika@foods.uz', phone: '+998901234574', jobTitle: 'Marketing', companyIndex: 6 },
    { firstName: 'Rustam', lastName: 'Qodirov', email: 'rustam@autoparts.uz', phone: '+998901234575', jobTitle: 'Manager', companyIndex: 7 },
    { firstName: 'Zarina', lastName: 'Saidova', email: 'zarina@tashkentit.uz', phone: '+998901234576', jobTitle: 'Designer', companyIndex: 0 },
  ];

  const contacts = [] as any[];
  for (const c of contactInputs) {
    const created = await prisma.contact.create({
      data: {
        firstName: c.firstName,
        lastName: c.lastName,
        email: c.email,
        phone: c.phone,
        jobTitle: c.jobTitle,
        companyId: companies[c.companyIndex].id,
      },
    });
    contacts.push(created);
  }

  const dealInputs = [
    { title: 'IT Infrastructure Upgrade', value: 120000000, status: DealStatus.NEGOTIATION, companyIndex: 0, contactIndex: 0, owner: manager.id, probability: 70 },
    { title: 'Ceramic Export Contract', value: 85000000, status: DealStatus.PROPOSAL, companyIndex: 1, contactIndex: 2, owner: sales.id, probability: 50 },
    { title: 'Textile Supply Agreement', value: 45000000, status: DealStatus.QUALIFIED, companyIndex: 2, contactIndex: 3, owner: sales.id, probability: 40 },
    { title: 'Logistics Partnership', value: 220000000, status: DealStatus.WON, companyIndex: 3, contactIndex: 4, owner: manager.id, probability: 100 },
    { title: 'Export Broker Service', value: 60000000, status: DealStatus.LEAD, companyIndex: 4, contactIndex: 5, owner: sales.id, probability: 20 },
    { title: 'Mining Equipment Tender', value: 350000000, status: DealStatus.PROPOSAL, companyIndex: 5, contactIndex: 6, owner: admin.id, probability: 60 },
    { title: 'Food Packaging Deal', value: 38000000, status: DealStatus.LOST, companyIndex: 6, contactIndex: 7, owner: sales.id, probability: 0 },
    { title: 'Auto Parts Distribution', value: 95000000, status: DealStatus.NEGOTIATION, companyIndex: 7, contactIndex: 8, owner: manager.id, probability: 80 },
  ];

  const deals = [] as any[];
  for (const d of dealInputs) {
    const expectedClose = new Date();
    expectedClose.setMonth(expectedClose.getMonth() + (d.probability > 50 ? 1 : 2));
    const created = await prisma.deal.create({
      data: {
        title: d.title,
        value: d.value,
        currency: 'UZS',
        status: d.status,
        probability: d.probability,
        expectedClose,
        companyId: companies[d.companyIndex].id,
        contactId: contacts[d.contactIndex].id,
        ownerId: d.owner,
      },
    });
    deals.push(created);
  }

  const taskInputs = [
    { title: 'Prepare proposal for IT deal', status: TaskStatus.IN_PROGRESS, priority: TaskPriority.HIGH, assignedTo: manager.id, dealIndex: 0, dueOffset: 2 },
    { title: 'Call ceramic director', status: TaskStatus.TODO, priority: TaskPriority.MEDIUM, assignedTo: sales.id, dealIndex: 1, dueOffset: 1 },
    { title: 'Send textile catalog', status: TaskStatus.DONE, priority: TaskPriority.LOW, assignedTo: sales.id, dealIndex: 2, dueOffset: -1 },
    { title: 'Draft logistics contract', status: TaskStatus.TODO, priority: TaskPriority.URGENT, assignedTo: manager.id, dealIndex: 3, dueOffset: 3 },
    { title: 'Follow up export lead', status: TaskStatus.IN_PROGRESS, priority: TaskPriority.MEDIUM, assignedTo: sales.id, dealIndex: 4, dueOffset: 4 },
  ];

  for (const t of taskInputs) {
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + t.dueOffset);
    await prisma.task.create({
      data: {
        title: t.title,
        status: t.status,
        priority: t.priority,
        dueDate,
        assignedToId: t.assignedTo,
        dealId: deals[t.dealIndex].id,
      },
    });
  }

  const noteContents = [
    'First meeting went well. Need to send detailed proposal.',
    'Client asked for 15% discount. Escalate to manager.',
    'Follow-up call scheduled for next Monday.',
    'Competitor quoted lower. Emphasize service quality.',
    'Signed NDA. Ready to share technical specs.',
  ];

  for (let i = 0; i < noteContents.length; i++) {
    const deal = deals[i % deals.length];
    await prisma.note.create({
      data: {
        content: noteContents[i],
        authorId: sales.id,
        dealId: deal.id,
      },
    });
  }

  const eventInputs = [
    { title: 'Weekly team standup', start: 10, end: 11, allDay: false },
    { title: 'Client pitch - Tashkent IT', start: 14, end: 15, allDay: false },
    { title: 'Quarterly review', start: 9, end: 12, allDay: true },
  ];

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (const e of eventInputs) {
    const start = new Date(today);
    start.setHours(e.start);
    const end = new Date(today);
    end.setHours(e.end);
    await prisma.event.create({
      data: { title: e.title, start, end, allDay: e.allDay, createdById: manager.id },
    });
  }

  const invoiceInputs = [
    { number: 'INV-2026-0001', status: InvoiceStatus.PAID, dealIndex: 3, contactIndex: 4, companyIndex: 3, items: [{ description: 'Logistics consulting', quantity: 1, unitPrice: 50000000 }] },
    { number: 'INV-2026-0002', status: InvoiceStatus.SENT, dealIndex: 0, contactIndex: 0, companyIndex: 0, items: [{ description: 'Server setup', quantity: 2, unitPrice: 30000000 }, { description: 'Support (3 months)', quantity: 3, unitPrice: 10000000 }] },
    { number: 'INV-2026-0003', status: InvoiceStatus.OVERDUE, dealIndex: 2, contactIndex: 3, companyIndex: 2, items: [{ description: 'Fabric samples', quantity: 10, unitPrice: 2500000 }] },
  ];

  for (const inv of invoiceInputs) {
    const dueDate = new Date();
    dueDate.setDate(dueDate.getDate() + 14);
    const subtotal = inv.items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const taxRate = 12;
    const taxAmount = Math.round(subtotal * (taxRate / 100));
    const total = subtotal + taxAmount;
    const created = await prisma.invoice.create({
      data: {
        number: inv.number,
        status: inv.status,
        dueDate,
        subtotal,
        taxRate,
        taxAmount,
        total,
        dealId: deals[inv.dealIndex].id,
        contactId: contacts[inv.contactIndex].id,
        companyId: companies[inv.companyIndex].id,
      },
    });
    await prisma.invoiceItem.createMany({
      data: inv.items.map((item) => ({
        invoiceId: created.id,
        description: item.description,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        amount: item.unitPrice * item.quantity,
      })),
    });
  }

  await prisma.activityLog.createMany({
    data: [
      { action: 'SEED', entity: 'System', details: 'Database seeded with demo data', userId: admin.id },
      { action: 'LOGIN', entity: 'User', entityId: admin.id, details: 'Admin logged in during seed', userId: admin.id },
    ],
  });

  console.log('Seed complete.');
  console.log('Demo accounts:');
  console.log('  admin@raxcrm.uz / admin123');
  console.log('  manager@raxcrm.uz / manager123');
  console.log('  sales@raxcrm.uz / sales123');
  console.log('  viewer@raxcrm.uz / viewer123');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
