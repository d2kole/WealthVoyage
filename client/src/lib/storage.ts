import { Goal, ProgressEntry, InsertGoal, InsertProgressEntry, insertGoalSchema, insertProgressEntrySchema } from "@shared/schema";

const GOALS_KEY = "savings-tracker-goals";
const PROGRESS_KEY = "savings-tracker-progress";

// Simple localStorage-based storage for the MVP
export class GoalStorage {
  private generateId(): string {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
  }

  // Goal operations
  async getGoals(): Promise<Goal[]> {
    const stored = window.localStorage.getItem(GOALS_KEY);
    if (!stored) return [];
    
    try {
      return JSON.parse(stored);
    } catch {
      return [];
    }
  }

  async getGoal(id: string): Promise<Goal | undefined> {
    const goals = await this.getGoals();
    return goals.find(goal => goal.id === id);
  }

  async createGoal(goalData: InsertGoal): Promise<Goal> {
    // Validate input data
    const validatedData = insertGoalSchema.parse(goalData);
    
    const goals = await this.getGoals();
    const newGoal: Goal = {
      ...validatedData,
      id: this.generateId(),
      currentAmount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    
    goals.push(newGoal);
    window.localStorage.setItem(GOALS_KEY, JSON.stringify(goals));
    console.log('Goal created:', newGoal);
    return newGoal;
  }

  async updateGoal(id: string, updates: Partial<InsertGoal>): Promise<Goal | undefined> {
    const goals = await this.getGoals();
    const goalIndex = goals.findIndex(goal => goal.id === id);
    
    if (goalIndex === -1) return undefined;
    
    goals[goalIndex] = {
      ...goals[goalIndex],
      ...updates,
      updatedAt: new Date().toISOString(),
    };
    
    window.localStorage.setItem(GOALS_KEY, JSON.stringify(goals));
    console.log('Goal updated:', goals[goalIndex]);
    return goals[goalIndex];
  }

  async deleteGoal(id: string): Promise<boolean> {
    const goals = await this.getGoals();
    const filtered = goals.filter(goal => goal.id !== id);
    
    if (filtered.length === goals.length) return false;
    
    window.localStorage.setItem(GOALS_KEY, JSON.stringify(filtered));
    
    // Also remove associated progress entries
    const progress = await this.getProgressEntries();
    const filteredProgress = progress.filter(entry => entry.goalId !== id);
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(filteredProgress));
    
    console.log('Goal deleted:', id);
    return true;
  }

  // Progress operations
  async getProgressEntries(goalId?: string): Promise<ProgressEntry[]> {
    const stored = window.localStorage.getItem(PROGRESS_KEY);
    if (!stored) return [];
    
    try {
      const allEntries = JSON.parse(stored);
      return goalId 
        ? allEntries.filter((entry: ProgressEntry) => entry.goalId === goalId)
        : allEntries;
    } catch {
      return [];
    }
  }

  async addProgress(entryData: InsertProgressEntry): Promise<{ goal: Goal; entry: ProgressEntry }> {
    // Validate input data
    const validatedData = insertProgressEntrySchema.parse(entryData);
    
    const goals = await this.getGoals();
    const goalIndex = goals.findIndex(goal => goal.id === validatedData.goalId);
    
    if (goalIndex === -1) {
      throw new Error('Goal not found');
    }

    // Create progress entry
    const newEntry: ProgressEntry = {
      ...validatedData,
      id: this.generateId(),
      createdAt: new Date().toISOString(),
    };

    // Update progress entries
    const progress = await this.getProgressEntries();
    progress.push(newEntry);
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));

    // Update goal current amount
    goals[goalIndex].currentAmount += validatedData.amount;
    goals[goalIndex].updatedAt = new Date().toISOString();
    window.localStorage.setItem(GOALS_KEY, JSON.stringify(goals));

    console.log('Progress added:', newEntry);
    return {
      goal: goals[goalIndex],
      entry: newEntry,
    };
  }

  // Utility methods
  async clearAllData(): Promise<void> {
    window.localStorage.removeItem(GOALS_KEY);
    window.localStorage.removeItem(PROGRESS_KEY);
    console.log('All data cleared');
  }

  async exportData(): Promise<{ goals: Goal[]; progress: ProgressEntry[] }> {
    return {
      goals: await this.getGoals(),
      progress: await this.getProgressEntries(),
    };
  }

  async importData(data: { goals: Goal[]; progress: ProgressEntry[] }): Promise<void> {
    window.localStorage.setItem(GOALS_KEY, JSON.stringify(data.goals));
    window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(data.progress));
    console.log('Data imported');
  }
}

export const goalStorage = new GoalStorage();