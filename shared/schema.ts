import { z } from "zod";

// Simple client-side types for localStorage MVP
export interface Goal {
  id: string;
  title: string;
  category: string;
  targetAmount: number;
  currentAmount: number;
  targetDate?: string;
  isPublic?: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface ProgressEntry {
  id: string;
  goalId: string;
  amount: number;
  note?: string;
  createdAt: string;
}

// Validation schemas
export const insertGoalSchema = z.object({
  title: z.string().min(1, "Goal title is required"),
  category: z.string().min(1, "Category is required"),
  targetAmount: z.number().min(1, "Target amount must be greater than 0"),
  targetDate: z.string().optional(),
});

export const insertProgressEntrySchema = z.object({
  goalId: z.string(),
  amount: z.number().min(0.01, "Amount must be greater than 0"),
  note: z.string().optional(),
});

export type InsertGoal = z.infer<typeof insertGoalSchema>;
export type InsertProgressEntry = z.infer<typeof insertProgressEntrySchema>;
