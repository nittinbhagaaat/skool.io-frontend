import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import DataTable from "@/components/common/DataTable";
import MultiStepForm from "@/components/common/MultiStepForm";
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
import {
  Users,
  Shield,
  Key,
  Mail,
  Phone,
  Edit,
  Trash2,
  Plus,
  X,
  Lock,
  User,
  Power,
  Check,
  CheckSquare,
  Square,
  Search,
} from "lucide-react";
import { toast } from "sonner";
import AdminUserManagementOperatorHeader from "@/components/admin/user-management/AdminUserManagementOperatorHeader";
import {
  getAllOperators,
  createOperator,
  updateOperator,
  toggleOperatorStatus,
  deleteOperator,
} from "@/services/operator.service";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const modulesList = [
  { key: "frontdesk", label: "Front Desk" },
  { key: "hr", label: "Human Resource" },
  { key: "academics", label: "Academics" },
  { key: "students", label: "Students" },
  { key: "teachers", label: "Teachers" },
  { key: "attendance", label: "Attendance" },
  { key: "timetable", label: "Timetable" },
  { key: "results", label: "Results" },
  { key: "transport", label: "Transport" },
  { key: "certificates", label: "Certificates" },
  { key: "idCards", label: "ID Cards" },
  { key: "accounts", label: "Accounts" },
  { key: "reports", label: "Reports" },
];

const initialPermissionState = () => {
  const perm = {};
  modulesList.forEach((m) => {
    perm[m.key] = { read: false, add: false, edit: false, delete: false };
  });
  return perm;
};

const initialFormState = {
  name: "",
  username: "",
  password: "",
  email: "",
  phone: "",
  permissions: initialPermissionState(),
};

