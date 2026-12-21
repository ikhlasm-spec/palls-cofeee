import { pgTable, text, integer, serial, jsonb, boolean } from 'drizzle-orm/pg-core';
import type { Category, Temperature } from '@/components/menu-data';
import type { Customer, Method, TransactionItem } from '@/lib/types';
export const menuItems = pgTable('menu_items', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  category: text('category').$type<Category>().notNull(),
  price: integer('price').notNull(),
  temperatures: jsonb('temperatures').$type<Temperature[]>().notNull(),
  largePrice: integer('large_price'),
  shots: boolean('shots').notNull().default(false),
  color: text('color').notNull(),
  art: text('art').notNull(),
});
export const customers = pgTable('customers', {
  id: text('id').primaryKey(),
  name: text('name').notNull(),
  nickname: text('nickname').notNull(),
  phone: text('phone').notNull().unique(),
  birthday: text('birthday').notNull(),
});
export const transactions = pgTable('transactions', {
  sequence: serial('sequence').primaryKey(),
  id: text('id').notNull().unique(),
  requestId: text('request_id').notNull().unique(),
  date: text('date').notNull(),
  items: jsonb('items').$type<TransactionItem[]>().notNull(),
  customer: jsonb('customer').$type<Customer | null>(),
  total: integer('total').notNull(),
  method: text('method').$type<Method>().notNull(),
  received: integer('received'),
  change: integer('change_amount'),
});
