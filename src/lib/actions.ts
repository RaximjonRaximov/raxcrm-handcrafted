'use server';

import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';
import bcrypt from 'bcryptjs';
import { prisma } from './prisma';
import { auth } from './auth';
import {
  companySchema,
  contactSchema,
  dealSchema,
  taskSchema,
  noteSchema,
  eventSchema,
  invoiceSchema,
  userSchema,
} from './validations';
import { canEdit, canManageAll, canManageUsers } from './data';
import { Role, Prisma } from '@prisma/client';

async function getSessionUser() {
  const session = await auth();
  if (!session?.user?.id) throw new Error('Autentifikatsiya talab qilinadi');
  return session.user;
}

async function logActivity(action: string, entity: string, entityId?: string, details?: string) {
  const session = await auth();
  if (!session?.user?.id) return;
  await prisma.activityLog.create({
    data: {
      action,
      entity,
      entityId,
      details,
      userId: session.user.id,
    },
  });
}

function assertEdit(role?: Role) {
  if (!role || !canEdit(role)) throw new Error('Ruxsat yo‘q');
}

function assertManageAll(role?: Role) {
  if (!role || !canManageAll(role)) throw new Error('Ruxsat yo‘q');
}

export async function createCompany(formData: FormData) {
  const user = await getSessionUser();
  assertEdit(user.role);
  const raw = Object.fromEntries(formData.entries());
  const parsed = companySchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.errors.map((e) => e.message).join(', '));

  const exists = await prisma.company.findUnique({ where: { slug: parsed.data.slug } });
  if (exists) throw new Error('Bu slug allaqachon mavjud');

  const company = await prisma.company.create({ data: parsed.data });
  await logActivity('CREATE', 'Company', company.id, company.name);
  revalidatePath('/companies');
  redirect(`/companies/${company.id}`);
}

export async function updateCompany(id: string, formData: FormData) {
  const user = await getSessionUser();
  assertEdit(user.role);
  const raw = Object.fromEntries(formData.entries());
  const parsed = companySchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.errors.map((e) => e.message).join(', '));

  await prisma.company.update({ where: { id }, data: parsed.data });
  await logActivity('UPDATE', 'Company', id, parsed.data.name);
  revalidatePath('/companies');
  revalidatePath(`/companies/${id}`);
  redirect(`/companies/${id}`);
}

export async function deleteCompany(id: string) {
  const user = await getSessionUser();
  assertManageAll(user.role);
  await prisma.company.delete({ where: { id } });
  await logActivity('DELETE', 'Company', id);
  revalidatePath('/companies');
}

export async function createContact(formData: FormData) {
  const user = await getSessionUser();
  assertEdit(user.role);
  const raw = Object.fromEntries(formData.entries());
  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.errors.map((e) => e.message).join(', '));

  const data = { ...parsed.data, companyId: parsed.data.companyId || undefined };
  const contact = await prisma.contact.create({ data });
  await logActivity('CREATE', 'Contact', contact.id, `${contact.firstName} ${contact.lastName || ''}`);
  revalidatePath('/contacts');
  redirect(`/contacts/${contact.id}`);
}

export async function updateContact(id: string, formData: FormData) {
  const user = await getSessionUser();
  assertEdit(user.role);
  const raw = Object.fromEntries(formData.entries());
  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.errors.map((e) => e.message).join(', '));

  const data = { ...parsed.data, companyId: parsed.data.companyId || undefined };
  await prisma.contact.update({ where: { id }, data });
  await logActivity('UPDATE', 'Contact', id);
  revalidatePath('/contacts');
  revalidatePath(`/contacts/${id}`);
  redirect(`/contacts/${id}`);
}

export async function deleteContact(id: string) {
  const user = await getSessionUser();
  assertManageAll(user.role);
  await prisma.contact.delete({ where: { id } });
  await logActivity('DELETE', 'Contact', id);
  revalidatePath('/contacts');
}

export async function createDeal(formData: FormData) {
  const user = await getSessionUser();
  assertEdit(user.role);
  const raw = Object.fromEntries(formData.entries());
  const parsed = dealSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.errors.map((e) => e.message).join(', '));

  const data = {
    ...parsed.data,
    companyId: parsed.data.companyId || undefined,
    contactId: parsed.data.contactId || undefined,
    ownerId: user.id,
  };
  const deal = await prisma.deal.create({ data });
  await logActivity('CREATE', 'Deal', deal.id, deal.title);
  revalidatePath('/deals');
  redirect(`/deals/${deal.id}`);
}

export async function updateDeal(id: string, formData: FormData) {
  const user = await getSessionUser();
  assertEdit(user.role);
  const raw = Object.fromEntries(formData.entries());
  const parsed = dealSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.errors.map((e) => e.message).join(', '));

  const existing = await prisma.deal.findUnique({ where: { id } });
  if (!existing) throw new Error('Bitim topilmadi');
  if (existing.ownerId !== user.id && !canManageAll(user.role)) throw new Error('Ruxsat yo‘q');

  const data = {
    ...parsed.data,
    companyId: parsed.data.companyId || undefined,
    contactId: parsed.data.contactId || undefined,
  };
  await prisma.deal.update({ where: { id }, data });
  await logActivity('UPDATE', 'Deal', id, `${parsed.data.title} → ${parsed.data.status}`);
  revalidatePath('/deals');
  revalidatePath(`/deals/${id}`);
  redirect(`/deals/${id}`);
}

