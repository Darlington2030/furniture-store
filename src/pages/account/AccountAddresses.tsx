import { useState } from "react";
import { MapPin, Plus, Pencil, Trash2, Star } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useAddressStore, Address } from "@/store/addressStore";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

const KENYAN_COUNTIES = [
  "Nairobi", "Mombasa", "Kisumu", "Nakuru", "Kiambu", "Machakos",
  "Kajiado", "Uasin Gishu", "Kilifi", "Nyeri", "Murang'a", "Nyandarua",
];

const emptyForm = { name: "", phone: "", county: "", town: "", street: "", isDefault: false };

export default function AccountAddresses() {
  const { addresses, addAddress, updateAddress, removeAddress, setDefault } = useAddressStore();
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [form, setForm] = useState(emptyForm);
  const { toast } = useToast();

  const openNew = () => {
    setEditingId(null);
    setForm(emptyForm);
    setDialogOpen(true);
  };

  const openEdit = (addr: Address) => {
    setEditingId(addr.id);
    setForm({ name: addr.name, phone: addr.phone, county: addr.county, town: addr.town, street: addr.street, isDefault: addr.isDefault });
    setDialogOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.county || !form.town) {
      toast({ title: "Missing fields", description: "Please fill in all required fields.", variant: "destructive" });
      return;
    }
    if (editingId) {
      updateAddress(editingId, form);
      toast({ title: "Address updated" });
    } else {
      addAddress(form);
      toast({ title: "Address added" });
    }
    setDialogOpen(false);
  };

  const handleDelete = (id: string) => {
    removeAddress(id);
    toast({ title: "Address removed" });
  };

  return (
    <div className="space-y-6">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="font-display text-2xl font-bold text-foreground">Saved Addresses</h1>
          <p className="mt-1 text-sm text-muted-foreground">Manage your delivery locations.</p>
        </div>
        <Button onClick={openNew} size="sm" className="gap-1.5">
          <Plus className="h-3.5 w-3.5" /> Add Address
        </Button>
      </div>

      {addresses.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="rounded-xl border border-border bg-card py-20 text-center"
        >
          <MapPin className="mx-auto h-12 w-12 text-muted-foreground/30" />
          <h3 className="mt-4 text-sm font-semibold text-foreground">No saved addresses</h3>
          <p className="mt-1 text-xs text-muted-foreground">Add a delivery address to speed up checkout.</p>
          <Button onClick={openNew} size="sm" className="mt-5 gap-1.5">
            <Plus className="h-3.5 w-3.5" /> Add Address
          </Button>
        </motion.div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          <AnimatePresence mode="popLayout">
            {addresses.map((addr) => (
              <motion.div
                key={addr.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="relative rounded-xl border border-border bg-card p-5"
              >
                {addr.isDefault && (
                  <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-semibold text-accent">
                    <Star className="h-3 w-3 fill-accent" /> Default
                  </span>
                )}
                <p className="text-sm font-semibold text-foreground">{addr.name}</p>
                <p className="mt-1 text-xs text-muted-foreground">{addr.phone}</p>
                <p className="mt-2 text-sm text-foreground">
                  {addr.street}{addr.street && ", "}{addr.town}, {addr.county}
                </p>
                <div className="mt-4 flex gap-2">
                  <button
                    onClick={() => openEdit(addr)}
                    className="inline-flex items-center gap-1 rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                  >
                    <Pencil className="h-3 w-3" /> Edit
                  </button>
                  {!addr.isDefault && (
                    <button
                      onClick={() => { setDefault(addr.id); toast({ title: "Default address updated" }); }}
                      className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                    >
                      Set default
                    </button>
                  )}
                  <button
                    onClick={() => handleDelete(addr.id)}
                    className="rounded-lg border border-border px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-destructive hover:text-destructive"
                  >
                    <Trash2 className="h-3 w-3" />
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      {/* Add/Edit Dialog */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display">{editingId ? "Edit Address" : "New Address"}</DialogTitle>
          </DialogHeader>
          <form onSubmit={handleSubmit} className="mt-2 space-y-4">
            <div className="space-y-2">
              <Label>Full Name *</Label>
              <Input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g. Grace Wanjiku" />
            </div>
            <div className="space-y-2">
              <Label>Phone Number *</Label>
              <Input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="0712 345 678" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>County *</Label>
                <select
                  value={form.county}
                  onChange={(e) => setForm({ ...form, county: e.target.value })}
                  className="flex h-10 w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <option value="">Select county</option>
                  {KENYAN_COUNTIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div className="space-y-2">
                <Label>Town *</Label>
                <Input value={form.town} onChange={(e) => setForm({ ...form, town: e.target.value })} placeholder="e.g. Westlands" />
              </div>
            </div>
            <div className="space-y-2">
              <Label>Street / Building</Label>
              <Input value={form.street} onChange={(e) => setForm({ ...form, street: e.target.value })} placeholder="e.g. Ring Road, Apt 4B" />
            </div>
            <div className="flex items-center gap-2">
              <input
                type="checkbox"
                id="default-addr"
                checked={form.isDefault}
                onChange={(e) => setForm({ ...form, isDefault: e.target.checked })}
                className="h-4 w-4 rounded border-input"
              />
              <Label htmlFor="default-addr" className="text-sm font-normal">Set as default address</Label>
            </div>
            <div className="flex gap-3 pt-2">
              <Button type="submit" className="flex-1">
                {editingId ? "Save Changes" : "Add Address"}
              </Button>
              <Button type="button" variant="outline" onClick={() => setDialogOpen(false)}>
                Cancel
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
