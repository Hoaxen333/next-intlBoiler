"use client"

import * as React from "react"
import { useTranslations } from "next-intl"
import { 
  Plus, 
  Search, 
  MoreHorizontal, 
  Pencil, 
  Trash2,
  ExternalLink,
  ChevronLeft,
  ChevronRight
} from "lucide-react"

import { AppSidebar } from "@/components/app-sidebar"
import { SidebarInset, SidebarTrigger } from "@/components/ui/sidebar"
import { Separator } from "@/components/ui/separator"
import { LanguageSwitcher } from "@/components/language-switcher"
import { ThemeSwitcher } from "@/components/theme-switcher"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"

type Customer = {
  id: string
  name: string
  email: string
  status: "active" | "inactive"
}

const initialCustomers: Customer[] = [
  { id: "1", name: "Alice Johnson", email: "alice@example.com", status: "active" },
  { id: "2", name: "Bob Smith", email: "bob@example.com", status: "active" },
  { id: "3", name: "Charlie Brown", email: "charlie@example.com", status: "inactive" },
]

export default function CustomersPage() {
  const t = useTranslations("Customers")
  const [customers, setCustomers] = React.useState<Customer[]>(initialCustomers)
  const [search, setSearch] = React.useState("")
  const [isAddOpen, setIsAddOpen] = React.useState(false)
  
  // Form State
  const [editingCustomer, setEditingCustomer] = React.useState<Customer | null>(null)
  const [customerToDelete, setCustomerToDelete] = React.useState<Customer | null>(null)
  const [formData, setFormData] = React.useState<{ name: string; email: string; status: "active" | "inactive" }>({ name: "", email: "", status: "active" })
  
  // Pagination State
  const [currentPage, setCurrentPage] = React.useState(1)
  const itemsPerPage = 5


  const filteredCustomers = customers.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase()) || 
    c.email.toLowerCase().includes(search.toLowerCase())
  )

  const totalPages = Math.ceil(filteredCustomers.length / itemsPerPage)
  const paginatedCustomers = filteredCustomers.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  React.useEffect(() => {
    setCurrentPage(1)
  }, [search])


  const handleAdd = () => {
    const newCustomer: Customer = {
      id: Math.random().toString(36).substr(2, 9),
      ...formData
    }
    setCustomers([...customers, newCustomer])
    setIsAddOpen(false)
    resetForm()
    toast.success(t("successAdd"))
  }

  const handleUpdate = () => {
    if (!editingCustomer) return
    setCustomers(customers.map(c => c.id === editingCustomer.id ? { ...c, ...formData } : c))
    setEditingCustomer(null)
    resetForm()
    toast.success(t("successUpdate"))
  }

  const handleDelete = () => {
    if (!customerToDelete) return
    setCustomers(customers.filter(c => c.id !== customerToDelete.id))
    setCustomerToDelete(null)
    toast.error(t("successDelete"))
  }

  const resetForm = () => {
    setFormData({ name: "", email: "", status: "active" })
  }

  const openEdit = (customer: Customer) => {
    setEditingCustomer(customer)
    setFormData({ name: customer.name, email: customer.email, status: customer.status })
  }

  return (
    <>
      <AppSidebar />
      <SidebarInset>
        <header className="sticky top-0 z-20 flex h-14 items-center gap-2 border-b border-border bg-background/80 px-4 backdrop-blur-xl">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <div className="flex-1" />
          <div className="flex items-center gap-2">
            <ThemeSwitcher />
            <LanguageSwitcher />
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold tracking-tight">{t("title")}</h1>
              <p className="text-sm text-muted-foreground">{t("description")}</p>
            </div>
            
            <Dialog open={isAddOpen} onOpenChange={setIsAddOpen}>
              <DialogTrigger asChild>
                <Button onClick={resetForm}>
                  <Plus className="mr-2 h-4 w-4" />
                  {t("add")}
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>{t("add")}</DialogTitle>
                </DialogHeader>
                <CustomerForm formData={formData} setFormData={setFormData} t={t} />
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsAddOpen(false)}>{t("cancel")}</Button>
                  <Button onClick={handleAdd}>{t("save")}</Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1 max-w-sm">
              <Search className="absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder={t("searchPlaceholder")}
                className="pl-8"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />

            </div>
          </div>

          {/* Desktop View */}
          <div className="hidden md:block rounded-md border bg-card">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>{t("name")}</TableHead>
                  <TableHead>{t("email")}</TableHead>
                  <TableHead>{t("status")}</TableHead>
                  <TableHead className="text-right">{t("actions")}</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedCustomers.length > 0 ? (
                  paginatedCustomers.map((customer) => (
                    <TableRow key={customer.id}>
                      <TableCell className="font-medium">{customer.name}</TableCell>
                      <TableCell>{customer.email}</TableCell>
                      <TableCell>
                        <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                          customer.status === "active" 
                            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" 
                            : "bg-muted text-muted-foreground"
                        }`}>
                          {t(customer.status)}
                        </span>
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex justify-end gap-2">
                          <Button variant="ghost" size="icon" onClick={() => openEdit(customer)}>
                            <Pencil className="h-4 w-4" />
                          </Button>
                          <Button 
                            variant="ghost" 
                            size="icon" 
                            onClick={() => setCustomerToDelete(customer)} 
                            className="text-destructive hover:text-destructive hover:bg-destructive/10"
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center">
                      {t("noResults")}
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>

          {/* Mobile View */}
          <div className="grid grid-cols-1 gap-4 md:hidden">
            {paginatedCustomers.length > 0 ? (
              paginatedCustomers.map((customer) => (
                <div key={customer.id} className="relative flex flex-col gap-4 rounded-xl border bg-card p-4 shadow-sm transition-all hover:shadow-md">
                  <div className="flex items-start justify-between">
                    <div className="space-y-1">
                      <h3 className="font-semibold leading-none">{customer.name}</h3>
                      <p className="text-sm text-muted-foreground">{customer.email}</p>
                    </div>
                    <span className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${
                      customer.status === "active" 
                        ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" 
                        : "bg-muted text-muted-foreground"
                    }`}>
                      {t(customer.status)}
                    </span>
                  </div>
                  <div className="flex items-center justify-end gap-2 pt-2 border-t">
                    <Button variant="outline" size="sm" onClick={() => openEdit(customer)}>
                      <Pencil className="mr-2 h-3.5 w-3.5" />
                      {t("edit")}
                    </Button>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={() => setCustomerToDelete(customer)}
                      className="text-destructive border-destructive/20 hover:bg-destructive/10 hover:text-destructive"
                    >
                      <Trash2 className="mr-2 h-3.5 w-3.5" />
                      {t("delete")}
                    </Button>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex h-24 items-center justify-center rounded-md border border-dashed text-sm text-muted-foreground">
                {t("noResults")}
              </div>
            )}
          </div>


          <div className="flex items-center justify-between border-t border-border p-4">
            <div className="text-sm text-muted-foreground">
              {t("pageCount", { current: currentPage, total: totalPages || 1 })}
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                disabled={currentPage === totalPages || totalPages === 0}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>

          <Dialog open={!!editingCustomer} onOpenChange={(open) => !open && setEditingCustomer(null)}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t("edit")}</DialogTitle>
              </DialogHeader>
              <CustomerForm formData={formData} setFormData={setFormData} t={t} />
              <DialogFooter>
                <Button variant="outline" onClick={() => setEditingCustomer(null)}>{t("cancel")}</Button>
                <Button onClick={handleUpdate}>{t("save")}</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>

          <Dialog open={!!customerToDelete} onOpenChange={(open) => !open && setCustomerToDelete(null)}>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t("deleteConfirmTitle")}</DialogTitle>
                <DialogDescription>
                  {t("deleteConfirmDesc")}
                </DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <Button variant="outline" onClick={() => setCustomerToDelete(null)}>{t("cancel")}</Button>
                <Button variant="destructive" onClick={handleDelete}>{t("confirmDelete")}</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>



        </main>
      </SidebarInset>
    </>
  )
}

function CustomerForm({ formData, setFormData, t }: any) {
  return (
    <div className="grid gap-4 py-4">
      <div className="grid gap-2">
        <Label htmlFor="name">{t("name")}</Label>
        <Input 
          id="name" 
          value={formData.name} 
          onChange={(e) => setFormData({ ...formData, name: e.target.value })} 
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="email">{t("email")}</Label>
        <Input 
          id="email" 
          type="email"
          value={formData.email} 
          onChange={(e) => setFormData({ ...formData, email: e.target.value })} 
        />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="status">{t("status")}</Label>
        <select 
          id="status"
          className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
          value={formData.status}
          onChange={(e) => setFormData({ ...formData, status: e.target.value as any })}
        >
          <option value="active">{t("active")}</option>
          <option value="inactive">{t("inactive")}</option>
        </select>
      </div>
    </div>
  )
}
