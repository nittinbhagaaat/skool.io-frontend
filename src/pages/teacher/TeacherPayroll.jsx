import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import DataTable from "@/components/common/DataTable";
import {
  ArrowLeft,
  Search,
  RefreshCw,
  Calendar,
  DollarSign,
  CheckCircle,
  Clock,
  CreditCard,
  FileText,
  GraduationCap,
  IndianRupee,
} from "lucide-react";
import LoadingComponent from "@/components/common/LoadingComponent";
import { getMyPayrolls } from "@/services/payroll.service";
import { getAllSessions } from "@/services/session.service"; // You'll need to create this

const TeacherPayroll = () => {
  const navigate = useNavigate();
  const [payrolls, setPayrolls] = useState([]);
  const [sessions, setSessions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [sessionFilter, setSessionFilter] = useState("all");

  // Fetch teacher's payrolls
  const fetchPayrolls = async () => {
    try {
      setLoading(true);
      const data = await getMyPayrolls();
      setPayrolls(data || []);
    } catch (error) {
      console.error("Error fetching payrolls:", error);
    } finally {
      setLoading(false);
    }
  };

  // Fetch all sessions
  const fetchSessions = async () => {
    try {
      const data = await getAllSessions();
      setSessions(data || []);
    } catch (error) {
      console.error("Error fetching sessions:", error);
    }
  };

  useEffect(() => {
    fetchPayrolls();
    fetchSessions();
  }, []);

  // Filter payrolls
  const filteredPayrolls = useMemo(() => {
    let filtered = payrolls;

    // Filter by session
    if (sessionFilter !== "all") {
      filtered = filtered.filter(
        (payroll) => payroll?.session === sessionFilter
      );
    }

    // Filter by search query
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase().trim();
      filtered = filtered.filter(
        (payroll) =>
          payroll?.month?.toLowerCase().includes(query) ||
          payroll?.session?.toLowerCase().includes(query) ||
          payroll?.status?.toLowerCase().includes(query) ||
          payroll?.paymentMode?.toLowerCase().includes(query)
      );
    }

    return filtered;
  }, [payrolls, sessionFilter, searchQuery]);

  // Calculate statistics (based on filtered data)
  const statistics = useMemo(() => {
    const totalPaid = filteredPayrolls
      .filter((p) => p.status === "paid")
      .reduce((sum, p) => sum + (p.amount || 0), 0);

    return {
      total: filteredPayrolls.length,
      paid: filteredPayrolls.filter((p) => p.status === "paid").length,
      pending: filteredPayrolls.filter((p) => p.isPaid === false).length,
      totalPaid,
    };
  }, [filteredPayrolls]);
  console.log(statistics);

  // Format currency
  const formatCurrency = (amount) => {
    if (!amount || isNaN(amount)) return "₹0.00";
    return new Intl.NumberFormat("en-IN", {
      style: "currency",
      currency: "INR",
    }).format(amount);
  };

  // Format date
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  // Get status badge
  const getStatusBadge = (status) => {
    if (status === "paid") {
      return (
        <Badge variant="secondary" className="bg-green-100 text-green-800">
          <CheckCircle className="h-3 w-3 mr-1" />
          Paid
        </Badge>
      );
    }
    return (
      <Badge variant="secondary" className="bg-yellow-100 text-yellow-800">
        <Clock className="h-3 w-3 mr-1" />
        Pending
      </Badge>
    );
  };

  if (loading) {
    return <LoadingComponent />;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Header */}
        <div className="bg-white border-b border-gray-200 shadow-sm rounded-xl">
          <div className="px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between py-8 flex-col md:flex-row gap-4">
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
                    My Payroll
                  </h1>
                  <p className="text-xs text-gray-500">
                    View your salary and payment history
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  onClick={fetchPayrolls}
                  className="hover:bg-gray-50 flex-1"
                >
                  <RefreshCw className="h-4 w-4" />
                  Refresh
                </Button>
                {/* <Button
                  className="bg-red-700 hover:bg-red-800"
                  onClick={() => toast.info("Download feature coming soon")}
                >
                  <Download className="h-4 w-4" />
                  Download Report
                </Button> */}
              </div>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <Card className="shadow-sm p-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Payrolls</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {statistics.total}
                  </p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <FileText className="h-6 w-6 text-blue-700" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm p-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Paid</p>
                  <p className="text-2xl font-bold text-green-700">
                    {statistics.paid}
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="h-6 w-6 text-green-700" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm p-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Pending</p>
                  <p className="text-2xl font-bold text-yellow-700">
                    {statistics.pending}
                  </p>
                </div>
                <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center">
                  <Clock className="h-6 w-6 text-yellow-700" />
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="shadow-sm p-0">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Total Earned</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {formatCurrency(statistics.totalPaid)}
                  </p>
                </div>
                <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center">
                  <IndianRupee className="h-6 w-6 text-purple-700" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Payroll Table */}
        <DataTable
          title="Payroll Records"
          titleIcon={<CreditCard className="h-4 w-4 text-red-700" />}
          headerBadge={`${filteredPayrolls.length} Records`}
          headerActions={
            <div className="flex items-center gap-2">
              <Select value={sessionFilter} onValueChange={setSessionFilter}>
                <SelectTrigger className="w-36 h-8 text-xs bg-white border-gray-200">
                  <SelectValue placeholder="All Sessions" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Sessions</SelectItem>
                  {sessions.map((session) => (
                    <SelectItem key={session._id} value={session.session}>
                      <div className="flex items-center gap-1.5">
                        <GraduationCap className="h-3.5 w-3.5" />
                        {session.session}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <div className="relative flex-1 min-w-[180px] max-w-xs">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400 pointer-events-none" />
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search month, status, mode..."
                  className="pl-9 h-8 text-xs bg-white border-gray-200"
                />
              </div>
            </div>
          }
          columns={[
            {
              key: "month",
              label: "Month / Session",
              render: (payroll) => (
                <div className="space-y-0.5">
                  <div className="flex items-center gap-1.5 font-bold text-sm text-gray-900">
                    <Calendar className="h-3.5 w-3.5 text-gray-400" />
                    <span>{payroll.month}</span>
                  </div>
                  <div className="text-xs text-gray-500 font-mono">{payroll.session}</div>
                </div>
              ),
            },
            {
              key: "amount",
              label: "Amount",
              render: (payroll) => (
                <div className="font-semibold text-xs text-gray-900">{formatCurrency(payroll.amount)}</div>
              ),
            },
            {
              key: "status",
              label: "Status",
              render: (payroll) => getStatusBadge(payroll.status),
            },
            {
              key: "paymentMode",
              label: "Payment Mode",
              render: (payroll) => (
                <div className="flex items-center gap-1.5 text-xs text-gray-700 font-medium">
                  <CreditCard className="h-3.5 w-3.5 text-gray-400" />
                  <span className="capitalize">{payroll.paymentMode || "N/A"}</span>
                </div>
              ),
            },
            {
              key: "paymentDate",
              label: "Payment Date",
              className: "text-xs text-gray-600 font-medium",
              render: (payroll) => formatDate(payroll.paymentDate),
            },
            {
              key: "dueDate",
              label: "Due Date",
              className: "text-xs text-gray-600 font-medium",
              render: (payroll) => formatDate(payroll.dueDate),
            },
          ]}
          data={filteredPayrolls}
          emptyMessage={
            searchQuery || sessionFilter !== "all"
              ? "No payrolls match your search criteria."
              : "Your payroll records will appear here once processed."
          }
          emptyIcon={<CreditCard className="h-10 w-10 mx-auto mb-2 text-gray-300" />}
          itemsPerPage={10}
          cardWrapper={true}
        />
      </div>
    </div>
  );
};

export default TeacherPayroll;
