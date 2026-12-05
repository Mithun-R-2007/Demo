export type Plan = 'monthly' | 'annual';

export interface Subscription {
  id: string;
  customerId: string;
  plan: Plan;
  startedOn: string;
  amountCents: number;
}

function addMonthsClamped(
  year: number,
  month: number,
  day: number,
  monthsToAdd: number,
  hours = 0,
  minutes = 0,
  seconds = 0,
  ms = 0
): Date {
  const firstOfTarget = new Date(Date.UTC(year, month + monthsToAdd, 1));
  const targetYear = firstOfTarget.getUTCFullYear();
  const targetMonth = firstOfTarget.getUTCMonth();
  const maxDay = new Date(Date.UTC(targetYear, targetMonth + 1, 0)).getUTCDate();
  const clampedDay = Math.min(day, maxDay);
  return new Date(Date.UTC(targetYear, targetMonth, clampedDay, hours, minutes, seconds, ms));
}

export function nextRenewal(current: Date, plan: Plan): Date {
  const monthsToAdd = plan === 'monthly' ? 1 : 12;
  return addMonthsClamped(
    current.getUTCFullYear(),
    current.getUTCMonth(),
    current.getUTCDate(),
    monthsToAdd,
    current.getUTCHours(),
    current.getUTCMinutes(),
    current.getUTCSeconds(),
    current.getUTCMilliseconds()
  );
}

export function renewalSchedule(startedOn: string, plan: Plan, count: number): Date[] {
  const start = new Date(`${startedOn}T00:00:00Z`);
  const anchorYear = start.getUTCFullYear();
  const anchorMonth = start.getUTCMonth();
  const anchorDay = start.getUTCDate();
  const stepMonths = plan === 'monthly' ? 1 : 12;
  const dates: Date[] = [];
  for (let i = 1; i <= count; i++) {
    dates.push(addMonthsClamped(anchorYear, anchorMonth, anchorDay, i * stepMonths));
  }
  return dates;
}

export function isRenewalDue(sub: Subscription, isoDay: string): boolean {
  return renewalSchedule(sub.startedOn, sub.plan, 36).some(
    (d) => d.toISOString().slice(0, 10) === isoDay
  );
}
