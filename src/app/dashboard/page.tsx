"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import {
  Scale,
  Search,
  Filter,
  MoreVertical,
  FileText,
  Eye,
  Download,
  Trash2,
  Upload,
  GitCompare,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

interface Document {
  id: string;
  name: string;
  type: string;
  uploadDate: string;
  size: string;
  status: "analyzed" | "processing" | "pending";
  riskLevel: "low" | "medium" | "high";
}

const mockDocuments: Document[] = [
  {
    id: "1",
    name: "Employment Contract - John Doe.pdf",
    type: "Employment Agreement",
    uploadDate: "2024-01-15",
    size: "2.4 MB",
    status: "analyzed",
    riskLevel: "low",
  },
  {
    id: "2",
    name: "NDA - Tech Corp Partnership.pdf",
    type: "Non-Disclosure Agreement",
    uploadDate: "2024-01-14",
    size: "1.8 MB",
    status: "analyzed",
    riskLevel: "medium",
  },
  {
    id: "3",
    name: "Service Agreement - Client XYZ.docx",
    type: "Service Agreement",
    uploadDate: "2024-01-13",
    size: "3.1 MB",
    status: "processing",
    riskLevel: "low",
  },
  {
    id: "4",
    name: "Lease Agreement - Office Space.pdf",
    type: "Lease Agreement",
    uploadDate: "2024-01-12",
    size: "4.2 MB",
    status: "analyzed",
    riskLevel: "high",
  },
  {
    id: "5",
    name: "Vendor Contract - Software License.pdf",
    type: "Software License",
    uploadDate: "2024-01-11",
    size: "1.5 MB",
    status: "analyzed",
    riskLevel: "medium",
  },
  {
    id: "6",
    name: "Partnership Agreement - Joint Venture.pdf",
    type: "Partnership Agreement",
    uploadDate: "2024-01-10",
    size: "5.3 MB",
    status: "analyzed",
    riskLevel: "low",
  },
];

export default function DashboardPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [filterType, setFilterType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [selectedDocs, setSelectedDocs] = useState<string[]>([]);
  const router = useRouter();

  const filteredDocuments = mockDocuments.filter((doc) => {
    const matchesSearch =
      doc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doc.type.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesType = filterType === "all" || doc.type === filterType;
    const matchesStatus = filterStatus === "all" || doc.status === filterStatus;
    return matchesSearch && matchesType && matchesStatus;
  });

  const getRiskBadgeColor = (risk: string) => {
    switch (risk) {
      case "high":
        return "bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400";
      case "medium":
        return "bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400";
      case "low":
        return "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400";
      default:
        return "";
    }
  };

  const getStatusBadgeColor = (status: string) => {
    switch (status) {
      case "analyzed":
        return "bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400";
      case "processing":
        return "bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400";
      case "pending":
        return "bg-gray-100 text-gray-700 dark:bg-gray-900/30 dark:text-gray-400";
      default:
        return "";
    }
  };

  const toggleDocSelection = (docId: string) => {
    setSelectedDocs((prev) =>
      prev.includes(docId)
        ? prev.filter((id) => id !== docId)
        : [...prev, docId]
    );
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <Scale className="h-6 w-6 text-primary" />
            <span className="text-xl font-bold">LegalAI</span>
          </Link>
          <div className="flex items-center gap-4">
            <Link href="/upload">
              <Button>
                <Upload className="h-4 w-4 mr-2" />
                Upload
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="space-y-6">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold mb-2">Document Dashboard</h1>
              <p className="text-muted-foreground">
                Manage and analyze your legal documents
              </p>
            </div>
            {selectedDocs.length > 0 && (
              <Button
                variant="outline"
                onClick={() =>
                  router.push(`/compare?docs=${selectedDocs.join(",")}`)
                }
              >
                <GitCompare className="h-4 w-4 mr-2" />
                Compare Selected ({selectedDocs.length})
              </Button>
            )}
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Documents</p>
                  <p className="text-3xl font-bold">{mockDocuments.length}</p>
                </div>
                <FileText className="h-8 w-8 text-primary" />
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Analyzed</p>
                  <p className="text-3xl font-bold">
                    {mockDocuments.filter((d) => d.status === "analyzed").length}
                  </p>
                </div>
                <Eye className="h-8 w-8 text-blue-500" />
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">High Risk</p>
                  <p className="text-3xl font-bold">
                    {mockDocuments.filter((d) => d.riskLevel === "high").length}
                  </p>
                </div>
                <Badge className="bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400">
                  Risk
                </Badge>
              </div>
            </Card>
            <Card className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Processing</p>
                  <p className="text-3xl font-bold">
                    {mockDocuments.filter((d) => d.status === "processing").length}
                  </p>
                </div>
                <Badge className="bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400">
                  Active
                </Badge>
              </div>
            </Card>
          </div>

          {/* Search and Filters */}
          <Card className="p-4">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search documents..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <div className="flex gap-2">
                <Select value={filterType} onValueChange={setFilterType}>
                  <SelectTrigger className="w-[200px]">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Document Type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Types</SelectItem>
                    <SelectItem value="Employment Agreement">Employment</SelectItem>
                    <SelectItem value="Non-Disclosure Agreement">NDA</SelectItem>
                    <SelectItem value="Service Agreement">Service</SelectItem>
                    <SelectItem value="Lease Agreement">Lease</SelectItem>
                    <SelectItem value="Software License">Software</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={filterStatus} onValueChange={setFilterStatus}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Status</SelectItem>
                    <SelectItem value="analyzed">Analyzed</SelectItem>
                    <SelectItem value="processing">Processing</SelectItem>
                    <SelectItem value="pending">Pending</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>

          {/* Documents List */}
          <div className="space-y-3">
            {filteredDocuments.map((doc) => (
              <Card
                key={doc.id}
                className={`p-4 hover:shadow-md transition-all cursor-pointer ${
                  selectedDocs.includes(doc.id) ? "ring-2 ring-primary" : ""
                }`}
              >
                <div className="flex items-center gap-4">
                  <input
                    type="checkbox"
                    checked={selectedDocs.includes(doc.id)}
                    onChange={() => toggleDocSelection(doc.id)}
                    className="h-4 w-4 rounded border-gray-300"
                    onClick={(e) => e.stopPropagation()}
                  />
                  <div className="h-12 w-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <FileText className="h-6 w-6 text-primary" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-semibold truncate">{doc.name}</h3>
                      <Badge className={getRiskBadgeColor(doc.riskLevel)}>
                        {doc.riskLevel} risk
                      </Badge>
                      <Badge className={getStatusBadgeColor(doc.status)}>
                        {doc.status}
                      </Badge>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span>{doc.type}</span>
                      <span>•</span>
                      <span>{doc.size}</span>
                      <span>•</span>
                      <span>{new Date(doc.uploadDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => router.push(`/analysis/${doc.id}`)}
                    >
                      <Eye className="h-4 w-4 mr-2" />
                      View Analysis
                    </Button>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem>
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </DropdownMenuItem>
                        <DropdownMenuItem>
                          <Download className="h-4 w-4 mr-2" />
                          Download
                        </DropdownMenuItem>
                        <DropdownMenuItem className="text-destructive">
                          <Trash2 className="h-4 w-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {filteredDocuments.length === 0 && (
            <Card className="p-12 text-center">
              <FileText className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">No documents found</h3>
              <p className="text-muted-foreground mb-4">
                Try adjusting your search or filters
              </p>
              <Link href="/upload">
                <Button>
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Document
                </Button>
              </Link>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}