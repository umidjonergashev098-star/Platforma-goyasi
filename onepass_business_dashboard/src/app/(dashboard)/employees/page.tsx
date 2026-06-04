import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { NeuCard } from "@/components/ui/NeuCard";
import { PageHeader } from "@/components/ui/PageHeader";
import { employees } from "@/data/mock";
import { Plus, UserCog } from "lucide-react";

export default function EmployeesPage() {
  return (
    <>
      <PageHeader
        title="Xodimlar"
        subtitle="Xodim akkauntlari va huquqlari (RBAC)"
        action={
          <Button>
            <Plus size={16} /> Yangi xodim
          </Button>
        }
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {employees.map((e) => (
          <NeuCard key={e.id}>
            <div className="flex items-center gap-3">
              <div className="grid h-11 w-11 place-items-center rounded-full bg-gold/15 text-gold">
                <UserCog size={20} />
              </div>
              <div className="min-w-0">
                <div className="truncate font-semibold">{e.name}</div>
                <div className="text-xs text-muted">{e.phone}</div>
              </div>
            </div>
            <div className="mt-4 flex items-center justify-between">
              <Badge tone="info">{e.role}</Badge>
              <Badge tone={e.active ? "success" : "muted"}>
                {e.active ? "Aktiv" : "Bloklangan"}
              </Badge>
            </div>
          </NeuCard>
        ))}
      </div>
    </>
  );
}
