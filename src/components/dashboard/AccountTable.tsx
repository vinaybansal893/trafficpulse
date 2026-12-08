import { PlainBadge } from "@/components/common/badges";
import { getCity } from "@/lib/regions";
import type { SampleAccount } from "@/lib/sample-data";

/** Account list used by the admin Users and Authorities pages. */
export function AccountTable({ accounts }: { accounts: SampleAccount[] }) {
  return (
    <div className="-mx-5 overflow-x-auto">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="text-xs tracking-wide text-muted-foreground uppercase">
          <tr>
            <th className="px-5 py-2 font-medium">Account</th>
            <th className="px-3 py-2 font-medium">Role</th>
            <th className="px-3 py-2 font-medium">City</th>
            <th className="px-5 py-2 font-medium">State</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {accounts.map((account) => (
            <tr key={account.id}>
              <td className="px-5 py-3">
                <p className="font-medium text-foreground">{account.name}</p>
                <p className="text-xs text-muted-foreground">{account.email}</p>
              </td>
              <td className="px-3 py-3 text-muted-foreground">{account.role}</td>
              <td className="px-3 py-3 text-muted-foreground">{getCity(account.cityId)?.name ?? "—"}</td>
              <td className="px-5 py-3">
                <PlainBadge>{account.state}</PlainBadge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
