import { prisma } from './prisma';
import { Prisma, DealStatus, TaskStatus, InvoiceStatus, Role } from '@prisma/client';

export type DashboardStats = {
  totalContacts: number;
  totalCompanies: number;
  totalDeals: number;
  totalRevenue: number;
  openTasks: number;
  wonDeals: number;
};

export async function getDashboardStats(): Promise<DashboardStats> {
  const [totalContacts, totalCompanies, totalDeals, wonDealsAgg, openTasksAgg, revenueAgg] =
    await Promise.all([
      prisma.contact.count(),
      prisma.company.count(),
      prisma.deal.count(),
      prisma.deal.aggregate({ _sum: { value: true }, where: { status: 'WON' } }),
      prisma.task.count({ where: { status: { in: ['TODO', 'IN_PROGRESS'] } } }),
      prisma.invoice.aggregate({ _sum: { total: true }, where: { status: 'PAID' } }),
    ]);

  return {
    totalContacts,
    totalCompanies,
    totalDeals,
    totalRevenue:
      Number(revenueAgg._sum.total ?? 0) + Number(wonDealsAgg._sum.value ?? 0),
    openTasks: openTasksAgg,
    wonDeals: await prisma.deal.count({ where: { status: 'WON' } }),
  };
}

export async function getDealsByStatus() {
  const rows = await prisma.deal.groupBy({ by: ['status'], _sum: { value: true }, _count: { status: true } });
  return rows.map((r) => ({ status: r.status, value: Number(r._sum.value ?? 0), count: r._count.status }));
}

export async function getMonthlyRevenue() {
  const invoices = await prisma.invoice.findMany({
    where: { status: 'PAID' },
    select: { updatedAt: true, total: true },
  });
  // Note: paidAt field not in schema; use updatedAt as proxy
  const map = new Map<string, number>();
  invoices.forEach((inv) => {
    const key = new Date(inv.updatedAt).toISOString().slice(0, 7);
    map.set(key, (map.get(key) ?? 0) + Number(inv.total));
  });
  return Array.from(map.entries())
    .map(([month, total]) => ({ month, total }))
    .sort((a, b) => a.month.localeCompare(b.month));
}

export async function getRecentActivities(limit = 10) {
  return prisma.activityLog.findMany({
    orderBy: { createdAt: 'desc' },
    take: limit,
    include: { user: { select: { name: true } } },
  });
}

export type ContactWithCompany = Awaited<ReturnType<typeof getContacts>>[number];

export async function getContacts(search?: string) {
  const where: Prisma.ContactWhereInput = search
    ? {
        OR: [
          { firstName: { contains: search, mode: 'insensitive' } },
          { lastName: { contains: search, mode: 'insensitive' } },
          { email: { contains: search, mode: 'insensitive' } },
        ],
      }
    : {};
  return prisma.contact.findMany({
    where,
    include: { company: true },
    orderBy: { createdAt: 'desc' },
  });
}

export async function getContactById(id: string) {
  return prisma.contact.findUnique({
    where: { id },
    include: {
      company: true,
      deals: true,
      notes: { include: { author: { select: { name: true } } }, orderBy: { createdAt: 'desc' } },
    },
  });
}

export type CompanyWithContacts = Awaited<ReturnType<typeof getCompanies>>[number];

export async function getCompanies(search?: string) {
  const where: Prisma.CompanyWhereInput = search
    ? {
        OR: [
          { name: { contains: search, mode: 'insensitive' } },
          { industry: { contains: search, mode: 'insensitive' } },
        ],
      }
    : {};
  return prisma.company.findMany({
    where,
    include: { _count: { select: { contacts: true, deals: true } } },
    orderBy: { createdAt: 'desc' },
  });
}

export async function getCompanyById(id: string) {
  return prisma.company.findUnique({
    where: { id },
    include: {
      contacts: true,
      deals: true,
      notes: { include: { author: { select: { name: true } } }, orderBy: { createdAt: 'desc' } },
    },
  });
}

