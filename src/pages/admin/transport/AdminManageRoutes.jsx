import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Plus, Edit2, Trash2, Route as RouteIcon, Search } from "lucide-react";
import { toast } from "sonner";
import {
  getAllTransports,
  createTransport,
  updateTransportById,
  deleteTransportById,
  getAllVehicles,
} from "@/services/transport.service";
import DataTable from "@/components/common/DataTable";
import Modal from "@/components/common/Modal";
import AdminTransportHeader from "@/components/admin/transports/AdminTransportHeader";

const initialForm = {
  routeName: "",
  startPoint: "",
  endPoint: "",
  stops: "",
  vehicle: "",
  fees: "",
};

export default function AdminManageRoutes() {
  const [routes, setRoutes] = useState([]);
  const [vehicles, setVehicles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingRoute, setEditingRoute] = useState(null);
  const [formData, setFormData] = useState(initialForm);
  const [submitting, setSubmitting] = useState(false);

  const fetchInitialData = async () => {
    try {
      setLoading(true);
      const [routesData, vehiclesData] = await Promise.all([
        getAllTransports(),
        getAllVehicles(),
      ]);
      setRoutes(routesData || []);
      setVehicles(vehiclesData || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchInitialData();
  }, []);

  const handleOpenAddModal = () => {
    setEditingRoute(null);
    setFormData(initialForm);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (route) => {
    setEditingRoute(route);
    setFormData({
      routeName: route.routeName || "",
      startPoint: route.startPoint || "",
      endPoint: route.endPoint || "",
      stops: route.stops || "",
      vehicle: route.vehicle?._id || route.vehicle || "",
      fees: route.fees !== undefined ? String(route.fees) : "",
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.routeName || !formData.startPoint || !formData.endPoint || formData.fees === "") {
      toast.error("Please fill in Route Name, Start Point, End Point, and Route Charges.");
      return;
    }

    try {
      setSubmitting(true);
      const payload = {
        ...formData,
        fees: Number(formData.fees),
        vehicle: formData.vehicle ? formData.vehicle : null,
      };

      if (editingRoute) {
        const success = await updateTransportById(editingRoute._id, payload);
        if (success) {
          setIsModalOpen(false);
          fetchInitialData();
        }
      } else {
        const success = await createTransport(payload);
        if (success) {
          setIsModalOpen(false);
          fetchInitialData();
        }
      }
    } catch (error) {
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (routeId, routeName) => {
    if (!confirm(`Are you sure you want to delete route '${routeName}'?`)) return;
    try {
      const success = await deleteTransportById(routeId);
      if (success) fetchInitialData();
    } catch (error) {
      console.error(error);
    }
  };

  const filteredRoutes = routes.filter(
    (r) =>
      r.routeName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.startPoint?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.endPoint?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      r.vehicle?.vehicleNumber?.toLowerCase().includes(searchQuery.toLowerCase())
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
      key: "routeName",
      label: "Route Name",
      render: (r) => <span className="font-semibold text-gray-900">{r.routeName}</span>,
    },
    {
      key: "startPoint",
      label: "Start Point",
      render: (r) => r.startPoint,
    },
    {
      key: "endPoint",
      label: "End Point",
      render: (r) => r.endPoint,
    },
    {
      key: "stops",
      label: "Stops",
      render: (r) => (
        <span className="max-w-xs truncate block" title={r.stops || "N/A"}>
          {r.stops || "N/A"}
        </span>
      ),
    },
    {
      key: "vehicle",
      label: "Assigned Vehicle",
      render: (r) =>
        r.vehicle ? (
          <div>
            <p className="font-medium text-gray-900">{r.vehicle.vehicleNumber}</p>
            <p className="text-xs text-gray-500">{r.vehicle.vehicleModel}</p>
          </div>
        ) : (
          <span className="text-xs text-gray-400 italic">Unassigned</span>
        ),
    },
    {
      key: "fees",
      label: "Route Charges (Fees)",
      render: (r) => (
        <span className="font-bold text-red-700">₹{r.fees || 0} / mo</span>
      ),
    },
    {
      key: "studentsCount",
      label: "Students",
      render: (r) => r.studentsCount || 0,
    },
    {
      key: "actions",
      label: "Actions",
      headerClassName: "text-right",
      className: "text-right",
      render: (route) => (
        <div className="flex items-center justify-end gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleOpenEditModal(route)}
          >
            <Edit2 className="h-4 w-4" />
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={() => handleDelete(route._id, route.routeName)}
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
          title="Manage Routes"
          description="Define transport routes"
        />

        {/* DataTable */}
        <DataTable
          title="Transport Routes & Charges"
          titleIcon={<RouteIcon className="h-4 w-4 text-red-700" />}
          headerBadge={`${filteredRoutes.length} Routes`}
          headerActions={
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <div className="relative flex-1 min-w-[220px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                <Input
                  placeholder="Search route name, points or bus no..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 h-9 text-xs bg-white border-gray-200"
                />
              </div>
              <Button
                onClick={handleOpenAddModal}
                className="bg-red-700 hover:bg-red-800 text-white font-bold text-xs flex items-center gap-1.5 px-3.5 py-2 shadow-sm"
              >
                <Plus className="h-4 w-4" /> Add Route
              </Button>
            </div>
          }
          columns={columns}
          data={filteredRoutes}
          isLoading={loading}
          emptyMessage="No transport routes found. Click 'Add Route' to set up routes."
          emptyIcon={<RouteIcon className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
          itemsPerPage={10}
        />

        {/* Add / Edit Route Modal */}
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={editingRoute ? "Edit Transport Route" : "Add Transport Route"}
          subtitle="Configure transport"
          maxWidth="max-w-md"
        >
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <Label className="text-sm font-medium">Route Name *</Label>
              <Input
                placeholder="e.g. Route 1 - North Sector"
                value={formData.routeName}
                onChange={(e) =>
                  setFormData({ ...formData, routeName: e.target.value })
                }
                required
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium">Start Point *</Label>
                <Input
                  placeholder="e.g. City Terminal"
                  value={formData.startPoint}
                  onChange={(e) =>
                    setFormData({ ...formData, startPoint: e.target.value })
                  }
                  required
                />
              </div>
              <div>
                <Label className="text-sm font-medium">End Point *</Label>
                <Input
                  placeholder="e.g. Campus Gate 1"
                  value={formData.endPoint}
                  onChange={(e) =>
                    setFormData({ ...formData, endPoint: e.target.value })
                  }
                  required
                />
              </div>
            </div>
            <div>
              <Label className="text-sm font-medium">Stops (comma separated)</Label>
              <Textarea
                placeholder="e.g. Stop 1, Stop 2, Stop 3"
                value={formData.stops}
                onChange={(e) =>
                  setFormData({ ...formData, stops: e.target.value })
                }
                rows={2}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-sm font-medium">Assign Vehicle</Label>
                <Select
                  value={formData.vehicle}
                  onValueChange={(val) => setFormData({ ...formData, vehicle: val })}
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select vehicle" />
                  </SelectTrigger>
                  <SelectContent>
                    {vehicles.length > 0 ? (
                      vehicles.map((v) => (
                        <SelectItem key={v._id} value={v._id}>
                          {v.vehicleNumber} ({v.vehicleModel})
                        </SelectItem>
                      ))
                    ) : (
                      <div className="px-3 py-2 text-xs text-muted-foreground">
                        No vehicles registered
                      </div>
                    )}
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label className="text-sm font-medium">Route Charges (Fees ₹) *</Label>
                <Input
                  type="number"
                  placeholder="1500"
                  value={formData.fees}
                  onChange={(e) =>
                    setFormData({ ...formData, fees: e.target.value })
                  }
                  required
                />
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
                {submitting ? "Saving..." : editingRoute ? "Update Route" : "Add Route"}
              </Button>
            </div>
          </form>
        </Modal>
      </div>
    </div>
  );
}
