import { ShoppingBag, Users, Package, CreditCard } from "lucide-react";

export default function AdminDashboard() {
  const stats = [
    { label: "Total Revenue", value: "₹45,231", icon: <CreditCard className="size-4" />, trend: "+20.1% from last month" },
    { label: "Orders", value: "+2350", icon: <ShoppingBag className="size-4" />, trend: "+180.1% from last month" },
    { label: "Products", value: "124", icon: <Package className="size-4" />, trend: "0 new this week" },
    { label: "Active Users", value: "+573", icon: <Users className="size-4" />, trend: "+201 since last hour" },
  ];

  return (
    <div className="space-y-8">
      <h2 className="text-3xl font-bold tracking-tight text-white">Dashboard</h2>
      
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, i) => (
          <div key={i} className="rounded-xl border border-white/10 bg-surface p-6 shadow-sm">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <p className="text-sm font-medium text-muted">{stat.label}</p>
              <div className="text-gold">{stat.icon}</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <p className="text-xs text-muted-foreground">{stat.trend}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="rounded-xl border border-white/10 bg-surface p-6">
        <h3 className="text-lg font-semibold mb-4 text-white">Recent Sales</h3>
        <p className="text-sm text-muted">You made 265 sales this month.</p>
        {/* Placeholder for a table or list */}
      </div>
    </div>
  );
}