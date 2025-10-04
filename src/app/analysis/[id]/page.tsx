"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import {
  Scale,
  ArrowLeft,
  FileText,
  AlertTriangle,
  Shield,
  Clock,
  DollarSign,
  Users,
  Send,
  Download,
  Share2,
  Bot,
  User,
} from "lucide-react";
import Link from "next/link";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

interface Clause {
  id: string;
  title: string;
  content: string;
  category: string;
  importance: "high" | "medium" | "low";
}

interface Risk {
  id: string;
  title: string;
  description: string;
  severity: "high" | "medium" | "low";
  recommendation: string;
}

const mockOverview = {
  documentType: "Employment Agreement",
  parties: ["ABC Corporation", "John Doe"],
  effectiveDate: "January 1, 2024",
  term: "24 months",
  totalValue: "$120,000",
  jurisdiction: "California, USA",
};

const mockClauses: Clause[] = [
  {
    id: "1",
    title: "Compensation and Benefits",
    content: "Employee shall receive an annual base salary of $60,000, payable in accordance with Company's standard payroll practices. Employee will be eligible for performance-based bonuses and standard benefits including health insurance, 401(k) matching, and paid time off.",
    category: "Compensation",
    importance: "high",
  },
  {
    id: "2",
    title: "Confidentiality Obligations",
    content: "Employee agrees to maintain strict confidentiality of all proprietary information, trade secrets, and confidential business information during and after employment. This obligation survives termination of employment for a period of 5 years.",
    category: "Confidentiality",
    importance: "high",
  },
  {
    id: "3",
    title: "Non-Compete Clause",
    content: "Employee agrees not to engage in any competing business or work for a competitor within a 50-mile radius for a period of 12 months following termination of employment.",
    category: "Restrictive Covenants",
    importance: "medium",
  },
  {
    id: "4",
    title: "Termination Provisions",
    content: "Either party may terminate this agreement with 30 days written notice. Company may terminate for cause immediately without notice. Upon termination, Employee will receive accrued salary and benefits through the termination date.",
    category: "Termination",
    importance: "high",
  },
  {
    id: "5",
    title: "Intellectual Property Rights",
    content: "All work product, inventions, and intellectual property created during employment shall be the sole property of the Company. Employee waives all moral rights and agrees to execute any documents necessary to perfect Company's ownership.",
    category: "IP Rights",
    importance: "high",
  },
];

const mockRisks: Risk[] = [
  {
    id: "1",
    title: "Broad Non-Compete Restriction",
    description: "The 50-mile radius non-compete clause may be considered overly broad and potentially unenforceable in California, where such restrictions are generally disfavored.",
    severity: "high",
    recommendation: "Consider narrowing the geographic scope or removing the non-compete clause entirely to ensure enforceability under California law.",
  },
  {
    id: "2",
    title: "Unlimited Confidentiality Period",
    description: "The 5-year post-employment confidentiality obligation is longer than typical industry standards and may face enforceability challenges.",
    severity: "medium",
    recommendation: "Reduce the confidentiality period to 2-3 years post-termination to align with industry norms.",
  },
  {
    id: "3",
    title: "Vague Termination for Cause",
    description: "The 'for cause' termination provision lacks specific definitions of what constitutes 'cause', creating potential for disputes.",
    severity: "medium",
    recommendation: "Add specific examples of conduct that would constitute 'cause' for immediate termination (e.g., fraud, gross misconduct, breach of fiduciary duty).",
  },
  {
    id: "4",
    title: "IP Assignment Concerns",
    description: "The broad intellectual property assignment clause may extend beyond work-related inventions, potentially including employee's personal projects.",
    severity: "low",
    recommendation: "Clarify that IP assignment only applies to inventions directly related to Company's business or made using Company resources.",
  },
];