export type DealFull = Awaited<ReturnType<typeof getDealById>>;
export type DealListItem = Awaited<ReturnType<typeof getDeals>>[number];

export async function getDeals(status?: DealStatus, search?: string) {
  const where: Prisma.DealWhereInput = {};
  if (status) where.status = status;
  if (search) {
    where.OR = [
      { title: { contains: search, mode: 'insensitive' } },
      { company: { name: { contains: search, mode: 'insensitive' } } },
    ];
  }
  return prisma.deal.findMany({
    where,
    include: { company: true, contact: true, owner: { select: { name: true, email: true } }, _count: { select: { tasks: true } } },
    orderBy: { updatedAt: 'desc' },
  });
}

export async function getDealById(id: string) {
  return prisma.deal.findUnique({
    where: { id },
    include: {
      company: true,
      contact: true,
      owner: { select: { name: true, email: true } },
      tasks: { include: { assignedTo: { select: { name: true } } }, orderBy: { dueDate: 'asc' } },
      notes: { include: { author: { select: { name: true } } }, orderBy: { createdAt: 'desc' } },
      invoices: true,
    },
  });
}

export async function getTasks(status?: TaskStatus, priority?: string, assignedToId?: string) {
  const where: Prisma.TaskWhereInput = {};
  if (status) where.status = status;
  if (priority) where.priority = priority as any;
  if (assignedToId) where.assignedToId = assignedToId;
  return prisma.task.findMany({
    where,
    include: { deal: { select: { id: true, title: true } }, assignedTo: { select: { name: true } } },
    orderBy: [{ priority: 'desc' }, { dueDate: 'asc' }],
  });
}

export async function getTaskById(id: string) {
  return prisma.task.findUnique({
    where: { id },
    include: { deal: { select: { title: true } }, assignedTo: { select: { name: true, email: true } } },
  });
}

export type InvoiceFull = Awaited<ReturnType<typeof getInvoiceById>>;

export async function getInvoices(status?: InvoiceStatus, search?: string) {
  const where: Prisma.InvoiceWhereInput = {};
  if (status) where.status = status;
  if (search) {
    where.OR = [
      { number: { contains: search, mode: 'insensitive' } },
      { company: { name: { contains: search, mode: 'insensitive' } } },
    ];
  }
  return prisma.invoice.findMany({
    where,
    include: { company: true, contact: true, deal: { select: { id: true, title: true } }, _count: { select: { items: true } } },
    orderBy: { issueDate: 'desc' },
  });
}

export async function getInvoiceById(id: string) {
  return prisma.invoice.findUnique({
    where: { id },
    include: {
      company: true,
      contact: true,
      deal: { select: { id: true, title: true } },
      items: true,
    },
  });
}

export async function getEvents(start: Date, end: Date) {
  return prisma.event.findMany({
    where: { start: { gte: start }, end: { lte: end } },
    include: { createdBy: { select: { name: true } } },
    orderBy: { start: 'asc' },
  });
}

export async function getUpcomingEvents(limit = 10) {
  return prisma.event.findMany({
    where: { start: { gte: new Date() } },
    include: { createdBy: { select: { name: true } } },
    orderBy: { start: 'asc' },
    take: limit,
  });
}

export async function getUsers() {
  return prisma.user.findMany({
    select: { id: true, name: true, email: true, role: true, isActive: true, createdAt: true, _count: { select: { assignedTasks: true, createdDeals: true } } },
    orderBy: { createdAt: 'desc' },
  });
}

export async function getUserById(id: string) {
  return prisma.user.findUnique({ where: { id } });
}

export async function getUserByEmail(email: string) {
  return prisma.user.findUnique({ where: { email } });
}

export function canManageUsers(role: Role) {
  return role === 'ADMIN';
}

export function canManageAll(role: Role) {
  return role === 'ADMIN' || role === 'MANAGER';
}

export function canEdit(role: Role) {
  return role === 'ADMIN' || role === 'MANAGER' || role === 'SALES';
}

export function canView(role: Role) {
  return true;
}
