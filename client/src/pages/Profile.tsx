import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  User, 
  Settings, 
  Trophy, 
  Target, 
  TrendingUp, 
  Calendar,
  Download,
  Upload,
  Trash2
} from "lucide-react";
import MobileNavigation from "@/components/MobileNavigation";
import ThemeToggle from "@/components/ThemeToggle";
import { goalStorage } from "@/lib/storage";
import { Goal } from "@shared/schema";
import { useToast } from "@/hooks/use-toast";
import { useLocation } from "wouter";
import marcusLogo from "@assets/marcuslogo_1758636845076.png";

export default function Profile() {
  const [, setLocation] = useLocation();
  const [goals, setGoals] = useState<Goal[]>([]);
  const [loading, setLoading] = useState(true);
  const { toast } = useToast();

  // Load goals for stats
  useEffect(() => {
    const loadGoals = async () => {
      try {
        const storedGoals = await goalStorage.getGoals();
        setGoals(storedGoals);
      } catch (error) {
        console.error('Failed to load goals:', error);
      } finally {
        setLoading(false);
      }
    };
    loadGoals();
  }, []);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const handleExportData = async () => {
    try {
      const data = await goalStorage.exportData();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `savings-tracker-backup-${new Date().toISOString().split('T')[0]}.json`;
      a.click();
      URL.revokeObjectURL(url);
      
      toast({
        title: "Data exported",
        description: "Your goals data has been downloaded as a backup file",
      });
    } catch (error) {
      console.error('Failed to export data:', error);
      toast({
        title: "Export failed",
        description: "There was an error exporting your data",
        variant: "destructive",
      });
    }
  };

  const handleImportData = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      const text = await file.text();
      const data = JSON.parse(text);
      
      // Validate data structure
      if (!data.goals || !Array.isArray(data.goals)) {
        throw new Error('Invalid data format');
      }

      await goalStorage.importData(data);
      const newGoals = await goalStorage.getGoals();
      setGoals(newGoals);
      
      toast({
        title: "Data imported",
        description: `Successfully imported ${data.goals.length} goals`,
      });
    } catch (error) {
      console.error('Failed to import data:', error);
      toast({
        title: "Import failed",
        description: "There was an error importing your data. Please check the file format.",
        variant: "destructive",
      });
    }
    
    // Reset file input
    event.target.value = '';
  };

  const handleClearAllData = async () => {
    if (!confirm('Are you sure you want to delete all your goals? This action cannot be undone.')) {
      return;
    }

    try {
      await goalStorage.clearAllData();
      setGoals([]);
      
      toast({
        title: "Data cleared",
        description: "All your goals have been deleted",
      });
    } catch (error) {
      console.error('Failed to clear data:', error);
      toast({
        title: "Clear failed",
        description: "There was an error clearing your data",
        variant: "destructive",
      });
    }
  };

  const totalSaved = goals.reduce((sum, goal) => sum + goal.currentAmount, 0);
  const totalTarget = goals.reduce((sum, goal) => sum + goal.targetAmount, 0);
  const completedGoals = goals.filter(goal => (goal.currentAmount / goal.targetAmount) * 100 >= 100);
  const averageProgress = goals.length > 0 
    ? goals.reduce((sum, goal) => sum + ((goal.currentAmount / goal.targetAmount) * 100), 0) / goals.length
    : 0;

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-card border-b">
        <div className="flex items-center justify-between px-6 py-3">
          <img src={marcusLogo} alt="Marcus : by DJ" className="h-12 w-12 rounded-lg" />
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button variant="ghost" size="icon" data-testid="button-settings">
              <Settings className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Profile Card */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="w-8 h-8 text-primary" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-semibold" data-testid="text-profile-name">Marcus : by DJ User</h2>
                <p className="text-muted-foreground" data-testid="text-member-since">
                  Member since {new Date().toLocaleDateString()}
                </p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-primary" data-testid="text-total-saved">
                    {formatCurrency(totalSaved)}
                  </div>
                  <p className="text-sm text-muted-foreground">Total Saved</p>
                </div>
                <div>
                  <div className="text-2xl font-bold" data-testid="text-average-progress">
                    {averageProgress.toFixed(1)}%
                  </div>
                  <p className="text-sm text-muted-foreground">Avg Progress</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stats Cards */}
        <div className="grid grid-cols-2 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Target className="w-4 h-4 text-primary" />
                Total Goals
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-total-goals">
                {goals.length}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Trophy className="w-4 h-4 text-success" />
                Completed
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-completed-goals">
                {completedGoals.length}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-warning" />
                Active Goals
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-active-goals">
                {goals.length - completedGoals.length}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Calendar className="w-4 h-4 text-muted-foreground" />
                This Month
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-monthly-progress">
                {formatCurrency(totalSaved * 0.1)}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Achievements */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="w-5 h-5 text-success" />
              Achievements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              {completedGoals.length > 0 && (
                <Badge variant="default" className="justify-center py-2">
                  Goal Achiever
                </Badge>
              )}
              {goals.length >= 3 && (
                <Badge variant="outline" className="justify-center py-2">
                  Multi-tasker
                </Badge>
              )}
              {averageProgress > 50 && (
                <Badge variant="secondary" className="justify-center py-2">
                  Progress Master
                </Badge>
              )}
              {totalSaved > 1000 && (
                <Badge variant="default" className="justify-center py-2 bg-warning text-warning-foreground">
                  Saver Pro
                </Badge>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Data Management */}
        <Card>
          <CardHeader>
            <CardTitle>Data Management</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Backup & Restore</Label>
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1"
                  onClick={handleExportData}
                  data-testid="button-export-data"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Export Data
                </Button>
                <div className="flex-1">
                  <input
                    type="file"
                    accept=".json"
                    onChange={handleImportData}
                    className="hidden"
                    id="import-data"
                  />
                  <Button
                    variant="outline"
                    size="sm"
                    className="w-full"
                    onClick={() => document.getElementById('import-data')?.click()}
                    data-testid="button-import-data"
                  >
                    <Upload className="w-4 h-4 mr-2" />
                    Import Data
                  </Button>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">
                Export your goals as a backup file or import from a previous backup.
              </p>
            </div>

            <div className="space-y-2 pt-4 border-t">
              <Label className="text-destructive">Danger Zone</Label>
              <Button
                variant="destructive"
                size="sm"
                onClick={handleClearAllData}
                data-testid="button-clear-all-data"
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Clear All Data
              </Button>
              <p className="text-xs text-muted-foreground">
                This will permanently delete all your goals and cannot be undone.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* App Info */}
        <Card className="bg-muted/50">
          <CardContent className="pt-6 text-center space-y-2">
            <div className="flex items-center justify-center gap-3">
              <h3 className="font-semibold">Marcus : by DJ</h3>
              <img 
                src={marcusLogo} 
                alt="Marcus : by DJ Logo" 
                className="w-8 h-8 rounded-lg"
              />
            </div>
            <p className="text-sm text-muted-foreground">
              Version 1.0.0 • Built with ❤️ for your financial goals
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Mobile Navigation */}
      <MobileNavigation 
        currentPath="/profile" 
        onNavigate={(path) => setLocation(path)}
      />
    </div>
  );
}