export default function AdminOperators() {
  const [operators, setOperators] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");

  // Form States
  const [form, setForm] = useState(initialFormState);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [operatorStep, setOperatorStep] = useState(0);

  // Delete Alert States
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingOperator, setDeletingOperator] = useState(null);

  const columns = [
    {
      key: "index",
      label: "#",
      headerClassName: "w-12 text-center",
      render: (_, index) => (
        <span className="font-semibold text-xs text-gray-400 text-center block">
          {index + 1}
        </span>
      ),
    },
    {
      key: "name",
      label: "Operator",
      render: (operator) => (
        <div>
          <div className="font-bold text-gray-900">{operator.name}</div>
          <div className="text-xs text-gray-500 flex items-center gap-1 mt-1">
            <User className="h-3 w-3" />
            {operator.username}
          </div>
        </div>
      ),
    },
    {
      key: "contact",
      label: "Contact",
      render: (operator) => (
        <div className="space-y-1">
          {operator.email && (
            <div className="text-xs text-gray-600 flex items-center gap-1.5">
              <Mail className="h-3 w-3 text-gray-400" />
              {operator.email}
            </div>
          )}
          {operator.phone && (
            <div className="text-xs text-gray-600 flex items-center gap-1.5">
              <Phone className="h-3 w-3 text-gray-400" />
              {operator.phone}
            </div>
          )}
          {!operator.email && !operator.phone && (
            <span className="text-xs text-gray-400">N/A</span>
          )}
        </div>
      ),
    },
    {
      key: "permissions",
      label: "Permissions (Active Modules)",
      className: "max-w-md",
      render: (operator) => {
        const activePermissions = Object.entries(operator.permissions || {})
          .filter(([_, perms]) => perms.read || perms.add || perms.edit || perms.delete)
          .map(([key]) => {
            const m = modulesList.find((ml) => ml.key === key);
            return m ? m.label : key;
          });

        return (
          <div className="flex flex-wrap gap-1.5">
            {activePermissions.length === 0 ? (
              <span className="text-xs text-gray-400 font-medium italic">No access</span>
            ) : activePermissions.length === modulesList.length ? (
              <Badge className="bg-red-50 text-red-700 border border-red-200">
                Full Control
              </Badge>
            ) : (
              activePermissions.map((label) => (
                <Badge
                  key={label}
                  variant="secondary"
                  className="text-[10px] bg-slate-50 border border-slate-200 text-slate-700"
                >
                  {label}
                </Badge>
              ))
            )}
          </div>
        );
      },
    },
    {
      key: "status",
      label: "Status",
      headerClassName: "text-center",
      className: "text-center",
      render: (operator) => (
        <button
          onClick={() => handleToggleStatus(operator._id)}
          className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold transition-all duration-200 border ${
            operator.status === "active"
              ? "bg-green-50 text-green-700 border-green-200 hover:bg-green-100/50"
              : "bg-red-50 text-red-700 border-red-200 hover:bg-red-100/50"
          }`}
        >
          <Power className="h-3 w-3" />
          {operator.status === "active" ? "Active" : "Inactive"}
        </button>
      ),
    },
    {
      key: "actions",
      label: "Actions",
      headerClassName: "text-right",
      className: "text-right",
      render: (operator) => (
        <div className="flex justify-end gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={() => handleEditClick(operator)}
            className="h-8 w-8 text-gray-600 hover:text-red-700 hover:bg-red-50 border-gray-200"
          >
            <Edit className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={() => handleDeleteTrigger(operator)}
            className="h-8 w-8 text-gray-600 hover:text-red-700 hover:bg-red-50 border-gray-200"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  useEffect(() => {
    fetchOperators();
  }, []);

  const fetchOperators = async () => {
    setLoading(true);
    try {
      const data = await getAllOperators();
      setOperators(data || []);
    } catch (error) {
      console.error("Failed to load operators:", error);
      setOperators([]);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const handlePermissionToggle = (moduleKey, action) => {
    setForm((prev) => {
      const updatedPermissions = { ...prev.permissions };
      const currentModulePerm = { ...updatedPermissions[moduleKey] };
      currentModulePerm[action] = !currentModulePerm[action];
      updatedPermissions[moduleKey] = currentModulePerm;
      return { ...prev, permissions: updatedPermissions };
    });
  };

  // Preset Handlers
  const applyPreset = (preset) => {
    setForm((prev) => {
      const updatedPermissions = {};
      modulesList.forEach((m) => {
        if (preset === "full") {
          updatedPermissions[m.key] = { read: true, add: true, edit: true, delete: true };
        } else if (preset === "read") {
          updatedPermissions[m.key] = { read: true, add: false, edit: false, delete: false };
        } else {
          updatedPermissions[m.key] = { read: false, add: false, edit: false, delete: false };
        }
      });
      return { ...prev, permissions: updatedPermissions };
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.username.trim()) {
      toast.error("Name and username are required");
      return;
    }

    if (!isEditing && !form.password.trim()) {
      toast.error("Password is required for new operators");
      return;
    }

    try {
      if (isEditing) {
        const updatePayload = {
          name: form.name,
          email: form.email,
          phone: form.phone,
          permissions: form.permissions,
        };
        if (form.password.trim()) {
          updatePayload.password = form.password;
        }
        const updated = await updateOperator(editingId, updatePayload);
        if (updated) {
          fetchOperators();
          closeModal();
        }
      } else {
        const created = await createOperator(form);
        if (created) {
          fetchOperators();
          closeModal();
        }
      }
    } catch (error) {
      console.error("Submit failed:", error);
    }
  };

  const handleEditClick = (operator) => {
    setIsEditing(true);
    setEditingId(operator._id);
    setForm({
      name: operator.name || "",
      username: operator.username || "",
      password: "", // Leave blank unless changing
      email: operator.email || "",
      phone: operator.phone || "",
      permissions: operator.permissions || initialPermissionState(),
    });
    setIsModalOpen(true);
  };

  const handleToggleStatus = async (id) => {
    try {
      const updated = await toggleOperatorStatus(id);
      if (updated) {
        setOperators((prev) =>
          prev.map((op) => (op._id === id ? { ...op, status: updated.status } : op))
        );
      }
    } catch (error) {
      console.error("Status toggle failed:", error);
    }
  };

  const handleDeleteTrigger = (operator) => {
    setDeletingOperator(operator);
    setIsDeleteOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!deletingOperator) return;
    try {
      const success = await deleteOperator(deletingOperator._id);
      if (success) {
        fetchOperators();
      }
    } catch (error) {
      console.error("Delete failed:", error);
    } finally {
      setIsDeleteOpen(false);
      setDeletingOperator(null);
    }
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setIsEditing(false);
    setEditingId(null);
    setOperatorStep(0);
    setForm(initialFormState);
  };

  const filteredOperators = operators.filter((op) => {
    const matchesSearch =
      op.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      op.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (op.email && op.email.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesStatus =
      statusFilter === "ALL" || op.status.toUpperCase() === statusFilter;

    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 via-red-50/10 to-indigo-50/10 p-4 md:p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <AdminUserManagementOperatorHeader />

        {/* Operators Table */}
        <DataTable
          title="Operator Accounts"
          titleIcon={<Users className="h-4 w-4" />}
          headerBadge={`${filteredOperators.length} Total`}
          headerActions={
            <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
              <div className="relative w-full sm:w-auto min-w-[200px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                <Input
                  placeholder="Search operators..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 h-9 text-xs bg-white border-gray-200"
                />
              </div>

              <div className="flex rounded-lg border border-gray-200 bg-white p-1">
                {["ALL", "ACTIVE", "INACTIVE"].map((status) => (
                  <button
                    key={status}
                    onClick={() => setStatusFilter(status)}
                    className={`px-2.5 py-1 text-[11px] font-semibold rounded-md transition-all duration-200 ${
                      statusFilter === status
                        ? "bg-red-700 text-white shadow-2xs"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                  >
                    {status}
                  </button>
                ))}
              </div>

              <Button
                onClick={() => {
                  setIsEditing(false);
                  setForm(initialFormState);
                  setIsModalOpen(true);
                }}
                className="h-9 text-xs bg-red-700 hover:bg-red-800 text-white shadow-2xs shrink-0"
              >
                <Plus className="h-3.5 w-3.5 mr-1.5" />
                Add Operator
              </Button>
            </div>
          }
          columns={columns}
          data={filteredOperators}
          isLoading={loading}
          itemsPerPage={10}
          emptyMessage="No operators found matching your criteria"
          emptyIcon={<Users className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
          cardWrapper={true}
        />
      </div>

      {/* Add/Edit Modal (Custom overlay with glassmorphism) */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs overflow-y-auto">
          <div className="relative w-full max-w-4xl bg-white rounded-xl shadow-2xl border border-gray-100 flex flex-col my-8 max-h-[90vh]">
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-gray-100 bg-linear-to-r from-red-800 to-red-700 text-white rounded-t-xl">
              <div>
                <h3 className="text-lg font-bold">
                  {isEditing ? "Edit Operator Account" : "Add Operator Account"}
                </h3>
                <p className="text-xs text-red-100 mt-1">
                  Credentials and permission matrix for school operators
                </p>
              </div>
              <button
                onClick={closeModal}
                className="p-1 rounded-full text-red-100 hover:bg-white/10 hover:text-white transition-all duration-200"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <MultiStepForm
              variant="modal"
              bodyHeightClass="h-[370px] sm:h-[400px]"
              currentStep={operatorStep}
              onStepChange={setOperatorStep}
              onSubmit={handleSubmit}
              allowFreeNavigation={isEditing}
              submitLabel={isEditing ? "Save Changes" : "Create Operator"}
              submittingLabel={isEditing ? "Saving..." : "Creating..."}
              footerExtra={
                <Button
                  type="button"
                  variant="outline"
                  onClick={closeModal}
                  className="border-gray-200"
                >
                  Cancel
                </Button>
              }
              steps={[
                {
                  id: "account",
                  title: "Account Details",
                  shortTitle: "Account Details",
                  icon: User,
                  description: "Operator credentials & contact info",
                  validate: () => {
                    if (!form.name?.trim()) return "Full Name is required.";
                    if (!form.username?.trim()) return "Username is required.";
                    if (!isEditing && !form.password?.trim())
                      return "Password is required for new operators.";
                    return true;
                  },
                  content: (
                    <div className="bg-gray-50/50 p-4 rounded-xl border border-gray-100">
                      <h4 className="text-sm font-semibold text-gray-900 mb-4 flex items-center gap-1.5 border-b border-gray-200/80 pb-2">
                        <User className="h-4 w-4 text-red-700" />
                        Account Details
                      </h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">
                            Full Name <span className="text-red-700">*</span>
                          </Label>
                          <Input
                            id="name"
                            placeholder="e.g. John Doe"
                            value={form.name}
                            onChange={handleInputChange}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="username">
                            Username <span className="text-red-700">*</span>
                          </Label>
                          <Input
                            id="username"
                            placeholder="e.g. johndoe_ops"
                            value={form.username}
                            onChange={handleInputChange}
                            disabled={isEditing}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="password">
                            {isEditing
                              ? "New Password (Leave blank to keep old)"
                              : "Password"}{" "}
                            {!isEditing && (
                              <span className="text-red-700">*</span>
                            )}
                          </Label>
                          <Input
                            id="password"
                            type="password"
                            placeholder={
                              isEditing ? "••••••••" : "At least 6 characters"
                            }
                            value={form.password}
                            onChange={handleInputChange}
                          />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="email">Email Address</Label>
                          <Input
                            id="email"
                            type="email"
                            placeholder="e.g. john@school.com"
                            value={form.email}
                            onChange={handleInputChange}
                          />
                        </div>

                        <div className="space-y-2 md:col-span-2">
                          <Label htmlFor="phone">Phone Number</Label>
                          <Input
                            id="phone"
                            placeholder="e.g. 9876543210"
                            value={form.phone}
                            onChange={handleInputChange}
                          />
                        </div>
                      </div>
                    </div>
                  ),
                },
                {
                  id: "permissions",
                  title: "Module Permissions Matrix",
                  shortTitle: "Permissions",
                  icon: Shield,
                  description: "Assign CRUD access across school modules",
                  content: (
                    <div className="bg-gray-50/50 p-4 rounded-xl border border-gray-100">
                      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-3 border-b border-gray-200/80 pb-3 mb-3">
                        <h4 className="text-sm font-semibold text-gray-900 flex items-center gap-1.5">
                          <Shield className="h-4 w-4 text-red-700" />
                          Module Permissions Matrix
                        </h4>

                        <div className="flex items-center gap-2">
                          <span className="text-xs text-gray-500 font-medium">
                            Presets:
                          </span>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => applyPreset("full")}
                            className="h-7 text-[10px] px-2.5 border-red-200 text-red-700 hover:bg-red-50 hover:text-red-800"
                          >
                            Full Control
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => applyPreset("read")}
                            className="h-7 text-[10px] px-2.5 border-slate-200 text-slate-700 hover:bg-slate-50"
                          >
                            Read Only
                          </Button>
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => applyPreset("clear")}
                            className="h-7 text-[10px] px-2.5 border-slate-200 text-slate-700 hover:bg-slate-50"
                          >
                            Clear All
                          </Button>
                        </div>
                      </div>

                      <div className="border border-gray-200 rounded-lg overflow-hidden bg-white">
                        <Table>
                          <TableHeader className="bg-slate-50">
                            <TableRow>
                              <TableHead className="font-semibold text-slate-800 w-1/3">
                                Module
                              </TableHead>
                              <TableHead className="font-semibold text-slate-800 text-center">
                                Read / View
                              </TableHead>
                              <TableHead className="font-semibold text-slate-800 text-center">
                                Add / Create
                              </TableHead>
                              <TableHead className="font-semibold text-slate-800 text-center">
                                Edit / Update
                              </TableHead>
                              <TableHead className="font-semibold text-slate-800 text-center">
                                Delete
                              </TableHead>
                            </TableRow>
                          </TableHeader>
                          <TableBody>
                            {modulesList.map((m) => {
                              const modulePerms = form.permissions[m.key] || {
                                read: false,
                                add: false,
                                edit: false,
                                delete: false,
                              };

                              return (
                                <TableRow
                                  key={m.key}
                                  className="hover:bg-slate-50/50"
                                >
                                  <TableCell className="font-semibold text-slate-900 text-sm">
                                    {m.label}
                                  </TableCell>

                                  <TableCell className="text-center">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handlePermissionToggle(m.key, "read")
                                      }
                                      className="inline-flex p-1 rounded-md text-gray-500 hover:bg-gray-100"
                                    >
                                      {modulePerms.read ? (
                                        <CheckSquare className="h-5 w-5 text-red-700 fill-red-50" />
                                      ) : (
                                        <Square className="h-5 w-5 text-gray-300" />
                                      )}
                                    </button>
                                  </TableCell>

                                  <TableCell className="text-center">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handlePermissionToggle(m.key, "add")
                                      }
                                      className="inline-flex p-1 rounded-md text-gray-500 hover:bg-gray-100"
                                    >
                                      {modulePerms.add ? (
                                        <CheckSquare className="h-5 w-5 text-red-700 fill-red-50" />
                                      ) : (
                                        <Square className="h-5 w-5 text-gray-300" />
                                      )}
                                    </button>
                                  </TableCell>

                                  <TableCell className="text-center">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handlePermissionToggle(m.key, "edit")
                                      }
                                      className="inline-flex p-1 rounded-md text-gray-500 hover:bg-gray-100"
                                    >
                                      {modulePerms.edit ? (
                                        <CheckSquare className="h-5 w-5 text-red-700 fill-red-50" />
                                      ) : (
                                        <Square className="h-5 w-5 text-gray-300" />
                                      )}
                                    </button>
                                  </TableCell>

                                  <TableCell className="text-center">
                                    <button
                                      type="button"
                                      onClick={() =>
                                        handlePermissionToggle(m.key, "delete")
                                      }
                                      className="inline-flex p-1 rounded-md text-gray-500 hover:bg-gray-100"
                                    >
                                      {modulePerms.delete ? (
                                        <CheckSquare className="h-5 w-5 text-red-700 fill-red-50" />
                                      ) : (
                                        <Square className="h-5 w-5 text-gray-300" />
                                      )}
                                    </button>
                                  </TableCell>
                                </TableRow>
                              );
                            })}
                          </TableBody>
                        </Table>
                      </div>
                    </div>
                  ),
                },
              ]}
            />
          </div>
        </div>
      )}

      {/* Delete Confirmation Alert Dialog */}
      <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle className="text-gray-900 font-bold">Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription className="text-gray-500 text-sm">
              This will permanently delete the operator account for{" "}
              <strong className="text-gray-900">{deletingOperator?.name}</strong>. The operator will no longer be able to log in.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="border-gray-200">Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleDeleteConfirm}
              className="bg-red-700 hover:bg-red-800 text-white"
            >
              Delete Account
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
