/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Edit, Trash2, Plus } from "lucide-react";
import { toast } from "sonner";
import DataTable from "@/components/common/DataTable";
import {
  getAllIncomes,
  createIncome,
  updateIncomeById,
  deleteIncomeById,
} from "@/services/income.service";
import { getAllSessions } from "@/services/session.service";
import IncomeHeader from "@/components/admin/accounts/income/IncomeHeader";
import { usePermissions } from "@/hooks/usePermissions";
import { useTheme } from "@/context/ThemeProvider";
import Modal from "@/components/common/Modal";
import { getPrimaryColor } from "@/theme";

const paymentModes = ["Cash", "Online", "Bank Transfer", "Cheque"];

const todayStr = new Date().toISOString().slice(0, 10);

const initialFormState = {
  date: todayStr,
  incomeName: "",
  amount: "",
  paymentMode: "",
  remark: "",
};

export default function AdminIncome() {
  const { theme } = useTheme();
  const primaryColor = getPrimaryColor(theme);

  const [incomes, setIncomes] = useState([]);
  const [filteredIncomes, setFilteredIncomes] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [form, setForm] = useState(initialFormState);
  const [sessionFilter, setSessionFilter] = useState("ALL");
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  // Form Modal state
  const [isFormModalOpen, setIsFormModalOpen] = useState(false);

  const { canAdd, canEdit, canDelete } = usePermissions("accounts");

  useEffect(() => {
    fetchSessions();
    fetchIncomes();
  }, []);

  useEffect(() => {
    if (sessionFilter === "ALL") {
      setFilteredIncomes(incomes);
    } else {
      setFilteredIncomes(
        incomes.filter((inc) => inc.session === sessionFilter)
      );
    }
  }, [sessionFilter, incomes]);

  const fetchSessions = async () => {
    try {
      const data = await getAllSessions();
      setSessions(data || []);
      if (data && data.length > 0 && !form.session) {
        setForm((prev) => ({ ...prev, session: data[0].session }));
      }
    } catch {
      setSessions([]);
    }
  };

  const fetchIncomes = async () => {
    setLoading(true);
    try {
      const data = await getAllIncomes();
      setIncomes(data || []);
      setFilteredIncomes(data || []);
    } finally {
      setLoading(false);
    }
  };

  const handleFormChange = (field, value) => {
    setForm((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleOpenAddModal = () => {
    setForm({ ...initialFormState, date: new Date().toISOString().slice(0, 10) });
    setIsEditing(false);
    setEditingId(null);
    setIsFormModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsFormModalOpen(false);
    setForm(initialFormState);
    setIsEditing(false);
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.date || !form.incomeName || !form.amount || !form.paymentMode) {
      toast.error("Please fill all required fields");
      return;
    }
    try {
      if (isEditing) {
        await updateIncomeById(editingId, form);
      } else {
        await createIncome(form);
      }
      fetchIncomes();
      handleCloseModal();
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = (inc) => {
    setForm({
      date: inc.date ? inc.date.slice(0, 10) : todayStr,
      incomeName: inc.incomeName,
      amount: inc.amount,
      paymentMode: inc.paymentMode,
      remark: inc.remark,
    });
    setIsEditing(true);
    setEditingId(inc._id);
    setIsFormModalOpen(true);
  };

  const handleDelete = async (inc) => {
    try {
      await deleteIncomeById(inc._id);
      fetchIncomes();
      if (isEditing && editingId === inc._id) {
        handleCloseModal();
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-6 space-y-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <IncomeHeader />

        {/* TOP ACTION BAR */}
        <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-xl border border-gray-200 shadow-sm">
          <div>
            <h2 className="text-lg font-bold text-gray-900">Income Ledger</h2>
            <p className="text-xs text-gray-500">Record and track school revenue entries.</p>
          </div>

          {canAdd && (
            <Button
              onClick={handleOpenAddModal}
              style={{ backgroundColor: primaryColor }}
              className="text-white font-bold px-4 py-2 rounded-lg text-xs flex items-center gap-1.5 shadow-sm opacity-95 hover:opacity-100 transition-opacity"
            >
              <Plus className="w-4 h-4 stroke-[3]" /> Add Income
            </Button>
          )}
        </div>

        {/* FULL WIDTH INCOME TABLE */}
        <DataTable
          title="Income Records"
          headerActions={
            <Select
              value={sessionFilter}
              onValueChange={setSessionFilter}
            >
              <SelectTrigger className="w-[160px] h-9 text-xs bg-white border-gray-200">
                <SelectValue placeholder="Filter by session" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="ALL">All Sessions</SelectItem>
                {sessions.length > 0 ? (
                  sessions.map((sessionObj) => (
                    <SelectItem
                      key={sessionObj.session}
                      value={sessionObj.session}
                    >
                      {sessionObj.session}
                    </SelectItem>
                  ))
                ) : (
                  <div className="px-3 py-2 text-sm text-muted-foreground">
                    No sessions available
                  </div>
                )}
              </SelectContent>
            </Select>
          }
          columns={[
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
              key: "date",
              label: "Date",
              className: "text-xs text-gray-600 font-medium",
              render: (row) => (row.date ? row.date.slice(0, 10) : ""),
            },
            {
              key: "incomeName",
              label: "Income Name",
              className: "font-semibold text-sm text-gray-900",
            },
            {
              key: "amount",
              label: "Amount",
              className: "font-semibold text-xs text-emerald-700",
              render: (row) => `₹${row.amount}`,
            },
            {
              key: "paymentMode",
              label: "Payment Mode",
              className: "text-xs text-gray-700",
            },
            {
              key: "remark",
              label: "Remark",
              render: (row) => (
                <span className={row.remark ? "text-xs text-gray-700" : "text-xs text-red-600 font-medium"}>
                  {row.remark || "NIL"}
                </span>
              ),
            },
            {
              key: "session",
              label: "Session",
              className: "text-xs text-gray-600 font-medium",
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
                      className="h-8 w-8 p-0 border-blue-200 text-blue-600 hover:bg-blue-50"
                      title="Edit"
                    >
                      <Edit className="h-3.5 w-3.5" />
                    </Button>
                  )}
                  {canDelete && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleDelete(row)}
                      className="h-8 w-8 p-0 border-red-200 text-red-600 hover:bg-red-50"
                      title="Delete"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </Button>
                  )}
                </>
              ),
            },
          ]}
          data={filteredIncomes}
          isLoading={loading}
          itemsPerPage={10}
          emptyMessage="No income records found."
          cardWrapper={true}
        />

        {/* INCOME FORM MODAL */}
        <Modal
          isOpen={isFormModalOpen}
          onClose={handleCloseModal}
          title={isEditing ? "Edit Income Record" : "Add Income Record"}
          maxWidth="max-w-2xl"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-gray-800">
                  Date <span className="text-red-500">*</span>
                </Label>
                <Input
                  type="date"
                  value={form.date}
                  onChange={(e) => handleFormChange("date", e.target.value)}
                  className="h-9 text-xs border-gray-300"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-gray-800">
                  Income Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  type="text"
                  placeholder="e.g. Donation, Hall Rent, Fees"
                  value={form.incomeName}
                  onChange={(e) => handleFormChange("incomeName", e.target.value)}
                  className="h-9 text-xs border-gray-300"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-gray-800">
                  Amount <span className="text-red-500">*</span>
                </Label>
                <Input
                  type="number"
                  placeholder="Enter amount (₹)"
                  value={form.amount}
                  onChange={(e) => handleFormChange("amount", e.target.value)}
                  className="h-9 text-xs border-gray-300"
                />
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs font-bold text-gray-800">
                  Payment Mode <span className="text-red-500">*</span>
                </Label>
                <Select
                  value={form.paymentMode}
                  onValueChange={(value) => handleFormChange("paymentMode", value)}
                >
                  <SelectTrigger className="h-9 text-xs border-gray-300">
                    <SelectValue placeholder="Select payment mode" />
                  </SelectTrigger>
                  <SelectContent>
                    {paymentModes.map((mode) => (
                      <SelectItem key={mode} value={mode}>
                        {mode}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5 sm:col-span-2">
                <Label className="text-xs font-bold text-gray-800">Remark</Label>
                <Input
                  type="text"
                  placeholder="Enter additional remarks or transaction notes"
                  value={form.remark}
                  onChange={(e) => handleFormChange("remark", e.target.value)}
                  className="h-9 text-xs border-gray-300"
                />
              </div>
            </div>

            {/* MODAL FOOTER BUTTONS */}
            <div className="flex flex-col sm:flex-row items-center gap-3 pt-4 border-t border-gray-100">
              <Button
                type="button"
                variant="secondary"
                onClick={handleCloseModal}
                className="w-full sm:w-1/2 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold h-10 text-xs"
              >
                Close
              </Button>
              <Button
                type="submit"
                disabled={loading}
                style={{ backgroundColor: primaryColor }}
                className="w-full sm:w-1/2 text-white font-bold h-10 text-xs shadow-md opacity-95 hover:opacity-100 transition-opacity"
              >
                {isEditing ? "Update Income" : "Add Income"}
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </div>
  );
}
