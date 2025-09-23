import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, UserPlus, Share2, Trophy, Target, Heart } from "lucide-react";
import MobileNavigation from "@/components/MobileNavigation";
import ThemeToggle from "@/components/ThemeToggle";
import { useLocation } from "wouter";
import marcusLogo from "@assets/marcuslogo_1758636845076.png";

// Mock friends data for demonstration (in a real app, this would come from an API)
const mockFriends = [
  {
    id: "1",
    name: "Sarah Chen",
    avatar: "SC",
    goals: [
      { title: "Emergency Fund", progress: 75, targetAmount: 10000 },
      { title: "Europe Trip", progress: 45, targetAmount: 5000 }
    ],
    joinedDate: "2024-01-15"
  },
  {
    id: "2", 
    name: "Alex Rodriguez",
    avatar: "AR",
    goals: [
      { title: "New Car", progress: 90, targetAmount: 25000 },
      { title: "Wedding Fund", progress: 60, targetAmount: 15000 }
    ],
    joinedDate: "2024-02-20"
  },
  {
    id: "3",
    name: "Jordan Kim",
    avatar: "JK", 
    goals: [
      { title: "House Down Payment", progress: 30, targetAmount: 50000 }
    ],
    joinedDate: "2024-03-10"
  }
];

export default function Friends() {
  const [, setLocation] = useLocation();
  const [friends] = useState(mockFriends);

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const getProgressColor = (progress: number) => {
    if (progress >= 100) return "text-success";
    if (progress >= 75) return "text-primary";
    if (progress >= 50) return "text-warning";
    return "text-muted-foreground";
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 z-20 bg-card border-b">
        <div className="flex items-center justify-between px-6 py-3">
          <img src={marcusLogo} alt="Marcus : by DJ" className="h-12 w-12 rounded-lg" />
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Button 
              size="sm"
              data-testid="button-invite-friends"
            >
              <UserPlus className="w-4 h-4 mr-1" />
              Invite
            </Button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Users className="w-4 h-4 text-primary" />
                Friends
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-friends-count">
                {friends.length}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Target className="w-4 h-4 text-warning" />
                Active Goals
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold" data-testid="text-total-goals">
                {friends.reduce((sum, friend) => sum + friend.goals.length, 0)}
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
                {friends.reduce((sum, friend) => 
                  sum + friend.goals.filter(goal => goal.progress >= 100).length, 0
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Friends List */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Your Friends</h2>
            <Button variant="outline" size="sm" data-testid="button-find-friends">
              Find Friends
            </Button>
          </div>

          {friends.map((friend) => (
            <Card key={friend.id} className="hover-elevate active-elevate-2" data-testid={`card-friend-${friend.id}`}>
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-lg font-semibold text-primary">{friend.avatar}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold" data-testid={`text-friend-name-${friend.id}`}>
                        {friend.name}
                      </h3>
                      <p className="text-sm text-muted-foreground">
                        {friend.goals.length} goal{friend.goals.length !== 1 ? 's' : ''}
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon" data-testid={`button-message-${friend.id}`}>
                    <Heart className="w-4 h-4" />
                  </Button>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-3">
                {friend.goals.map((goal, index) => (
                  <div key={index} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-sm">{goal.title}</span>
                      <Badge variant="secondary" className={getProgressColor(goal.progress)}>
                        {goal.progress}%
                      </Badge>
                    </div>
                    <div className="w-full bg-muted rounded-full h-2">
                      <div
                        className="h-2 rounded-full bg-primary transition-all duration-300"
                        style={{ width: `${Math.min(goal.progress, 100)}%` }}
                        data-testid={`progress-${friend.id}-${index}`}
                      />
                    </div>
                    <div className="flex justify-between text-xs text-muted-foreground">
                      <span>Target: {formatCurrency(goal.targetAmount)}</span>
                      {goal.progress >= 100 ? (
                        <span className="text-success font-medium">Completed!</span>
                      ) : (
                        <span>{formatCurrency((goal.progress / 100) * goal.targetAmount)} saved</span>
                      )}
                    </div>
                  </div>
                ))}
                
                <div className="pt-2 border-t">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      Joined {new Date(friend.joinedDate).toLocaleDateString()}
                    </span>
                    <Button variant="outline" size="sm" data-testid={`button-cheer-${friend.id}`}>
                      Send Encouragement
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* How to Add Friends */}
        <Card className="bg-primary/5 border-primary/20">
          <CardContent className="pt-6 text-center space-y-4">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
              <Share2 className="w-6 h-6 text-primary" />
            </div>
            <div className="space-y-2">
              <h3 className="font-semibold">Invite More Friends</h3>
              <p className="text-sm text-muted-foreground">
                Share your goals and motivate each other to reach your savings targets together!
              </p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" className="flex-1" data-testid="button-share-profile">
                Share My Profile
              </Button>
              <Button size="sm" className="flex-1" data-testid="button-invite-via-link">
                Send Invite Link
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Mobile Navigation */}
      <MobileNavigation 
        currentPath="/friends" 
        onNavigate={(path) => setLocation(path)}
      />
    </div>
  );
}