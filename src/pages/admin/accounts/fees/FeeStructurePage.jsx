/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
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
import { Edit3, Trash2, Search, IndianRupee } from "lucide-react";
import { toast } from "sonner";
import LoadingComponent from "@/components/common/LoadingComponent";
import {
  createFeeStructure,
  updateFeeStructure,
  deleteFeeStructure,
  getAllFeeStructures,
} from "@/services/feeStructure.service";
import { Pagination } from "@/components/common/Pagination";
import FeesStructureHeader from "@/components/admin/accounts/fees/feestructure/FeesStructureHeader";

export default function FeeStructurePage() {
  // Form state
  const [form, setForm] = useState({ name: "", amount: "" });
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);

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

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setCurrentPage(1);
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery]);

  // ✅ Fixed: Using service + proper useEffect dependencies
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

  // ✅ Fixed: Proper useEffect dependencies
  useEffect(() => {
    fetchFeeStructures();
  }, [currentPage, debouncedSearch]);

  const handleInputChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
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
        setForm({ name: "", amount: "" });
        setIsEditing(false);
        setEditingId(null);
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
    window.scrollTo({ top: 0, behavior: "smooth" });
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

  const handleCancel = () => {
    setForm({ name: "", amount: "" });
    setIsEditing(false);
    setEditingId(null);
  };

  // ✅ Fixed: Moved inside component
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

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <FeesStructureHeader totalItems={totalItems} />

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* LEFT: Form */}
          <div className="lg:col-span-1">
            <Card className="shadow-sm sticky top-6 h-fit">
              <CardContent className="px-6">
                <h2 className="text-lg font-semibold mb-6 flex items-center gap-2">
                  <IndianRupee className="h-5 w-5 text-red-700" />
                  {isEditing ? "Edit Fee" : "Add New Fee"}
                </h2>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label>Fee Name *</Label>
                    <Input
                      type="text"
                      value={form.name}
                      onChange={(e) =>
                        handleInputChange("name", e.target.value)
                      }
                      placeholder="Tuition Fee, Admission Fee, etc."
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Amount (₹) *</Label>
                    <Input
                      type="number"
                      min="0"
                      step="0.01"
                      value={form.amount}
                      onChange={(e) =>
                        handleInputChange("amount", e.target.value)
                      }
                      placeholder="0.00"
                    />
                  </div>
                  <div className="flex gap-3 pt-2">
                    <Button
                      type="submit"
                      className="flex-1 bg-red-700 hover:bg-red-7800"
                      disabled={
                        !form.name.trim() ||
                        !form.amount ||
                        parseFloat(form.amount) <= 0 ||
                        loading
                      }
                    >
                      {isEditing ? "Update Fee" : "Add Fee"}
                    </Button>
                    {isEditing && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleCancel}
                        className="flex-1"
                        disabled={loading}
                      >
                        Cancel
                      </Button>
                    )}
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* RIGHT: Table with Pagination */}
          <div className="lg:col-span-2">
            <Card className="shadow-sm">
              <CardContent className="px-6">
                {/* Header with Search */}
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-4">
                  <h2 className="text-lg font-semibold text-gray-900 w-full flex-1">
                    Fee Structures ({totalItems.toLocaleString()})
                  </h2>
                  <div className="flex gap-3 w-full sm:w-auto flex-1">
                    <div className="relative flex-1 max-w-md">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                      <Input
                        placeholder="Search fee structures..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="pl-10 h-10"
                      />
                    </div>
                  </div>
                </div>

                {/* Table */}
                <div className="overflow-x-auto rounded-lg border">
                  {loading ? (
                    <div className="p-12 text-center">
                      <LoadingComponent />
                    </div>
                  ) : feeStructures.length === 0 ? (
                    <div className="p-16 text-center text-gray-500">
                      <IndianRupee className="h-16 w-16 mx-auto mb-4 text-gray-300" />
                      <p className="text-xl font-semibold mb-2">
                        No fee structures
                      </p>
                      <p className="text-sm">
                        {debouncedSearch
                          ? "No matching fee structures found"
                          : "Add your first fee structure"}
                      </p>
                    </div>
                  ) : (
                    <>
                      <Table>
                        <TableHeader className="bg-gray-50">
                          <TableRow>
                            <TableHead className="w-12">#</TableHead>
                            <TableHead>Name</TableHead>
                            <TableHead className="text-right">Amount</TableHead>
                            <TableHead className="w-40 text-right">
                              Actions
                            </TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {feeStructures.map((structure, idx) => (
                            <TableRow
                              key={structure._id}
                              className="hover:bg-gray-50/70 border-b"
                            >
                              <TableCell className="font-mono text-sm">
                                {(currentPage - 1) * itemsPerPage + idx + 1}
                              </TableCell>
                              <TableCell className="font-medium text-gray-900">
                                {structure.name}
                              </TableCell>
                              <TableCell className="text-right">
                                <span className="text-lg font-semibold text-green-600">
                                  {formatAmount(structure.amount)}
                                </span>
                              </TableCell>
                              <TableCell className="text-right space-x-2">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleEdit(structure)}
                                  className="h-9 px-3 border-blue-200 text-blue-700 hover:bg-blue-50"
                                  disabled={loading}
                                >
                                  <Edit3 className="h-4 w-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleDelete(structure._id)}
                                  className="h-9 px-3 border-red-200 text-red-700 hover:bg-red-50"
                                  disabled={loading}
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                      <div className="px-2 pb-3 pt-3">
                        <Pagination
                          currentPage={currentPage}
                          totalPages={totalPages}
                          totalItems={totalItems}
                          itemsPerPage={itemsPerPage}
                          onPageChange={handlePageChange}
                        />
                      </div>
                    </>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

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
      </div>
    </div>
  );
}