export default function AnalysisPage({ params }: { params: { id: string } }) {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hello! I'm your AI legal assistant. I've analyzed this employment agreement. Feel free to ask me any questions about the document, specific clauses, or potential concerns.",
      timestamp: new Date(),
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputMessage.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputMessage,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputMessage("");
    setIsLoading(true);

    // Simulate AI response
    setTimeout(() => {
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "Based on my analysis of the document, " + getMockResponse(inputMessage),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsLoading(false);
    }, 1500);
  };

  const getMockResponse = (question: string) => {
    const lowerQuestion = question.toLowerCase();
    if (lowerQuestion.includes("salary") || lowerQuestion.includes("compensation")) {
      return "the base salary is $60,000 per year, with eligibility for performance-based bonuses. The employee also receives standard benefits including health insurance, 401(k) matching, and paid time off.";
    }
    if (lowerQuestion.includes("non-compete") || lowerQuestion.includes("compete")) {
      return "there is a non-compete clause with a 50-mile radius for 12 months post-employment. However, this may be problematic in California where such restrictions are generally disfavored. I recommend reviewing this clause with legal counsel.";
    }
    if (lowerQuestion.includes("termination") || lowerQuestion.includes("end")) {
      return "either party can terminate with 30 days written notice. The company can also terminate for cause immediately. However, the 'for cause' definition is vague and should be more specific to avoid disputes.";
    }
    if (lowerQuestion.includes("risk") || lowerQuestion.includes("concern")) {
      return "I've identified several key risks: 1) The non-compete clause may be unenforceable in California, 2) The confidentiality period is longer than typical, and 3) The termination for cause provision needs clearer definitions.";
    }
    return "I can help you understand specific clauses, identify potential risks, or explain legal terms in this document. What specific aspect would you like to know more about?";
  };

  const getRiskColor = (severity: string) => {
    switch (severity) {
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

  const getImportanceColor = (importance: string) => {
    switch (importance) {
      case "high":
        return "border-red-200 dark:border-red-800";
      case "medium":
        return "border-yellow-200 dark:border-yellow-800";
      case "low":
        return "border-green-200 dark:border-green-800";
      default:
        return "";
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b bg-background/95 backdrop-blur sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/dashboard">
              <Button variant="ghost" size="sm">
                <ArrowLeft className="h-4 w-4 mr-2" />
                Back to Dashboard
              </Button>
            </Link>
            <Separator orientation="vertical" className="h-6" />
            <div className="flex items-center gap-2">
              <Scale className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold">LegalAI</span>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
            <Button variant="outline" size="sm">
              <Share2 className="h-4 w-4 mr-2" />
              Share
            </Button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Left Column - Document Analysis */}
          <div className="lg:col-span-2 space-y-6">
            {/* Header */}
            <div>
              <h1 className="text-3xl font-bold mb-2">Employment Contract - John Doe.pdf</h1>
              <div className="flex items-center gap-2 flex-wrap">
                <Badge>Employment Agreement</Badge>
                <Badge className="bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400">
                  Analyzed
                </Badge>
                <Badge className="bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400">
                  Medium Risk
                </Badge>
                <span className="text-sm text-muted-foreground">• Uploaded on Jan 15, 2024</span>
              </div>
            </div>

            {/* Overview Cards */}
            <div className="grid md:grid-cols-3 gap-4">
              <Card className="p-4">
                <div className="flex items-center gap-3 mb-2">
                  <Users className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold">Parties</h3>
                </div>
                <p className="text-sm">{mockOverview.parties.join(" & ")}</p>
              </Card>
              <Card className="p-4">
                <div className="flex items-center gap-3 mb-2">
                  <Clock className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold">Term</h3>
                </div>
                <p className="text-sm">{mockOverview.term}</p>
              </Card>
              <Card className="p-4">
                <div className="flex items-center gap-3 mb-2">
                  <DollarSign className="h-5 w-5 text-primary" />
                  <h3 className="font-semibold">Value</h3>
                </div>
                <p className="text-sm">{mockOverview.totalValue}</p>
              </Card>
            </div>

            {/* Tabs - Clauses and Risks */}
            <Tabs defaultValue="clauses" className="w-full">
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="clauses">
                  <FileText className="h-4 w-4 mr-2" />
                  Key Clauses ({mockClauses.length})
                </TabsTrigger>
                <TabsTrigger value="risks">
                  <AlertTriangle className="h-4 w-4 mr-2" />
                  Risk Assessment ({mockRisks.length})
                </TabsTrigger>
              </TabsList>

              <TabsContent value="clauses" className="space-y-4">
                {mockClauses.map((clause) => (
                  <Card key={clause.id} className={`p-4 border-l-4 ${getImportanceColor(clause.importance)}`}>
                    <div className="flex items-start justify-between mb-2">
                      <h3 className="font-semibold">{clause.title}</h3>
                      <Badge variant="outline" className="text-xs">
                        {clause.category}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {clause.content}
                    </p>
                    <div className="mt-3 flex items-center gap-2">
                      <Badge className={getRiskColor(clause.importance)}>
                        {clause.importance} importance
                      </Badge>
                    </div>
                  </Card>
                ))}
              </TabsContent>

              <TabsContent value="risks" className="space-y-4">
                {mockRisks.map((risk) => (
                  <Card key={risk.id} className="p-4">
                    <div className="flex items-start gap-3">
                      <div className={`h-10 w-10 rounded-lg flex items-center justify-center flex-shrink-0 ${
                        risk.severity === "high" ? "bg-red-100 dark:bg-red-900/30" :
                        risk.severity === "medium" ? "bg-yellow-100 dark:bg-yellow-900/30" :
                        "bg-green-100 dark:bg-green-900/30"
                      }`}>
                        <AlertTriangle className={`h-5 w-5 ${
                          risk.severity === "high" ? "text-red-600 dark:text-red-400" :
                          risk.severity === "medium" ? "text-yellow-600 dark:text-yellow-400" :
                          "text-green-600 dark:text-green-400"
                        }`} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-start justify-between mb-2">
                          <h3 className="font-semibold">{risk.title}</h3>
                          <Badge className={getRiskColor(risk.severity)}>
                            {risk.severity}
                          </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mb-3">
                          {risk.description}
                        </p>
                        <div className="bg-muted/50 p-3 rounded-lg">
                          <div className="flex items-start gap-2">
                            <Shield className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />
                            <div>
                              <p className="text-xs font-semibold text-primary mb-1">
                                Recommendation
                              </p>
                              <p className="text-sm">{risk.recommendation}</p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                ))}
              </TabsContent>
            </Tabs>
          </div>

          {/* Right Column - Q&A Chat */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24 flex flex-col h-[calc(100vh-8rem)]">
              <div className="p-4 border-b">
                <div className="flex items-center gap-2 mb-2">
                  <Bot className="h-5 w-5 text-primary" />
                  <h2 className="text-lg font-semibold">AI Legal Assistant</h2>
                </div>
                <p className="text-sm text-muted-foreground">
                  Ask questions about this document
                </p>
              </div>

              <ScrollArea className="flex-1 p-4" ref={scrollRef}>
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={`flex gap-3 ${
                        message.role === "user" ? "justify-end" : "justify-start"
                      }`}
                    >
                      {message.role === "assistant" && (
                        <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Bot className="h-5 w-5 text-primary" />
                        </div>
                      )}
                      <div
                        className={`max-w-[80%] rounded-lg p-3 ${
                          message.role === "user"
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted"
                        }`}
                      >
                        <p className="text-sm leading-relaxed">{message.content}</p>
                        <p className="text-xs opacity-70 mt-1">
                          {message.timestamp.toLocaleTimeString([], {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                      {message.role === "user" && (
                        <div className="h-8 w-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                          <User className="h-5 w-5 text-primary-foreground" />
                        </div>
                      )}
                    </div>
                  ))}
                  {isLoading && (
                    <div className="flex gap-3">
                      <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                        <Bot className="h-5 w-5 text-primary" />
                      </div>
                      <div className="bg-muted rounded-lg p-3">
                        <div className="flex gap-1">
                          <div className="h-2 w-2 bg-primary/60 rounded-full animate-bounce" />
                          <div className="h-2 w-2 bg-primary/60 rounded-full animate-bounce [animation-delay:0.2s]" />
                          <div className="h-2 w-2 bg-primary/60 rounded-full animate-bounce [animation-delay:0.4s]" />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </ScrollArea>

              <div className="p-4 border-t">
                <div className="flex gap-2">
                  <Input
                    placeholder="Ask a question..."
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    disabled={isLoading}
                  />
                  <Button
                    onClick={handleSendMessage}
                    disabled={isLoading || !inputMessage.trim()}
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-2">
                  Try: "What are the salary terms?" or "Explain the non-compete clause"
                </p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}