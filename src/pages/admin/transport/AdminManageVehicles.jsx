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
import { Badge } from "@/components/ui/badge";
import { Plus, Edit2, Trash2, Bus, Search } from "lucide-react";
import { toast } from "sonner";
import {
  getAllVehicles,
  createVehicle,
  updateVehicleById,
  deleteVehicleById,
} from "@/services/transport.service";
import DataTable from "@/components/common/DataTable";
import Modal from "@/components/common/Modal";
import AdminTransportHeader from "@/components/admin/transports/AdminTransportHeader";

const initialForm = {
  vehicleNumber: "",
  vehicleModel: "",
  driverName: "",
  driverPhone: "",
  capacity: "40",
  status: "active",
};

export default function AdminManageVehicles() {
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState(null);
  const [formData, setFormData] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);

  const fetchVehicles = async () => {
    try {
      setLoading(true);
      const data = await getAllVehicles();
      setVehicles(data || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchVehicles();
  }, []);

  const handleOpenAddModal = () => {
    setEditingVehicle(null);
    setFormData(initialForm);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (vehicle) => {
    setEditingVehicle(vehicle);
    setFormData({
      vehicleNumber: vehicle.vehicleNumber || "",
      vehicleModel: vehicle.vehicleModel || "",
      driverName: vehicle.driverName || "",
      driverPhone: vehicle.driverPhone || "",
      capacity: vehicle.capacity ? String(vehicle.capacity) : "40",
      status: vehicle.status || "active",
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.vehicleNumber || !formData.vehicleModel || !formData.driverName || !formData.driverPhone) {
      toast.error("Please fill in all required fields.");
      return;
    }

    try {
      setSubmitting(true);
      if (editingVehicle) {
        const success = await updateVehicleById(editingVehicle._id, formData);
        if (success) {
          setIsModalOpen(false);
          fetchVehicles();
        }
      } else {
        const success = await createVehicle(formData);
        if (success) {
          setIsModalOpen(false);
          fetchVehicles();
        }
      }
    } catch (error) {
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (vehicleId, vehicleNumber) => {
    if (!confirm(`Are you sure you want to delete vehicle ${vehicleNumber}?`)) return;
    try {
      const success = await deleteVehicleById(vehicleId);
      if (success) fetchVehicles();
    } catch (error) {
      console.error(error);
    }
  };

  const filteredVehicles = vehicles.filter(
    (v) =>
      v.vehicleNumber?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.vehicleModel?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      v.driverName?.toLowerCase().includes(searchQuery.toLowerCase())
  );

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
      key: "vehicleNumber",
      label: "Vehicle Number",
      render: (v) => <span className="font-semibold text-gray-900">{v.vehicleNumber}</span>,
    },
    {
      key: "vehicleModel",
      label: "Vehicle Model",
      render: (v) => v.vehicleModel,
    },
    {
      key: "driverName",
      label: "Driver Name",
      render: (v) => v.driverName,
    },
    {
      key: "driverPhone",
      label: "Driver Phone",
      render: (v) => v.driverPhone,
    },
    {
      key: "capacity",
      label: "Capacity",
      render: (v) => `${v.capacity} Seats`,
    },
    {
      key: "status",
      label: "Status",
      render: (v) => (
        <Badge
          variant="outline"
          className={
            v.status === "active"
              ? "bg-green-50 text-green-700 border-green-200"
              : v.status === "maintenance"
              ? "bg-amber-50 text-amber-700 border-amber-200"
              : "bg-gray-100 text-gray-700 border-gray-200"
          }
        >
          {v.status ? v.status.toUpperCase() : "ACTIVE"}
        </Badge>
      ),
    },
    {
      key: "actions",
      label: "Actions",
      headerClassName: "text-right",
      className: "text-right",
      render: (vehicle) => (
        <div className="flex items-center justify-end gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleOpenEditModal(vehicle)}
          >
            <Edit2 className="h-4 w-4" />
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => handleDelete(vehicle._id, vehicle.vehicleNumber)}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <AdminTransportHeader
          title="Manage Vehicles"
          description="Register and manage school transport vehicles and drivers"
        />

        {/* DataTable */}
        <DataTable
          title="Registered Fleet Vehicles"
          titleIcon={<Bus className="h-4 w-4 text-red-700" />}
          headerBadge={`${filteredVehicles.length} Vehicles`}
          headerActions={
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                <Input
                  placeholder="Search vehicle no, model or driver..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 h-9 text-xs bg-white border-gray-200"
                />
              </div>
              <Button
                onClick={handleOpenAddModal}
                className="bg-red-700 hover:bg-red-800 text-white font-bold text-xs flex items-center gap-1.5 px-3.5 py-2 shadow-sm"
              >
                <Plus className="h-4 w-4" /> Add Vehicle
              </Button>
            </div>
          }
          columns={columns}
          data={filteredVehicles}
          isLoading={loading}
          emptyMessage="No fleet vehicles found. Click 'Add Vehicle' to register."
          emptyIcon={<Bus className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
          itemsPerPage={10}
        />

        {/* Add / Edit Vehicle Modal */}
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={editingVehicle ? "Edit Fleet Vehicle" : "Add Fleet Vehicle"}
          subtitle="Enter vehicle details and driver contact information"
          maxWidth="max-w-md"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label className="text-sm font-medium">Vehicle Number *</Label>
              <Input
                placeholder="e.g. KA-01-AB-1234"
                value={formData.vehicleNumber}
                onChange={(e) =>
                  setFormData({ ...formData, vehicleNumber: e.target.value })
                }
                required
              />
            </div>
            <div>
              <Label className="text-sm font-medium">Vehicle Model / Type *</Label>
              <Input
                placeholder="e.g. Tata Starbus 40-Seater"
                value={formData.vehicleModel}
                onChange={(e) =>
                  setFormData({ ...formData, vehicleModel: e.target.value })
                }
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium">Driver Name *</Label>
                <Input
                  placeholder="e.g. Ramesh Kumar"
                  value={formData.driverName}
                  onChange={(e) =>
                    setFormData({ ...formData, driverName: e.target.value })
                  }
                  required
                />
              </div>
              <div>
                <Label className="text-sm font-medium">Driver Phone *</Label>
                <Input
                  placeholder="e.g. 9876543210"
                  value={formData.driverPhone}
                  onChange={(e) =>
                    setFormData({ ...formData, driverPhone: e.target.value })
                  }
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium">Seat Capacity *</Label>
                <Input
                  type="number"
                  placeholder="40"
                  value={formData.capacity}
                  onChange={(e) =>
                    setFormData({ ...formData, capacity: e.target.value })
                  }
                  required
                />
              </div>
              <div>
                <Label className="text-sm font-medium">Status</Label>
                <Select
                  value={formData.status}
                  onValueChange={(val) => setFormData({ ...formData, status: val })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="maintenance">Maintenance</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-gray-100">
              <Button
                type="button"
                variant="outline"
                onClick={() => setIsModalOpen(false)}
              >
                Cancel
              </Button>
              <Button type="submit" disabled={submitting} className="bg-red-700 hover:bg-red-800">
                {submitting ? "Saving..." : editingVehicle ? "Update Vehicle" : "Add Vehicle"}
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </div>
  );
}
