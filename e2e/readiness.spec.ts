import { expect, test } from "@playwright/test";

test("StreamWage cockpit renders honest proof labels", async ({ page }) => {
  await page.goto("/");

  await expect(page.getByRole("heading", { name: "StreamWage" })).toBeVisible();
  await expect(page.getByText("Celo Sepolia proof")).toBeVisible();
  await expect(page.getByText("USDm test token")).toBeVisible();
  await expect(page.getByText("MiniPay responsive fallback")).toBeVisible();
  await expect(page.getByText("Owner-set Self attestation")).toBeVisible();
  await expect(
    page.getByText("mainnet cUSD proof is not claimed"),
  ).toBeVisible();
});

test("employer and worker panels expose the primary demo flow", async ({
  page,
}) => {
  await page.goto("/");

  await expect(
    page.getByRole("heading", { name: "Employer console" }),
  ).toBeVisible();
  await expect(page.getByLabel("Fund amount, USDm")).toHaveValue("100");
  await expect(page.getByLabel("Wage rate, USDm per hour")).toHaveValue("2.50");
  await expect(
    page.getByRole("button", { name: "Approve and fund payroll" }),
  ).toBeDisabled();

  await expect(
    page.getByRole("heading", { name: "Worker claim" }),
  ).toBeVisible();
  await expect(page.getByText("0 USDm")).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Claim accrued USDm" }),
  ).toBeDisabled();
});
