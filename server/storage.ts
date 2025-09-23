// Simple server interface - minimal for MVP
export interface IStorage {
  getHealth(): Promise<{ status: string }>;
}

export class SimpleStorage implements IStorage {
  async getHealth(): Promise<{ status: string }> {
    return { status: "ok" };
  }
}

export const storage = new SimpleStorage();
