import { Shield, Lock, Key, AlertTriangle, CheckCircle, Activity } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

interface SecurityDashboardProps {
  totalFiles: number;
}

const SecurityDashboard = ({ totalFiles }: SecurityDashboardProps) => {
  const securityMetrics = [
    {
      title: "Encryption Status",
      value: "100%",
      description: "All files encrypted with AES-256",
      icon: Shield,
      color: "text-encryption",
      bgColor: "bg-encryption/10",
      borderColor: "border-encryption/20"
    },
    {
      title: "Key Rotation",
      value: "Active",
      description: "Keys rotated every 90 days",
      icon: Key,
      color: "text-primary",
      bgColor: "bg-primary/10",
      borderColor: "border-primary/20"
    },
    {
      title: "Security Score",
      value: "A+",
      description: "Highest security rating",
      icon: CheckCircle,
      color: "text-accent",
      bgColor: "bg-accent/10",
      borderColor: "border-accent/20"
    },
    {
      title: "Threat Level",
      value: "Low",
      description: "No security threats detected",
      icon: AlertTriangle,
      color: "text-muted-foreground",
      bgColor: "bg-muted/10",
      borderColor: "border-muted/20"
    }
  ];

  const securityFeatures = [
    { name: "AES-256 Encryption", status: "Active", uptime: 100 },
    { name: "Zero-Knowledge Architecture", status: "Active", uptime: 100 },
    { name: "End-to-End Encryption", status: "Active", uptime: 100 },
    { name: "Key Management System", status: "Active", uptime: 99.9 },
    { name: "Access Control", status: "Active", uptime: 100 },
    { name: "Audit Logging", status: "Active", uptime: 99.8 }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xl font-semibold text-foreground mb-2">Security Overview</h3>
        <p className="text-muted-foreground">
          Monitor your file security status and encryption metrics
        </p>
      </div>

      {/* Security Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {securityMetrics.map((metric, index) => (
          <Card key={index} className={`${metric.bgColor} ${metric.borderColor} border-2`}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between mb-2">
                <metric.icon className={`w-6 h-6 ${metric.color}`} />
                <Badge variant="outline" className="text-xs">
                  {metric.value}
                </Badge>
              </div>
              <h4 className="font-semibold text-foreground">{metric.title}</h4>
              <p className="text-sm text-muted-foreground mt-1">{metric.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Encryption Statistics */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Lock className="w-5 h-5 text-encryption" />
              Encryption Statistics
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Files Encrypted</span>
              <span className="font-medium text-foreground">{totalFiles}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Encryption Algorithm</span>
              <Badge className="bg-encryption/10 text-encryption border-encryption/20">AES-256</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Key Length</span>
              <span className="font-medium text-foreground">256-bit</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-muted-foreground">Mode of Operation</span>
              <span className="font-medium text-foreground">CBC</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Activity className="w-5 h-5 text-primary" />
              System Health
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {securityFeatures.map((feature, index) => (
              <div key={index} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-foreground">{feature.name}</span>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">{feature.uptime}%</span>
                    <Badge 
                      variant={feature.status === "Active" ? "default" : "secondary"}
                      className="text-xs"
                    >
                      {feature.status}
                    </Badge>
                  </div>
                </div>
                <Progress value={feature.uptime} className="h-2" />
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* Security Recommendations */}
      <Card className="border-l-4 border-l-encryption">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-encryption" />
            Security Recommendations
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-accent mt-0.5" />
            <div>
              <p className="font-medium text-foreground">All files are properly encrypted</p>
              <p className="text-sm text-muted-foreground">
                Your files are protected with military-grade AES-256 encryption
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-accent mt-0.5" />
            <div>
              <p className="font-medium text-foreground">Key rotation is active</p>
              <p className="text-sm text-muted-foreground">
                Encryption keys are automatically rotated every 90 days for maximum security
              </p>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-accent mt-0.5" />
            <div>
              <p className="font-medium text-foreground">Zero-knowledge architecture</p>
              <p className="text-sm text-muted-foreground">
                Your data is encrypted client-side before upload - we never see your files
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default SecurityDashboard;