/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Edit3, Trash2, Search, IndianRupee, Plus, Percent } from "lucide-react";
import { toast } from "sonner";
import DataTable from "@/components/common/DataTable";
import {
  createFeeStructure,
  updateFeeStructure,
  deleteFeeStructure,
  getAllFeeStructures,
} from "@/services/feeStructure.service";
import {
  createDiscountStructure,
  updateDiscountStructure,
  deleteDiscountStructure,
  getAllDiscountStructures,
} from "@/services/discountStructure.service";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import FeesStructureHeader from "@/components/admin/accounts/fees/feestructure/FeesStructureHeader";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { usePermissions } from "@/hooks/usePermissions";
import { useTheme } from "@/context/ThemeProvider";
import Modal from "@/components/common/Modal";
import { getPrimaryColor } from "@/theme";

export default function FeeStructurePage() {
  const { theme } = useTheme();
  const primaryColor = getPrimaryColor(theme);

  // Form state
  const [form, setForm] = useState({ name: "", amount: "" });
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

  // Form Modal state
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);

  // Table state
  const [feeStructures, setFeeStructures] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);
  const [itemsPerPage] = useState(8);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");

  // Delete dialog
  const [deleteDialog, setDeleteDialog] = useState({ open: false, id: null });

  // Active tab
  const [activeTab, setActiveTab] = useState("fees");

  // Discount Structures state
  const [discountForm, setDiscountForm] = useState({
    name: "",
    percentage: "",
    description: "",
  });
  const [isEditingDiscount, setIsEditingDiscount] = useState(false);
  const [editingDiscountId, setEditingDiscountId] = useState(null);
  const [isDiscountModalOpen, setIsDiscountModalOpen] = useState(false);
  const [discountStructures, setDiscountStructures] = useState([]);
  const [discountLoading, setDiscountLoading] = useState(false);
  const [discountPage, setDiscountPage] = useState(1);
  const [discountTotalPages, setDiscountTotalPages] = useState(1);
  const [discountTotalItems, setDiscountTotalItems] = useState(0);
  const [discountSearch, setDiscountSearch] = useState("");
  const [debouncedDiscountSearch, setDebouncedDiscountSearch] = useState("");
  const [deleteDiscountDialog, setDeleteDiscountDialog] = useState({
    open: false,
    id: null,
  });

  const { canAdd, canEdit, canDelete } = usePermissions("accounts");

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setCurrentPage(1);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedDiscountSearch(discountSearch);
      setDiscountPage(1);
    }, 500);
    return () => clearTimeout(timer);
  }, [discountSearch]);

  const fetchDiscountStructures = async () => {
    setDiscountLoading(true);
    try {
      const response = await getAllDiscountStructures(
        discountPage,
        itemsPerPage,
        debouncedDiscountSearch
      );
      setDiscountStructures(response.data || []);
      setDiscountTotalPages(response.pagination?.totalPages || 1);
      setDiscountTotalItems(response.pagination?.totalItems || 0);
    } catch (error) {
      console.error("Discount fetch error:", error);
      setDiscountStructures([]);
      setDiscountTotalPages(1);
      setDiscountTotalItems(0);
    } finally {
      setDiscountLoading(false);
    }
  };

  useEffect(() => {
    fetchDiscountStructures();
  }, [discountPage, debouncedDiscountSearch]);

  const fetchFeeStructures = async () => {
    setLoading(true);
    try {
      const response = await getAllFeeStructures(
        currentPage,
        itemsPerPage,
        debouncedSearch
      );
      setFeeStructures(response.data);
      setTotalPages(response.pagination?.totalPages || 1);
      setTotalItems(response.pagination?.totalItems || 0);
    } catch (error) {
      console.error("Fetch error:", error);
      setFeeStructures([]);
      setTotalPages(1);
      setTotalItems(0);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFeeStructures();
  }, [currentPage, debouncedSearch]);

  const handleInputChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleOpenAddModal = () => {
    setForm({ name: "", amount: "" });
    setIsEditing(false);
    setEditingId(null);
    setIsFormModalOpen(true);
  };

  const handleCancel = () => {
    setIsFormModalOpen(false);
    setForm({ name: "", amount: "" });
    setIsEditing(false);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.amount || parseFloat(form.amount) <= 0) {
      toast.error("Please fill all fields with valid amount");
      return;
    }

    const payload = {
      name: form.name.trim(),
      amount: parseFloat(form.amount),
    };

    try {
      let success = false;
      if (isEditing && editingId) {
        success = await updateFeeStructure(editingId, payload);
      } else {
        success = await createFeeStructure(payload);
        if (success) setCurrentPage(1);
      }

      if (success) {
        handleCancel();
        await fetchFeeStructures();
      }
    } catch (error) {
      console.error("Submit error:", error);
    }
  };

  const handleEdit = (structure) => {
    setForm({
      name: structure.name || "",
      amount: structure.amount?.toString() || "",
    });
    setIsEditing(true);
    setEditingId(structure._id);
    setIsFormModalOpen(true);
  };

  const handleDelete = (id) => {
    setDeleteDialog({ open: true, id });
  };

  const confirmDelete = async () => {
    const success = await deleteFeeStructure(deleteDialog.id);
    if (success && currentPage > 1 && feeStructures.length === 1) {
      setCurrentPage(currentPage - 1);
    }
    setDeleteDialog({ open: false, id: null });
    await fetchFeeStructures();
  };

  const formatAmount = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenAddDiscountModal = () => {
    setDiscountForm({ name: "", percentage: "", description: "" });
    setIsEditingDiscount(false);
    setEditingDiscountId(null);
    setIsDiscountModalOpen(true);
  };

  const handleCancelDiscount = () => {
    setIsDiscountModalOpen(false);
    setDiscountForm({ name: "", percentage: "", description: "" });
    setIsEditingDiscount(false);
    setEditingDiscountId(null);
  };

  const handleDiscountSubmit = async (e) => {
    e.preventDefault();
    const pct = parseFloat(discountForm.percentage);
    if (!discountForm.name.trim() || Number.isNaN(pct) || pct < 0 || pct > 100) {
      toast.error("Please enter a valid discount name and percentage (0-100)");
      return;
    }

    const payload = {
      name: discountForm.name.trim(),
      percentage: pct,
      description: discountForm.description.trim(),
    };

    try {
      let success = false;
      if (isEditingDiscount && editingDiscountId) {
        success = await updateDiscountStructure(editingDiscountId, payload);
      } else {
        success = await createDiscountStructure(payload);
        if (success) setDiscountPage(1);
      }

      if (success) {
        handleCancelDiscount();
        await fetchDiscountStructures();
      }
    } catch (error) {
      console.error("Discount submit error:", error);
    }
  };

  const handleEditDiscount = (discount) => {
    setDiscountForm({
      name: discount.name || "",
      percentage: discount.percentage?.toString() || "",
      description: discount.description || "",
    });
    setIsEditingDiscount(true);
    setEditingDiscountId(discount._id);
    setIsDiscountModalOpen(true);
  };

  const confirmDeleteDiscount = async () => {
    const success = await deleteDiscountStructure(deleteDiscountDialog.id);
    if (success && discountPage > 1 && discountStructures.length === 1) {
      setDiscountPage(discountPage - 1);
    }
    setDeleteDiscountDialog({ open: false, id: null });
    await fetchDiscountStructures();
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 space-y-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <FeesStructureHeader totalItems={totalItems} />

        <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
          <TabsList className="bg-white border border-gray-200 p-1 rounded-xl shadow-xs">
            <TabsTrigger
              value="fees"
              className="data-[state=active]:bg-red-700 data-[state=active]:text-white px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2"
            >
              <IndianRupee className="h-3.5 w-3.5" />
              Fee Structures ({totalItems})
            </TabsTrigger>
            <TabsTrigger
              value="discounts"
              className="data-[state=active]:bg-red-700 data-[state=active]:text-white px-4 py-2 rounded-lg text-xs font-semibold flex items-center gap-2"
            >
              <Percent className="h-3.5 w-3.5" />
              Discount Structures ({discountTotalItems})
            </TabsTrigger>
          </TabsList>

          <TabsContent value="fees" className="space-y-6 mt-0">
            {/* TOP ACTION BAR */}
            <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Fee Structures</h2>
                <p className="text-xs text-gray-500">Configure and manage tuition & activity fee heads.</p>
              </div>

              {canAdd && (
                <Button
                  onClick={handleOpenAddModal}
                  style={{ backgroundColor: primaryColor }}
                  className="text-white font-bold px-4 py-2 rounded-lg text-xs flex items-center gap-1.5 shadow-sm opacity-95 hover:opacity-100 transition-opacity"
                >
                  <Plus className="w-4 h-4 stroke-[3]" /> Add Fee Structure
                </Button>
              )}
            </div>

        {/* FULL WIDTH FEE STRUCTURES TABLE */}
        <DataTable
          title={`Fee Structures (${totalItems.toLocaleString()})`}
          headerActions={
            <div className="relative flex-1 min-w-[200px] max-w-xs">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
              <Input
                placeholder="Search fee structures..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 h-9 text-xs bg-white border-gray-200"
              />
            </div>
          }
          columns={[
            {
              key: "index",
              label: "#",
              headerClassName: "w-12 text-center",
              render: (_, index) => (
                <span className="font-semibold text-xs text-gray-400 text-center block">
                  {(currentPage - 1) * itemsPerPage + index + 1}
                </span>
              ),
            },
            {
              key: "name",
              label: "Name",
              className: "font-semibold text-sm text-gray-900",
            },
            {
              key: "amount",
              label: "Amount",
              headerClassName: "text-right",
              className: "text-right",
              render: (row) => (
                <span className="text-sm font-bold text-emerald-600">
                  {formatAmount(row.amount)}
                </span>
              ),
            },
            {
              key: "actions",
              label: "Actions",
              headerClassName: "w-32 text-right",
              className: "text-right space-x-1",
              render: (row) => (
                <>
                  {canEdit && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleEdit(row)}
                      className="h-8 w-8 p-0 border-blue-200 text-blue-700 hover:bg-blue-50"
                      disabled={loading}
                      title="Edit"
                    >
                      <Edit3 className="h-3.5 w-3.5" />
                    </Button>
                  )}
                  {canDelete && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDelete(row._id)}
                      className="h-8 w-8 p-0 border-red-200 text-red-700 hover:bg-red-50"
                      disabled={loading}
                      title="Delete"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  )}
                </>
              ),
            },
          ]}
          data={feeStructures}
          isLoading={loading}
          emptyMessage={
            debouncedSearch
              ? "No matching fee structures found"
              : "Add your first fee structure"
          }
          emptyIcon={<IndianRupee className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
          pagination={{
            currentPage,
            totalPages,
            totalRecords: totalItems,
            limit: itemsPerPage,
            onPageChange: handlePageChange,
          }}
          cardWrapper={true}
        />
          </TabsContent>

          <TabsContent value="discounts" className="space-y-6 mt-0">
            <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
              <div>
                <h2 className="text-lg font-bold text-gray-900">Discount Structures</h2>
                <p className="text-xs text-gray-500">
                  Create percentage-based fee discounts (e.g., Sibling Discount, Scholarship) for students.
                </p>
              </div>

              {canAdd && (
                <Button
                  onClick={handleOpenAddDiscountModal}
                  style={{ backgroundColor: primaryColor }}
                  className="text-white font-bold px-4 py-2 rounded-lg text-xs flex items-center gap-1.5 shadow-sm opacity-95 hover:opacity-100 transition-opacity"
                >
                  <Plus className="w-4 h-4 stroke-[3]" /> Add Discount Structure
                </Button>
              )}
            </div>

            <DataTable
              title={`Discount Structures (${discountTotalItems.toLocaleString()})`}
              headerActions={
                <div className="relative flex-1 min-w-[200px] max-w-xs">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                  <Input
                    placeholder="Search discount structures..."
                    value={discountSearch}
                    onChange={(e) => setDiscountSearch(e.target.value)}
                    className="pl-9 h-9 text-xs bg-white border-gray-200"
                  />
                </div>
              }
              columns={[
                {
                  key: "index",
                  label: "#",
                  headerClassName: "w-12 text-center",
                  render: (_, index) => (
                    <span className="font-semibold text-xs text-gray-400 text-center block">
                      {(discountPage - 1) * itemsPerPage + index + 1}
                    </span>
                  ),
                },
                {
                  key: "name",
                  label: "Discount Name",
                  className: "font-semibold text-sm text-gray-900",
                },
                {
                  key: "description",
                  label: "Description",
                  render: (row) => (
                    <span className="text-xs text-gray-500">
                      {row.description || "—"}
                    </span>
                  ),
                },
                {
                  key: "percentage",
                  label: "Discount %",
                  headerClassName: "text-right",
                  className: "text-right",
                  render: (row) => (
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-700">
                      {row.percentage}%
                    </span>
                  ),
                },
                {
                  key: "actions",
                  label: "Actions",
                  headerClassName: "w-32 text-right",
                  className: "text-right space-x-1",
                  render: (row) => (
                    <>
                      {canEdit && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleEditDiscount(row)}
                          className="h-8 w-8 p-0 border-blue-200 text-blue-700 hover:bg-blue-50"
                          disabled={discountLoading}
                          title="Edit"
                        >
                          <Edit3 className="h-3.5 w-3.5" />
                        </Button>
                      )}
                      {canDelete && (
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() =>
                            setDeleteDiscountDialog({ open: true, id: row._id })
                          }
                          className="h-8 w-8 p-0 border-red-200 text-red-700 hover:bg-red-50"
                          disabled={discountLoading}
                          title="Delete"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </Button>
                      )}
                    </>
                  ),
                },
              ]}
              data={discountStructures}
              isLoading={discountLoading}
              emptyMessage={
                debouncedDiscountSearch
                  ? "No matching discount structures found"
                  : "Add your first discount structure"
              }
              emptyIcon={<Percent className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
              pagination={{
                currentPage: discountPage,
                totalPages: discountTotalPages,
                totalRecords: discountTotalItems,
                limit: itemsPerPage,
                onPageChange: setDiscountPage,
              }}
              cardWrapper={true}
            />
          </TabsContent>
        </Tabs>

        {/* FEE STRUCTURE FORM MODAL */}
        <Modal
          isOpen={isFormModalOpen}
          onClose={handleCancel}
          title={isEditing ? "Edit Fee Structure" : "Add Fee Structure"}
          maxWidth="max-w-md"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-gray-800">
                Fee Name <span className="text-red-500">*</span>
              </Label>
              <Input
                type="text"
                value={form.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                placeholder="Tuition Fee, Admission Fee, Computer Lab, etc."
                className="h-9 text-xs border-gray-300"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-gray-800">
                Amount (₹) <span className="text-red-500">*</span>
              </Label>
              <Input
                type="number"
                min="0"
                step="0.01"
                value={form.amount}
                onChange={(e) => handleInputChange("amount", e.target.value)}
                placeholder="0.00"
                className="h-9 text-xs border-gray-300"
              />
            </div>

            {/* MODAL FOOTER BUTTONS */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-gray-100">
              <Button
                type="button"
                variant="secondary"
                onClick={handleCancel}
                className="w-full sm:w-1/2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold h-10 text-xs"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={
                  !form.name.trim() ||
                  !form.amount ||
                  parseFloat(form.amount) <= 0 ||
                  loading
                }
                style={{ backgroundColor: primaryColor }}
                className="w-full sm:w-1/2 text-white font-bold h-10 text-xs shadow-md opacity-95 hover:opacity-100 transition-opacity"
              >
                {isEditing ? "Update Fee" : "Add Fee"}
              </Button>
            </div>
          </form>
        </Modal>

        {/* Delete Dialog */}
        <AlertDialog
          open={deleteDialog.open}
          onOpenChange={() => setDeleteDialog({ open: false, id: null })}
        >
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Fee Structure</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. Are you sure?
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel disabled={loading}>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={confirmDelete}
                className="bg-red-700 hover:bg-red-800"
                disabled={loading}
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        {/* DISCOUNT STRUCTURE FORM MODAL */}
        <Modal
          isOpen={isDiscountModalOpen}
          onClose={handleCancelDiscount}
          title={
            isEditingDiscount ? "Edit Discount Structure" : "Add Discount Structure"
          }
          maxWidth="max-w-md"
        >
          <form onSubmit={handleDiscountSubmit} className="space-y-4">
            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-gray-800">
                Discount Name <span className="text-red-500">*</span>
              </Label>
              <Input
                type="text"
                value={discountForm.name}
                onChange={(e) =>
                  setDiscountForm((prev) => ({ ...prev, name: e.target.value }))
                }
                placeholder="e.g., Sibling Discount, Merit Scholarship"
                className="h-9 text-xs border-gray-300"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-gray-800">
                Discount Percentage (%) <span className="text-red-500">*</span>
              </Label>
              <Input
                type="number"
                min="0"
                max="100"
                step="0.01"
                value={discountForm.percentage}
                onChange={(e) =>
                  setDiscountForm((prev) => ({
                    ...prev,
                    percentage: e.target.value,
                  }))
                }
                placeholder="e.g., 10"
                className="h-9 text-xs border-gray-300"
              />
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-bold text-gray-800">
                Description (Optional)
              </Label>
              <Input
                type="text"
                value={discountForm.description}
                onChange={(e) =>
                  setDiscountForm((prev) => ({
                    ...prev,
                    description: e.target.value,
                  }))
                }
                placeholder="Eligibility notes or details"
                className="h-9 text-xs border-gray-300"
              />
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-gray-100">
              <Button
                type="button"
                variant="secondary"
                onClick={handleCancelDiscount}
                className="w-full sm:w-1/2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold h-10 text-xs"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={
                  !discountForm.name.trim() ||
                  discountForm.percentage === "" ||
                  parseFloat(discountForm.percentage) < 0 ||
                  parseFloat(discountForm.percentage) > 100 ||
                  discountLoading
                }
                style={{ backgroundColor: primaryColor }}
                className="w-full sm:w-1/2 text-white font-bold h-10 text-xs shadow-md opacity-95 hover:opacity-100 transition-opacity"
              >
                {isEditingDiscount ? "Update Discount" : "Add Discount"}
              </Button>
            </div>
          </form>
        </Modal>

        {/* Delete Discount Dialog */}
        <AlertDialog
          open={deleteDiscountDialog.open}
          onOpenChange={() =>
            setDeleteDiscountDialog({ open: false, id: null })
          }
        >
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Discount Structure</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. Are you sure?
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel disabled={discountLoading}>
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction
                onClick={confirmDeleteDiscount}
                className="bg-red-700 hover:bg-red-800"
                disabled={discountLoading}
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
