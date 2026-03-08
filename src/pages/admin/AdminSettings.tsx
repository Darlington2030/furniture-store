import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";

export default function AdminSettings() {
  return (
    <div className="max-w-2xl space-y-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">Manage your store configuration</p>
      </div>

      {/* Store Info */}
      <div className="rounded-xl border border-border bg-card p-6 space-y-4">
        <h3 className="text-sm font-semibold">Store Information</h3>
        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label>Store Name</Label>
            <Input defaultValue="Lee Furniture" />
          </div>
          <div className="grid gap-2">
            <Label>Contact Email</Label>
            <Input defaultValue="hello@leefurniture.co.ke" />
          </div>
          <div className="grid gap-2">
            <Label>Phone Number</Label>
            <Input defaultValue="+254 700 123 456" />
          </div>
        </div>
        <Button>Save Changes</Button>
      </div>

      <Separator />

      {/* M-Pesa */}
      <div className="rounded-xl border border-border bg-card p-6 space-y-4">
        <h3 className="text-sm font-semibold">M-Pesa Configuration</h3>
        <p className="text-xs text-muted-foreground">
          Configure your Safaricom Daraja API credentials for M-Pesa STK Push payments.
        </p>
        <div className="grid gap-4">
          <div className="grid gap-2">
            <Label>Consumer Key</Label>
            <Input type="password" placeholder="••••••••••" />
          </div>
          <div className="grid gap-2">
            <Label>Consumer Secret</Label>
            <Input type="password" placeholder="••••••••••" />
          </div>
          <div className="grid gap-2">
            <Label>Shortcode</Label>
            <Input placeholder="174379" />
          </div>
        </div>
        <Button>Update Credentials</Button>
      </div>

      <Separator />

      {/* Danger Zone */}
      <div className="rounded-xl border border-destructive/30 bg-card p-6 space-y-4">
        <h3 className="text-sm font-semibold text-destructive">Danger Zone</h3>
        <p className="text-xs text-muted-foreground">
          Permanently delete your store and all data. This action cannot be undone.
        </p>
        <Button variant="destructive">Delete Store</Button>
      </div>
    </div>
  );
}
