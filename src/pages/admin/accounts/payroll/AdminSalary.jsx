import React, { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import DataTable from "@/components/common/DataTable";
import Modal from "@/components/common/Modal";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Plus,
  Edit,
  Trash2,
  Save,
  MonitorCheck,
  IndianRupee,
} from "lucide-react";
import { toast } from "sonner";
import {
  createSalary,
  deleteSalaryById,
  getAllSalaries,
  updateSalaryById,
} from "@/services/salary.service";
import SalariesHeader from "@/components/admin/accounts/payroll/salaries/SalariesHeader";

const AdminSalary = () => {
  const [salaries, setSalaries] = useState([]);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(false);
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    name: "",
    amount: 0,
  });

  // Calculate total salary whenever form data changes
  const calculateTotalSalary = () => {
    return formData?.amount || 0;
  };

  // Handle form input changes
  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Reset form
  const resetForm = () => {
    setFormData({
      name: "",
      amount: 0,
    });
    setIsEditing(false);
    setEditingId(null);
  };

  const handleOpenAddModal = () => {
    resetForm();
    setIsFormModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsFormModalOpen(false);
    resetForm();
  };

  async function fetchSalaries() {
    let salaryList = await getAllSalaries();
    setSalaries(salaryList || []);
  }

  useEffect(() => {
    fetchSalaries();
  }, []);

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.name || !formData.amount) {
      toast.error("Please fill in all required fields");
      return;
    }

    setLoading(true);

    try {
      if (isEditing) {
        // Update existing salary
        let updatedSalary = await updateSalaryById(editingId, formData);
        if (updatedSalary) {
          fetchSalaries();
          handleCloseModal();
        }
      } else {
        // Add new salary
        let newSalary = await createSalary(formData);
        if (newSalary) {
          fetchSalaries();
          handleCloseModal();
        }
      }
    } finally {
      setLoading(false);
    }
  };

  // Handle edit
  const handleEdit = (salary) => {
    setFormData({
      name: salary.name,
      amount: salary.amount,
    });
    setIsEditing(true);
    setEditingId(salary._id);
    setIsFormModalOpen(true);
  };

  // Handle delete
  const handleDelete = async (salary) => {
    let isDel = await deleteSalaryById(salary);
    if (isDel) {
      fetchSalaries();
    }
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(amount || 0);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Top Header & Action */}
        <SalariesHeader
          elements={[
            <Button
              key="add-salary-btn"
              onClick={handleOpenAddModal}
              className="bg-red-700 hover:bg-red-800 text-white font-semibold shadow-md transition-all flex items-center gap-2"
            >
              <Plus className="h-4 w-4" />
              Add Salary
            </Button>,
          ]}
        />

        {/* Full-width Salary Data Table */}
        <DataTable
          title="All Salaries"
          titleIcon={<IndianRupee className="h-4 w-4" />}
          headerBadge={`${salaries.length} Total`}
          columns={[
            {
              key: "name",
              label: "Name",
              render: (salary) => (
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center">
                    <MonitorCheck className="h-4 w-4 text-gray-500" />
                  </div>
                  <span className="font-semibold text-sm text-gray-900">
                    {salary.name}
                  </span>
                </div>
              ),
            },
            {
              key: "amount",
              label: "Amount",
              render: (salary) => (
                <span className="font-bold text-xs text-emerald-700">
                  {formatCurrency(salary.amount)}
                </span>
              ),
            },
            {
              key: "actions",
              label: "Actions",
              headerClassName: "w-32 text-center",
              className: "text-center",
              render: (salary) => (
                <div className="flex items-center justify-center gap-1.5">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => handleEdit(salary)}
                    className="h-8 w-8 p-0 border-blue-200 text-blue-600 hover:bg-blue-50"
                    title="Edit"
                  >
                    <Edit className="h-3.5 w-3.5" />
                  </Button>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <Button
                        size="sm"
                        variant="outline"
                        className="h-8 w-8 p-0 border-red-200 text-red-600 hover:bg-red-50"
                        title="Delete"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Delete Salary</AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to delete the salary for {salary.name}? This action cannot be undone.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction
                          onClick={() => handleDelete(salary)}
                          className="bg-red-700 hover:bg-red-800"
                        >
                          Delete
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              ),
            },
          ]}
          data={salaries}
          itemsPerPage={10}
          emptyMessage="No salaries added yet."
          cardWrapper={true}
        />

        {/* Shared Add/Edit Form Modal */}
        <Modal
          isOpen={isFormModalOpen}
          onClose={handleCloseModal}
          title={isEditing ? "Edit Salary" : "Add New Salary"}
          maxWidth="max-w-md"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Name */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                Name <span className="text-red-700">*</span>
              </Label>
              <Input
                type="text"
                placeholder="Enter salary name"
                value={formData.name}
                onChange={(e) => handleInputChange("name", e.target.value)}
                className="border-gray-300 text-sm"
                required
              />
            </div>

            {/* Amount */}
            <div className="space-y-2">
              <Label className="text-sm font-medium text-gray-700">
                Amount <span className="text-red-700">*</span>
              </Label>
              <Input
                type="number"
                placeholder="Enter amount"
                value={formData.amount}
                onChange={(e) => handleInputChange("amount", e.target.value)}
                className="border-gray-300 text-sm"
                required
              />
            </div>

            {/* Total Salary Display */}
            <div className="p-3 bg-gray-50 border border-gray-200 rounded-lg">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium text-gray-700">
                  Total Salary:
                </span>
                <span className="text-lg font-bold text-red-700">
                  {formatCurrency(calculateTotalSalary())}
                </span>
              </div>
            </div>

            {/* Modal Form Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
              <Button
                type="button"
                variant="outline"
                onClick={handleCloseModal}
                className="border-gray-300"
                disabled={loading}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-red-700 hover:bg-red-800 text-white font-medium"
                disabled={loading}
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2" />
                    {isEditing ? "Updating..." : "Adding..."}
                  </>
                ) : (
                  <>
                    <Save className="h-4 w-4 mr-2" />
                    {isEditing ? "Update" : "Add"} Salary
                  </>
                )}
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </div>
  );
};

export default AdminSalary;
