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
  Bus,
  Plus,
  Search,
  Edit,
  Trash2,
  DollarSign,
  User,
  Hash,
  MapPin,
  ArrowLeft,
  IndianRupee,
  CarFront,
} from "lucide-react";
import { toast } from "sonner";
import {
  getAllTransports,
  createTransport,
  updateTransportById,
  deleteTransportById,
} from "@/services/transport.service";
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
import { useNavigate } from "react-router-dom";
import LoadingComponent from "@/components/common/LoadingComponent";

const initialFormState = {
  vehicleName: "",
  vehicleNumber: "",
  vehicleType: "",
  driverName: "",
  driverPhone: "",
  route: "",
  fees: "",
};

export default function AdminTransport() {
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [transports, setTransports] = useState([]);
  const [filteredTransports, setFilteredTransports] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [form, setForm] = useState(initialFormState);
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const navigate = useNavigate();

  // Delete dialog state
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [deletingTransport, setDeletingTransport] = useState(null);

  useEffect(() => {
    fetchTransports();
  }, []);

  useEffect(() => {
    handleSearch();
  }, [searchQuery, transports]);

  const fetchTransports = async () => {
    setLoading(true);
    try {
      const data = await getAllTransports();
      setTransports(data || []);
      setFilteredTransports(data || []);
    } catch (error) {
      console.error("Error fetching transports:", error);
      toast.error("Failed to load transports");
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    if (!searchQuery.trim()) {
      setFilteredTransports(transports);
      return;
    }

    const query = searchQuery.toLowerCase();
    const filtered = transports.filter(
      (transport) =>
        transport.vehicleName?.toLowerCase().includes(query) ||
        transport.vehicleNumber?.toLowerCase().includes(query) ||
        transport.driverName?.toLowerCase().includes(query) ||
        transport.driverPhone?.toLowerCase().includes(query) ||
        transport.route?.toLowerCase().includes(query) ||
        transport.fees?.toLowerCase().includes(query)
    );

    setFilteredTransports(filtered);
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
      !form.vehicleName ||
      !form.vehicleNumber ||
      !form.vehicleType ||
      !form.driverName ||
      !form.driverPhone ||
      !form.route ||
      !form.fees
    ) {
      toast.error("Please fill all required fields");
      return;
    }

    setSubmitting(true);

    try {
      if (isEditing) {
        console.log(form);
        const result = await updateTransportById(editingId, form);
        if (result) {
          handleReset();
          fetchTransports();
        }
      } else {
        const result = await createTransport(form);
        if (result) {
          handleReset();
          fetchTransports();
        }
      }
    } catch (error) {
      console.error("Error saving transport:", error);
      toast.error("Failed to save transport");
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (transport) => {
    setForm({
      vehicleName: transport.vehicleName || "",
      vehicleNumber: transport.vehicleNumber || "",
      vehicleType: transport.vehicleType || "",
      driverName: transport.driverName || "",
      driverPhone: transport.driverPhone || "",
      route: transport.route || "",
      fees: transport.fees || "",
    });
    setIsEditing(true);
    setEditingId(transport._id);
  };

  const handleDeleteClick = (transport) => {
    setDeletingTransport(transport);
    setIsDeleteOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!deletingTransport) return;

    try {
      const result = await deleteTransportById(deletingTransport._id);
      if (result) {
        setIsDeleteOpen(false);
        setDeletingTransport(null);
        fetchTransports();
      }
    } catch (error) {
      console.error("Error deleting transport:", error);
      toast.error("Failed to delete transport");
    }
  };

  const handleReset = () => {
    setForm(initialFormState);
    setIsEditing(false);
    setEditingId(null);
  };

  if (loading) {
    return (
      <LoadingComponent />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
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
                  Transport Management
                </h1>
                <p className="text-sm text-gray-600 mt-1">
                  Manage school transport vehicles
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left: Form */}
          <div className="lg:col-span-1">
            <Card className="shadow-sm sticky top-6">
              <CardContent className="p-6">
                <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Plus className="h-5 w-5 text-red-700" />
                  {isEditing ? "Edit Transport" : "Add New Transport"}
                </h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Vehicle Name */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium flex items-center gap-2">
                      <Bus className="h-4 w-4 text-red-700" />
                      Vehicle Name *
                    </Label>
                    <Input
                      type="text"
                      placeholder="e.g., School Bus 1"
                      value={form.vehicleName}
                      onChange={(e) =>
                        handleFormChange("vehicleName", e.target.value)
                      }
                      disabled={submitting}
                      className="h-10"
                    />
                  </div>

                  {/* Vehicle Number */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium flex items-center gap-2">
                      <Hash className="h-4 w-4 text-red-700" />
                      Vehicle Number *
                    </Label>
                    <Input
                      type="text"
                      placeholder="e.g., DL01AB1234"
                      value={form.vehicleNumber}
                      onChange={(e) =>
                        handleFormChange("vehicleNumber", e.target.value)
                      }
                      disabled={submitting}
                      className="h-10"
                    />
                  </div>

                  {/* Vehicle Type */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">
                      <CarFront className="h-4 w-4 text-red-700" />
                      Vehicle Type *
                    </Label>
                    <Input
                      type="text"
                      placeholder="e.g., Bus, Van, Mini Bus"
                      value={form.vehicleType}
                      onChange={(e) =>
                        handleFormChange("vehicleType", e.target.value)
                      }
                      disabled={submitting}
                      className="h-10"
                    />
                  </div>

                  {/* Driver Name */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium flex items-center gap-2">
                      <User className="h-4 w-4 text-red-700" />
                      Driver Name *
                    </Label>
                    <Input
                      type="text"
                      placeholder="e.g., John Doe"
                      value={form.driverName}
                      onChange={(e) =>
                        handleFormChange("driverName", e.target.value)
                      }
                      disabled={submitting}
                      className="h-10"
                    />
                  </div>

                  {/* Driver Phone */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium flex items-center gap-2">
                      <User className="h-4 w-4 text-red-700" />
                      Driver Phone *
                    </Label>
                    <Input
                      type="text"
                      placeholder="e.g., +91 88888 88888"
                      value={form.driverPhone}
                      onChange={(e) =>
                        handleFormChange("driverPhone", e.target.value)
                      }
                      disabled={submitting}
                      className="h-10"
                    />
                  </div>

                  {/* Route */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium flex items-center gap-2">
                      <MapPin className="h-4 w-4 text-red-700" />
                      Route *
                    </Label>
                    <Input
                      type="text"
                      placeholder="e.g., Route A - Downtown"
                      value={form.route}
                      onChange={(e) =>
                        handleFormChange("route", e.target.value)
                      }
                      disabled={submitting}
                      className="h-10"
                    />
                  </div>

                  {/* Fees */}
                  <div className="space-y-2">
                    <Label className="text-sm font-medium flex items-center gap-2">
                      <IndianRupee className="h-4 w-4 text-red-700" />
                      Fees *
                    </Label>
                    <Input
                      type="text"
                      placeholder="e.g., 500"
                      value={form.fees}
                      onChange={(e) => handleFormChange("fees", e.target.value)}
                      disabled={submitting}
                      className="h-10"
                    />
                  </div>

                  {/* Action Buttons */}
                  <div className="flex gap-3 pt-4">
                    <Button
                      type="submit"
                      disabled={submitting}
                      className="flex-1 bg-red-700 hover:bg-red-800 h-11"
                    >
                      {submitting ? (
                        <>
                          <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                          {isEditing ? "Updating..." : "Adding..."}
                        </>
                      ) : (
                        <>
                          <Plus className="h-4 w-4 mr-2" />
                          {isEditing ? "Update Transport" : "Add Transport"}
                        </>
                      )}
                    </Button>
                    {isEditing && (
                      <Button
                        type="button"
                        variant="outline"
                        onClick={handleReset}
                        disabled={submitting}
                        className="h-11 px-6"
                      >
                        Cancel
                      </Button>
                    )}
                  </div>
                </form>
              </CardContent>
            </Card>
          </div>

          {/* Right: Table */}
          <div className="lg:col-span-2">
            <Card className="shadow-sm">
              <CardContent className="p-6">
                {/* Search Bar */}
                <div className="mb-6">
                  <Label className="text-sm font-medium mb-2 block">
                    Search Transports
                  </Label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
                    <Input
                      type="text"
                      placeholder="Search by vehicle name, number, driver, route, or fees..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="pl-10 h-11"
                    />
                  </div>
                </div>

                {/* Table */}
                {filteredTransports.length === 0 ? (
                  <div className="text-center py-12">
                    <Bus className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-600 font-medium">
                      {searchQuery
                        ? "No transports found"
                        : "No transports available"}
                    </p>
                    <p className="text-sm text-gray-500 mt-1">
                      {searchQuery
                        ? "Try adjusting your search"
                        : "Add a transport using the form"}
                    </p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead className="font-semibold">#</TableHead>
                          <TableHead className="font-semibold">
                            Vehicle Name
                          </TableHead>
                          <TableHead className="font-semibold">
                            Vehicle No.
                          </TableHead>
                          <TableHead className="font-semibold">Type</TableHead>
                          <TableHead className="font-semibold">
                            Driver
                          </TableHead>
                          <TableHead className="font-semibold">
                            Driver Phone
                          </TableHead>
                          <TableHead className="font-semibold">Route</TableHead>
                          <TableHead className="font-semibold">Fees</TableHead>
                          <TableHead className="font-semibold text-right">
                            Actions
                          </TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredTransports.map((transport, index) => (
                          <TableRow key={transport._id}>
                            <TableCell className="font-medium">
                              {index + 1}
                            </TableCell>
                            <TableCell className="font-medium">
                              {transport.vehicleName}
                            </TableCell>
                            <TableCell>{transport.vehicleNumber}</TableCell>
                            <TableCell>{transport.vehicleType}</TableCell>
                            <TableCell>{transport.driverName}</TableCell>
                            <TableCell>{transport.driverPhone}</TableCell>
                            <TableCell>{transport.route}</TableCell>
                            <TableCell className="font-semibold text-green-700">
                              ₹{transport.fees}
                            </TableCell>
                            <TableCell className="text-right">
                              <div className="flex justify-end gap-2">
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleEdit(transport)}
                                  className="border-blue-600 text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                                >
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button
                                  size="sm"
                                  variant="outline"
                                  onClick={() => handleDeleteClick(transport)}
                                  className="border-red-700 text-red-700 hover:text-red-800 hover:bg-red-50"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Delete Alert Dialog */}
        <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Are you sure?</AlertDialogTitle>
              <AlertDialogDescription>
                This will permanently delete the transport{" "}
                <span className="font-semibold">
                  "{deletingTransport?.vehicleName}"
                </span>
                . This action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Cancel</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDeleteConfirm}
                className="bg-red-700 hover:bg-red-800"
              >
                Delete Transport
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
}