export async function updateDealStatus(id: string, status: string) {
  const user = await getSessionUser();
  assertEdit(user.role);
  const existing = await prisma.deal.findUnique({ where: { id } });
  if (!existing) throw new Error('Bitim topilmadi');
  if (existing.ownerId !== user.id && !canManageAll(user.role)) throw new Error('Ruxsat yo‘q');

  await prisma.deal.update({ where: { id }, data: { status: status as any } });
  await logActivity('STATUS_CHANGE', 'Deal', id, status);
  revalidatePath('/deals');
  revalidatePath(`/deals/${id}`);
}

export async function deleteDeal(id: string) {
  const user = await getSessionUser();
  assertManageAll(user.role);
  await prisma.deal.delete({ where: { id } });
  await logActivity('DELETE', 'Deal', id);
  revalidatePath('/deals');
}

export async function createTask(formData: FormData) {
  const user = await getSessionUser();
  assertEdit(user.role);
  const raw = Object.fromEntries(formData.entries());
  const parsed = taskSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.errors.map((e) => e.message).join(', '));

  const data = {
    ...parsed.data,
    dealId: parsed.data.dealId || undefined,
    assignedToId: parsed.data.assignedToId || undefined,
  };
  const task = await prisma.task.create({ data });
  await logActivity('CREATE', 'Task', task.id, task.title);
  revalidatePath('/tasks');
  redirect('/tasks');
}

export async function updateTask(id: string, formData: FormData) {
  const user = await getSessionUser();
  assertEdit(user.role);
  const raw = Object.fromEntries(formData.entries());
  const parsed = taskSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.errors.map((e) => e.message).join(', '));

  const current = await prisma.task.findUnique({ where: { id } });
  if (!current) throw new Error('Vazifa topilmadi');

  const completedAt = parsed.data.status === 'DONE' && current.status !== 'DONE' ? new Date() : current.completedAt;
  const data = {
    ...parsed.data,
    dealId: parsed.data.dealId || undefined,
    assignedToId: parsed.data.assignedToId || undefined,
    completedAt,
  };
  await prisma.task.update({ where: { id }, data });
  await logActivity('UPDATE', 'Task', id, parsed.data.title);
  revalidatePath('/tasks');
  redirect('/tasks');
}

export async function deleteTask(id: string) {
  const user = await getSessionUser();
  assertManageAll(user.role);
  await prisma.task.delete({ where: { id } });
  await logActivity('DELETE', 'Task', id);
  revalidatePath('/tasks');
}

export async function createNote(formData: FormData) {
  const user = await getSessionUser();
  assertEdit(user.role);
  const raw = Object.fromEntries(formData.entries());
  const parsed = noteSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.errors.map((e) => e.message).join(', '));

  const note = await prisma.note.create({
    data: {
      content: parsed.data.content,
      authorId: user.id,
      dealId: parsed.data.dealId,
      contactId: parsed.data.contactId,
      companyId: parsed.data.companyId,
    },
  });
  await logActivity('CREATE', 'Note', note.id);
  if (parsed.data.dealId) revalidatePath(`/deals/${parsed.data.dealId}`);
  if (parsed.data.contactId) revalidatePath(`/contacts/${parsed.data.contactId}`);
  if (parsed.data.companyId) revalidatePath(`/companies/${parsed.data.companyId}`);
}

export async function createEvent(formData: FormData) {
  const user = await getSessionUser();
  assertEdit(user.role);
  const raw = Object.fromEntries(formData.entries());
  const parsed = eventSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.errors.map((e) => e.message).join(', '));

  const event = await prisma.event.create({
    data: { ...parsed.data, createdById: user.id },
  });
  await logActivity('CREATE', 'Event', event.id, event.title);
  revalidatePath('/calendar');
  redirect('/calendar');
}

export async function updateEvent(id: string, formData: FormData) {
  const user = await getSessionUser();
  assertEdit(user.role);
  const raw = Object.fromEntries(formData.entries());
  const parsed = eventSchema.safeParse(raw);
  if (!parsed.success) throw new Error(parsed.error.errors.map((e) => e.message).join(', '));

  const current = await prisma.event.findUnique({ where: { id } });
  if (!current) throw new Error('Tadbir topilmadi');
  if (current.createdById !== user.id && !canManageAll(user.role)) throw new Error('Ruxsat yo‘q');

  await prisma.event.update({ where: { id }, data: parsed.data });
  await logActivity('UPDATE', 'Event', id, parsed.data.title);
  revalidatePath('/calendar');
  redirect('/calendar');
}

