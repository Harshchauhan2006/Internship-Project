import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Building2, DollarSign, TrendingUp, UserPlus, Edit, Trash2 } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import dashboardHero from "@/assets/dashboard-hero.jpg";

// Mock data - will be replaced with real data from Supabase
const departmentData = [
  { name: 'Engineering', value: 45, employees: 45 },
  { name: 'Marketing', value: 25, employees: 25 },
  { name: 'Sales', value: 30, employees: 30 },
  { name: 'HR', value: 15, employees: 15 },
  { name: 'Finance', value: 20, employees: 20 },
];

const salaryData = [
  { department: 'Engineering', avgSalary: 95000 },
  { department: 'Marketing', avgSalary: 65000 },
  { department: 'Sales', avgSalary: 70000 },
  { department: 'HR', avgSalary: 60000 },
  { department: 'Finance', avgSalary: 75000 },
];

const recentActivity = [
  { id: 1, action: 'Added', employee: 'John Smith', department: 'Engineering', time: '2 hours ago', type: 'add' },
  { id: 2, action: 'Updated', employee: 'Sarah Johnson', department: 'Marketing', time: '4 hours ago', type: 'edit' },
  { id: 3, action: 'Deleted', employee: 'Mike Wilson', department: 'Sales', time: '1 day ago', type: 'delete' },
  { id: 4, action: 'Added', employee: 'Emma Davis', department: 'HR', time: '2 days ago', type: 'add' },
];

const COLORS = ['hsl(var(--primary))', 'hsl(var(--accent))', 'hsl(var(--warning))', 'hsl(var(--success))', 'hsl(var(--destructive))'];

const Dashboard = () => {
  const totalEmployees = departmentData.reduce((sum, dept) => sum + dept.employees, 0);
  const avgSalary = Math.round(salaryData.reduce((sum, dept) => sum + dept.avgSalary, 0) / salaryData.length);
  const totalSalaryBudget = salaryData.reduce((sum, dept) => sum + (dept.avgSalary * departmentData.find(d => d.name === dept.department)?.employees || 0), 0);

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <div 
        className="relative h-64 bg-gradient-to-r from-primary/90 to-accent/90 flex items-center justify-center overflow-hidden"
        style={{
          backgroundImage: `linear-gradient(135deg, hsl(var(--primary) / 0.9), hsl(var(--accent) / 0.9)), url(${dashboardHero})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        <div className="relative z-10 text-center text-white">
          <h1 className="text-5xl font-bold mb-4">
            Employee Management Dashboard
          </h1>
          <p className="text-xl opacity-90">
            Monitor your workforce and track key metrics in real-time
          </p>
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-accent/20"></div>
      </div>

      <div className="p-6 space-y-6 -mt-16 relative z-20">
        <div className="max-w-7xl mx-auto">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <Card className="bg-gradient-card shadow-soft hover:shadow-medium transition-all duration-200 border-0">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Total Employees
                </CardTitle>
                <Users className="h-5 w-5 text-primary" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">{totalEmployees}</div>
                <div className="flex items-center text-sm text-success mt-1">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  +12% from last month
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card shadow-soft hover:shadow-medium transition-all duration-200 border-0">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Departments
                </CardTitle>
                <Building2 className="h-5 w-5 text-accent" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">{departmentData.length}</div>
                <div className="text-sm text-muted-foreground mt-1">
                  Active departments
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card shadow-soft hover:shadow-medium transition-all duration-200 border-0">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Average Salary
                </CardTitle>
                <DollarSign className="h-5 w-5 text-warning" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">${avgSalary.toLocaleString()}</div>
                <div className="text-sm text-muted-foreground mt-1">
                  Per employee
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-card shadow-soft hover:shadow-medium transition-all duration-200 border-0">
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium text-muted-foreground">
                  Total Budget
                </CardTitle>
                <TrendingUp className="h-5 w-5 text-success" />
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold text-foreground">${(totalSalaryBudget / 1000000).toFixed(1)}M</div>
                <div className="text-sm text-muted-foreground mt-1">
                  Annual salary budget
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
            {/* Department Distribution */}
            <Card className="bg-gradient-card shadow-soft border-0">
              <CardHeader>
                <CardTitle className="text-xl font-semibold">Employees by Department</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <PieChart>
                    <Pie
                      data={departmentData}
                      cx="50%"
                      cy="50%"
                      outerRadius={100}
                      fill="#8884d8"
                      dataKey="employees"
                      label={({ name, value }) => `${name}: ${value}`}
                    >
                      {departmentData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>

            {/* Salary Overview */}
            <Card className="bg-gradient-card shadow-soft border-0">
              <CardHeader>
                <CardTitle className="text-xl font-semibold">Average Salary by Department</CardTitle>
              </CardHeader>
              <CardContent>
                <ResponsiveContainer width="100%" height={300}>
                  <BarChart data={salaryData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                    <XAxis 
                      dataKey="department" 
                      tick={{ fontSize: 12 }}
                      stroke="hsl(var(--muted-foreground))"
                    />
                    <YAxis 
                      tick={{ fontSize: 12 }}
                      stroke="hsl(var(--muted-foreground))"
                      tickFormatter={(value) => `$${value / 1000}k`}
                    />
                    <Tooltip 
                      formatter={(value) => [`$${value.toLocaleString()}`, 'Average Salary']}
                      labelStyle={{ color: 'hsl(var(--foreground))' }}
                      contentStyle={{ 
                        backgroundColor: 'hsl(var(--card))', 
                        border: '1px solid hsl(var(--border))',
                        borderRadius: 'var(--radius)'
                      }}
                    />
                    <Bar dataKey="avgSalary" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <Card className="bg-gradient-card shadow-soft border-0">
            <CardHeader>
              <CardTitle className="text-xl font-semibold">Recent Activity</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <div key={activity.id} className="flex items-center justify-between p-4 rounded-lg bg-muted/30 hover:bg-muted/50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className={`p-2 rounded-full ${
                        activity.type === 'add' ? 'bg-success/20 text-success' :
                        activity.type === 'edit' ? 'bg-warning/20 text-warning' :
                        'bg-destructive/20 text-destructive'
                      }`}>
                        {activity.type === 'add' ? <UserPlus className="h-4 w-4" /> :
                         activity.type === 'edit' ? <Edit className="h-4 w-4" /> :
                         <Trash2 className="h-4 w-4" />}
                      </div>
                      <div>
                        <p className="font-medium text-foreground">
                          {activity.action} {activity.employee}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {activity.department} • {activity.time}
                        </p>
                      </div>
                    </div>
                    <Badge variant={
                      activity.type === 'add' ? 'default' :
                      activity.type === 'edit' ? 'secondary' :
                      'destructive'
                    }>
                      {activity.action}
                    </Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;