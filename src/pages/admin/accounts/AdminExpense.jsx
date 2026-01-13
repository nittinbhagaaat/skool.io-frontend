/* eslint-disable react-hooks/exhaustive-deps */
import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Edit, Trash2 } from "lucide-react";
import { toast } from "sonner";
import {
  getAllExpenses,
  createExpense,
  updateExpenseById,
  deleteExpenseById,
} from "@/services/expense.service";
import { getAllSessions } from "@/services/session.service";
import LoadingComponent from "@/components/common/LoadingComponent";
import ExpenseHeader from "@/components/admin/accounts/expense/ExpenseHeader";

const paymentModes = ["Cash", "Online", "Bank Transfer", "Cheque"];

const initialFormState = {
  date: "",
  expenseName: "",
  amount: "",
  paymentMode: "",
  remark: "",
  session: "",
};

export default function AdminExpense() {
  const [expenses, setExpenses] = useState([]);
  const [filteredExpenses, setFilteredExpenses] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [form, setForm] = useState(initialFormState);
  const [sessionFilter, setSessionFilter] = useState("ALL");
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSessions();
    fetchExpenses();
  }, []);

  useEffect(() => {
    if (sessionFilter === "ALL") {
      setFilteredExpenses(expenses);
    } else {
      setFilteredExpenses(
        expenses.filter((expense) => expense.session === sessionFilter)
      );
    }
  }, [sessionFilter, expenses]);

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

  const fetchExpenses = async () => {
    setLoading(true);
    try {
      const data = await getAllExpenses();
      setExpenses(data || []);
      setFilteredExpenses(data || []);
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.date || !form.expenseName || !form.amount || !form.paymentMode) {
      toast.error("Please fill all required fields");
      return;
    }
    try {
      if (isEditing) {
        await updateExpenseById(editingId, form);
      } else {
        await createExpense(form);
      }
      fetchExpenses();
      setForm(initialFormState);
      setIsEditing(false);
      setEditingId(null);
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = (inc) => {
    setForm({
      date: inc.date ? inc.date.slice(0, 10) : "",
      expenseName: inc.expenseName,
      amount: inc.amount,
      paymentMode: inc.paymentMode,
      remark: inc.remark,
      session: inc.session,
    });
    setIsEditing(true);
    setEditingId(inc._id);
  };

  const handleDelete = async (inc) => {
    try {
      await deleteExpenseById(inc._id);
      fetchExpenses();
      if (isEditing && editingId === inc._id) {
        setForm(initialFormState);
        setIsEditing(false);
        setEditingId(null);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleReset = () => {
    setForm(initialFormState);
    setIsEditing(false);
    setEditingId(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        <ExpenseHeader />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form */}
          <div className="lg:col-span-1">
            <Card className="shadow-sm sticky top-6 p-0">
              <CardContent className="p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  {isEditing ? "Edit Expense" : "Add Expense"}
                </h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <Label>Date *</Label>
                    <Input
                      type="date"
                      value={form.date}
                      onChange={(e) => handleFormChange("date", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Expense Name *</Label>
                    <Input
                      type="text"
                      value={form.expenseName}
                      onChange={(e) =>
                        handleFormChange("expenseName", e.target.value)
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Amount *</Label>
                    <Input
                      type="number"
                      value={form.amount}
                      onChange={(e) =>
                        handleFormChange("amount", e.target.value)
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Payment Mode *</Label>
                    <Select
                      value={form.paymentMode}
                      onValueChange={(value) =>
                        handleFormChange("paymentMode", value)
                      }
                    >
                      <SelectTrigger>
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
                  <div className="space-y-2">
                    <Label>Remark</Label>
                    <Input
                      type="text"
                      value={form.remark}
                      onChange={(e) =>
                        handleFormChange("remark", e.target.value)
                      }
                    />
                  </div>
                  <div className="flex gap-3 pt-3">
                    <Button
                      type="submit"
                      className="bg-red-700 hover:bg-red-800 w-full"
                    >
                      {isEditing ? "Update Expense" : "Add Expense"}
                    </Button>
                    {isEditing && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleReset}
                        className="w-full"
                      >
                        Cancel
                      </Button>
                    )}
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>
          {/* Table */}
          <div className="lg:col-span-2">
            <Card className="shadow-sm p-0">
              <CardContent className="p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-lg font-semibold text-gray-900">
                    Expense Records
                  </h2>
                  <Select
                    value={sessionFilter}
                    onValueChange={setSessionFilter}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Filter by session" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ALL">All Sessions</SelectItem>
                      {sessions.map((sessionObj) => (
                        <SelectItem
                          key={sessionObj.session}
                          value={sessionObj.session}
                        >
                          {sessionObj.session}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="overflow-x-auto">
                  {loading ? (
                    <LoadingComponent />
                  ) : (
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>#</TableHead>
                          <TableHead>Date</TableHead>
                          <TableHead>Expense Name</TableHead>
                          <TableHead>Amount</TableHead>
                          <TableHead>Payment Mode</TableHead>
                          <TableHead>Remark</TableHead>
                          <TableHead>Session</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredExpenses.length === 0 ? (
                          <TableRow>
                            <TableCell
                              colSpan={8}
                              className="text-center text-gray-400"
                            >
                              No expense records found.
                            </TableCell>
                          </TableRow>
                        ) : (
                          filteredExpenses.map((inc, idx) => (
                            <TableRow key={inc._id}>
                              <TableCell>{idx + 1}</TableCell>
                              <TableCell>
                                {inc.date ? inc.date.slice(0, 10) : ""}
                              </TableCell>
                              <TableCell>{inc.expenseName}</TableCell>
                              <TableCell>{inc.amount}</TableCell>
                              <TableCell>{inc.paymentMode}</TableCell>
                              <TableCell
                                className={
                                  inc.remark ? "text-black" : "text-red-700"
                                }
                              >
                                {inc.remark || "NIL"}
                              </TableCell>
                              <TableCell>{inc.session}</TableCell>
                              <TableCell className="text-right">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleEdit(inc)}
                                  className="border-blue-600 text-blue-600 mr-2"
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleDelete(inc)}
                                  className="border-red-700 text-red-700"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))
                        )}
                      </TableBody>
                    </Table>
                  )}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