export async function deleteEvent(id: string) {
  const user = await getSessionUser();
  const current = await prisma.event.findUnique({ where: { id } });
  if (!current) throw new Error('Tadbir topilmadi');
  if (current.createdById !== user.id && !canManageAll(user.role)) throw new Error('Ruxsat yo‘q');
  await prisma.event.delete({ where: { id } });
  await logActivity('DELETE', 'Event', id);
  revalidatePath('/calendar');
}

export async function createInvoice(formData: FormData) {
  const user = await getSessionUser();
  assertEdit(user.role);
  const raw = Object.fromEntries(formData.entries());

  const itemsJson = formData.get('items') as string;
  const items = itemsJson ? JSON.parse(itemsJson) : [];
  const parsed = invoiceSchema.safeParse({ ...raw, items });
  if (!parsed.success) throw new Error(parsed.error.errors.map((e) => e.message).join(', '));

  const { items: itemInputs, ...rest } = parsed.data;
  const subtotal = itemInputs.reduce((sum, item) => sum + Number(item.unitPrice) * Number(item.quantity), 0);
  const taxAmount = subtotal * (Number(rest.taxRate) / 100);
  const total = subtotal + taxAmount;

  const invoice = await prisma.$transaction(async (tx) => {
    const created = await tx.invoice.create({
      data: {
        ...rest,
        companyId: rest.companyId || undefined,
        contactId: rest.contactId || undefined,
        dealId: rest.dealId || undefined,
        subtotal,
        taxAmount,
        total,
      },
    });
    await tx.invoiceItem.createMany({
      data: itemInputs.map((item) => ({
        invoiceId: created.id,
        description: item.description,
        quantity: new Prisma.Decimal(item.quantity),
        unitPrice: new Prisma.Decimal(item.unitPrice),
        amount: new Prisma.Decimal(Number(item.quantity) * Number(item.unitPrice)),
      })),
    });
    return created;
  });

  await logActivity('CREATE', 'Invoice', invoice.id, invoice.number);
  revalidatePath('/invoices');
  redirect(`/invoices/${invoice.id}`);
}

export async function updateInvoiceStatus(id: string, formData: FormData) {
  const user = await getSessionUser();
  assertEdit(user.role);
  const status = formData.get('status') as string;
  await prisma.invoice.update({ where: { id }, data: { status: status as any } });
  await logActivity('STATUS_CHANGE', 'Invoice', id, status);
  revalidatePath('/invoices');
  revalidatePath(`/invoices/${id}`);
}

export async function deleteInvoice(id: string) {
  const user = await getSessionUser();
  assertManageAll(user.role);
  await prisma.invoice.delete({ where: { id } });
  await logActivity('DELETE', 'Invoice', id);
  revalidatePath('/invoices');
}

export async function createUser(formData: FormData) {
  const user = await getSessionUser();
  if (!canManageUsers(user.role)) throw new Error('Ruxsat yo‘q');

  const raw = Object.fromEntries(formData.entries());
  const parsed = userSchema.safeParse({
    ...raw,
    isActive: raw.isActive === 'on' || raw.isActive === 'true',
  });
  if (!parsed.success) throw new Error(parsed.error.errors.map((e) => e.message).join(', '));

  const { password, ...rest } = parsed.data;
  if (!password || password.length < 6) throw new Error('Parol kamida 6 ta belgi bo‘lishi kerak');

  const exists = await prisma.user.findUnique({ where: { email: rest.email } });
  if (exists) throw new Error('Bu email allaqachon ro‘yxatdan o‘tgan');

  const hashedPassword = await bcrypt.hash(password, 10);
  const newUser = await prisma.user.create({
    data: { ...rest, hashedPassword },
  });
  await logActivity('CREATE', 'User', newUser.id, newUser.email);
  revalidatePath('/admin/users');
  redirect('/admin/users');
}

export async function updateUser(id: string, formData: FormData) {
  const user = await getSessionUser();
  if (!canManageUsers(user.role)) throw new Error('Ruxsat yo‘q');

  const raw = Object.fromEntries(formData.entries());
  const parsed = userSchema.safeParse({
    ...raw,
    isActive: raw.isActive === 'on' || raw.isActive === 'true',
  });
  if (!parsed.success) throw new Error(parsed.error.errors.map((e) => e.message).join(', '));

  const { password, ...rest } = parsed.data;
  const data: any = { ...rest };
  if (password && password.length >= 6) data.hashedPassword = await bcrypt.hash(password, 10);

  await prisma.user.update({ where: { id }, data });
  await logActivity('UPDATE', 'User', id, rest.email);
  revalidatePath('/admin/users');
  redirect('/admin/users');
}

export async function toggleUserActive(id: string, isActive: boolean) {
  const user = await getSessionUser();
  if (!canManageUsers(user.role)) throw new Error('Ruxsat yo‘q');
  await prisma.user.update({ where: { id }, data: { isActive } });
  await logActivity('TOGGLE_ACTIVE', 'User', id, String(isActive));
  revalidatePath('/admin/users');
}
