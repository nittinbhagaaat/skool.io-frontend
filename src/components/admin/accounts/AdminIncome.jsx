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
import { ArrowLeft, Edit, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import {
  getAllIncomes,
  createIncome,
  updateIncomeById,
  deleteIncomeById,
} from "@/services/income.service";
import { getAllSessions } from "@/services/session.service";
import LoadingComponent from "@/components/common/LoadingComponent";

const paymentModes = ["Cash", "Online", "Bank Transfer", "Cheque"];

const initialFormState = {
  date: "",
  incomeName: "",
  amount: "",
  paymentMode: "",
  remark: "",
  session: "",
};

export default function AdminIncome() {
  const [incomes, setIncomes] = useState([]);
  const [filteredIncomes, setFilteredIncomes] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [form, setForm] = useState(initialFormState);
  const [sessionFilter, setSessionFilter] = useState("ALL");
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSessions();
    fetchIncomes();
  }, []);

  useEffect(() => {
    if (sessionFilter === "ALL") {
      setFilteredIncomes(incomes);
    } else {
      setFilteredIncomes(incomes.filter((inc) => inc.session === sessionFilter));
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (
      !form.date ||
      !form.incomeName ||
      !form.amount ||
      !form.paymentMode ||
      !form.session
    ) {
      toast.error("Please fill all required fields");
      return;
    }
    try {
      if (isEditing) {
        await updateIncomeById(editingId, form);
        toast.success("Income updated!");
      } else {
        await createIncome(form);
        toast.success("Income added!");
      }
      fetchIncomes();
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
      incomeName: inc.incomeName,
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
      await deleteIncomeById(inc._id);
      toast.success("Income deleted!");
      fetchIncomes();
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
        <Card className="shadow-sm p-0">
          <CardContent className="p-6">
            <div className="flex items-center gap-3">
              <Button
                variant="ghost"
                onClick={() => navigate(-1)}
                className="mr-2 bg-red-700 rounded-md hover:bg-red-800 text-white hover:text-white"
              >
                <ArrowLeft className="h-4 w-4" />
              </Button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">
                  Income Management
                </h1>
                <p className="text-sm text-gray-600 mt-1">
                  Add and track school incomes
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Form */}
          <div className="lg:col-span-1">
            <Card className="shadow-sm sticky top-6 p-0">
              <CardContent className="p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4">
                  {isEditing ? "Edit Income" : "Add Income"}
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
                    <Label>Income Name *</Label>
                    <Input
                      type="text"
                      value={form.incomeName}
                      onChange={(e) =>
                        handleFormChange("incomeName", e.target.value)
                      }
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Amount *</Label>
                    <Input
                      type="number"
                      value={form.amount}
                      onChange={(e) => handleFormChange("amount", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Payment Mode *</Label>
                    <Select
                      value={form.paymentMode}
                      onValueChange={(value) => handleFormChange("paymentMode", value)}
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
                      onChange={(e) => handleFormChange("remark", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Session *</Label>
                    <Select
                      value={form.session}
                      onValueChange={(value) => handleFormChange("session", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select session" />
                      </SelectTrigger>
                      <SelectContent>
                        {sessions.map((sessionObj) => (
                          <SelectItem key={sessionObj.session} value={sessionObj.session}>
                            {sessionObj.session}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex gap-3 pt-3">
                    <Button type="submit" className="bg-red-700 hover:bg-red-800 w-full">
                      {isEditing ? "Update Income" : "Add Income"}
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
                    Income Records
                  </h2>
                  <Select value={sessionFilter} onValueChange={setSessionFilter}>
                    <SelectTrigger>
                      <SelectValue placeholder="Filter by session" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ALL">All Sessions</SelectItem>
                      {sessions.map((sessionObj) => (
                        <SelectItem key={sessionObj.session} value={sessionObj.session}>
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
                          <TableHead>Income Name</TableHead>
                          <TableHead>Amount</TableHead>
                          <TableHead>Payment Mode</TableHead>
                          <TableHead>Remark</TableHead>
                          <TableHead>Session</TableHead>
                          <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredIncomes.length === 0 ? (
                          <TableRow>
                            <TableCell colSpan={8} className="text-center text-gray-400">
                              No income records found.
                            </TableCell>
                          </TableRow>
                        ) : (
                          filteredIncomes.map((inc, idx) => (
                            <TableRow key={inc._id}>
                              <TableCell>{idx + 1}</TableCell>
                              <TableCell>{inc.date ? inc.date.slice(0, 10) : ""}</TableCell>
                              <TableCell>{inc.incomeName}</TableCell>
                              <TableCell>{inc.amount}</TableCell>
                              <TableCell>{inc.paymentMode}</TableCell>
                              <TableCell className={inc.remark ? "text-black" : "text-red-700"}>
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
