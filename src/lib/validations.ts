import { z } from 'zod';
import { Role, DealStatus, TaskStatus, TaskPriority, InvoiceStatus } from '@prisma/client';

export const signInSchema = z.object({
  email: z.string().email('To‘g‘ri email kiriting'),
  password: z.string().min(1, 'Parolni kiriting'),
});

export const userSchema = z.object({
  name: z.string().min(2, 'Ism kamida 2 ta belgi').max(100),
  email: z.string().email('To‘g‘ri email kiriting'),
  password: z.string().min(6, 'Parol kamida 6 ta belgi').optional().or(z.literal('')),
  role: z.nativeEnum(Role),
  isActive: z.boolean().default(true),
});

export const companySchema = z.object({
  name: z.string().min(2, 'Kompaniya nomi kamida 2 ta belgi').max(120),
  slug: z.string().min(2).max(60).regex(/^[a-z0-9-]+$/, 'Slug faqat kichik harf, raqam va tire bo‘lishi mumkin'),
  industry: z.string().max(60).optional().or(z.literal('')),
  website: z.string().url('To‘g‘ri URL kiriting').optional().or(z.literal('')),
  phone: z.string().max(40).optional().or(z.literal('')),
  email: z.string().email().optional().or(z.literal('')),
  address: z.string().max(200).optional().or(z.literal('')),
  city: z.string().max(60).optional().or(z.literal('')),
  country: z.string().max(60).optional().or(z.literal('')),
  description: z.string().max(2000).optional().or(z.literal('')),
});

export const contactSchema = z.object({
  firstName: z.string().min(2, 'Ism kamida 2 ta belgi').max(80),
  lastName: z.string().max(80).optional().or(z.literal('')),
  email: z.string().email().optional().or(z.literal('')),
  phone: z.string().max(40).optional().or(z.literal('')),
  jobTitle: z.string().max(80).optional().or(z.literal('')),
  source: z.string().max(60).optional().or(z.literal('')),
  status: z.string().max(30).default('active'),
  companyId: z.string().optional().or(z.literal('')),
  description: z.string().max(2000).optional().or(z.literal('')),
});

export const dealSchema = z.object({
  title: z.string().min(2, 'Sarlavha kamida 2 ta belgi').max(120),
  value: z.coerce.number().min(0, 'Qiymat manfiy bo‘lmasligi kerak'),
  currency: z.string().max(10).default('UZS'),
  status: z.nativeEnum(DealStatus),
  probability: z.coerce.number().min(0).max(100),
  expectedClose: z.coerce.date().optional(),
  companyId: z.string().optional().or(z.literal('')),
  contactId: z.string().optional().or(z.literal('')),
  description: z.string().max(2000).optional().or(z.literal('')),
});

export const taskSchema = z.object({
  title: z.string().min(2, 'Sarlavha kamida 2 ta belgi').max(160),
  description: z.string().max(2000).optional().or(z.literal('')),
  status: z.nativeEnum(TaskStatus),
  priority: z.nativeEnum(TaskPriority),
  dueDate: z.coerce.date().optional(),
  dealId: z.string().optional().or(z.literal('')),
  assignedToId: z.string().optional().or(z.literal('')),
});

export const noteSchema = z.object({
  content: z.string().min(1, 'Izoh matnini kiriting').max(4000),
  dealId: z.string().optional(),
  contactId: z.string().optional(),
  companyId: z.string().optional(),
});

export const eventSchema = z.object({
  title: z.string().min(2).max(160),
  description: z.string().max(2000).optional().or(z.literal('')),
  start: z.coerce.date(),
  end: z.coerce.date(),
  allDay: z.boolean().default(false),
  location: z.string().max(160).optional().or(z.literal('')),
});

export const invoiceSchema = z.object({
  number: z.string().min(1).max(40),
  dueDate: z.coerce.date(),
  status: z.nativeEnum(InvoiceStatus),
  notes: z.string().max(2000).optional().or(z.literal('')),
  taxRate: z.coerce.number().min(0).max(100).default(0),
  dealId: z.string().optional().or(z.literal('')),
  contactId: z.string().optional().or(z.literal('')),
  companyId: z.string().optional().or(z.literal('')),
  items: z.array(
    z.object({
      description: z.string().min(1).max(200),
      quantity: z.coerce.number().min(0).default(1),
      unitPrice: z.coerce.number().min(0),
    })
  ).min(1, 'Kamida bitta mahsulot/xizmat kiriting'),
});
