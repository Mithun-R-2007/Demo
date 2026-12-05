export type Plan = 'monthly' | 'annual';

export interface Subscription {
  id: string;
  customerId: string;
  plan: Plan;
  startedOn: string;
  amountCents: number;
}

export function nextRenewal(current: Date, plan: Plan): Date {
  const next = new Date(current.getTime());
  if (plan === 'monthly') {
    next.setUTCMonth(next.getUTCMonth() + 1);
  } else {
    next.setUTCFullYear(next.getUTCFullYear() + 1);
  }
  return next;
}

export function renewalSchedule(startedOn: string, plan: Plan, count: number): Date[] {
  const dates: Date[] = [];
  let current = new Date(`${startedOn}T00:00:00Z`);
  for (let i = 0; i < count; i++) {
    current = nextRenewal(current, plan);
    dates.push(current);
  }
  return dates;
}

export function isRenewalDue(sub: Subscription, isoDay: string): boolean {
  return renewalSchedule(sub.startedOn, sub.plan, 36).some(
    (d) => d.toISOString().slice(0, 10) === isoDay
  );
}
