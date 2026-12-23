export const ALLOWED_CATEGORIES = ["billing", "delivery", "account", "technical", "other"] as const;
export const ALLOWED_PRIORITIES = ["low", "medium", "high", "urgent"] as const;

export type TicketCategory = (typeof ALLOWED_CATEGORIES)[number];
export type TicketPriority = (typeof ALLOWED_PRIORITIES)[number];

export interface SupportTicket {
  category: TicketCategory;
  priority: TicketPriority;
  customer: string;
  summary: string;
}

export type ParseResult =
  | { success: true; data: SupportTicket; errors: [] }
  | { success: false; errors: string[] };

const REQUIRED = ["category", "priority", "customer", "summary"] as const;

export function parseTicket(input: string): ParseResult {
  let value: unknown;
  try {
    value = JSON.parse(input);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown parse error";
    return { success: false, errors: [`Invalid JSON syntax: ${message}`] };
  }

  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return { success: false, errors: ["Input must be a JSON object"] };
  }

  const obj = value as Record<string, unknown>;
  const errors: string[] = [];

  for (const field of REQUIRED) {
    if (!Object.prototype.hasOwnProperty.call(obj, field)) {
      errors.push(`Missing required field: ${field}`);
    }
  }
  for (const field of Object.keys(obj)) {
    if (!(REQUIRED as readonly string[]).includes(field)) {
      errors.push(`Unexpected field: ${field}`);
    }
  }

  if ("category" in obj) {
    if (typeof obj.category !== "string") errors.push("category must be a string");
    else if (!(ALLOWED_CATEGORIES as readonly string[]).includes(obj.category)) {
      errors.push(`Invalid category: ${obj.category}`);
    }
  }
  if ("priority" in obj) {
    if (typeof obj.priority !== "string") errors.push("priority must be a string");
    else if (!(ALLOWED_PRIORITIES as readonly string[]).includes(obj.priority)) {
      errors.push(`Invalid priority: ${obj.priority}`);
    }
  }
  if ("customer" in obj && typeof obj.customer !== "string") {
    errors.push("customer must be a string");
  }
  if ("summary" in obj && typeof obj.summary !== "string") {
    errors.push("summary must be a string");
  }

  if (errors.length) return { success: false, errors };

  return {
    success: true,
    data: {
      category: obj.category as TicketCategory,
      priority: obj.priority as TicketPriority,
      customer: obj.customer as string,
      summary: obj.summary as string
    },
    errors: []
  };
}
