import { integer, pgTable, varchar, text } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
export const usersTable= pgTable('users', {
    id: integer().primaryKey().generatedAlwaysAsIdentity(),
    name: varchar({length:255}).notNull(),
    email: varchar({length:255}).notNull().unique(),
    password: varchar({length:255}).notNull(),
    role: varchar({length:50}).notNull().default('user'),
    address: text(),
});

export const createUserSchema = createInsertSchema(usersTable).omit({ role:true});

export const loginSchema = createInsertSchema(usersTable).pick({ email:true, password:true });