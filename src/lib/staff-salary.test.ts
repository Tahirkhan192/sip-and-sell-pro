import { describe, expect, it, vi } from "vitest";

vi.mock("@/integrations/supabase/client", () => ({ supabase: {} }));
vi.mock("./business-date", () => ({
  businessToday: () => "2026-12-01",
  businessDateOf: (value: string | Date) => typeof value === "string" ? value.slice(0, 10) : value.toISOString().slice(0, 10),
}));

import { computeStaffSalaries } from "./staff-salary";

describe("inactive staff salary accrual", () => {
  it("stops present days from the inactive date without changing earlier months", () => {
    const input = {
      staff: [{ id: "staff-1", joining_date: "2026-11-01", monthly_salary: 3000, status: "inactive", inactive_since: "2026-11-12" }],
      attendance: [],
      payments: [],
      sales: [],
      carry: [],
    };

    const november = computeStaffSalaries("2026-11", input)["staff-1"];
    expect(november?.presentDays).toBe(11);
    expect(november?.earnedSalary).toBe(1100);

    const october = computeStaffSalaries("2026-10", {
      ...input,
      staff: [{ ...input.staff[0], joining_date: "2026-10-01" }],
    })["staff-1"];
    expect(october?.presentDays).toBe(31);
    expect(october?.earnedSalary).toBe(3100);
  });
});