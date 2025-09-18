import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import AccountManagement from './components/AccountManagement';
import DataUpload from './components/DataUpload';
import Reports from './components/Reports';
import Profile from './components/Profile';
import IncentiveRules from './components/IncentiveRules';
import IncentiveGameMap from './components/IncentiveGameMap';
import IncentiveOverview from './components/IncentiveOverview';
import TeamManagement from './components/TeamManagement';
import { Account, SalesData, Category } from './types';

function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [accounts, setAccounts] = useState<Account[]>([]);
  const [salesData, setSalesData] = useState<SalesData[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [dateFilter, setDateFilter] = useState({
    startDate: '',
    endDate: '',
    preset: '30' // 7, 30, 90, 365, custom
  });

  // Check for existing session on app load
  useEffect(() => {
    const savedUser = localStorage.getItem('currentUser');
    if (savedUser) {
      try {
        const user = JSON.parse(savedUser);
        setCurrentUser(user);
        setIsAuthenticated(true);
      } catch (error) {
        localStorage.removeItem('currentUser');
      }
    }
  }, []);

  // Sample incentive rules data
  const [incentiveRules, setIncentiveRules] = useState([
    {
      id: '1',
      name: 'Standard Commission (5% - 7.99%)',
      description: 'Incentive rules for accounts with commission rates between 5% and 7.99%',
      min_commission_threshold: 50000,
      commission_rate_min: 5,
      commission_rate_max: 7.99,
      base_revenue_threshold: 80000000,
      tiers: [
        { id: '1-1', revenue_threshold: 80000000, incentive_rate: 0.4, created_at: new Date().toISOString() },
        { id: '1-2', revenue_threshold: 90000000, incentive_rate: 0.6, created_at: new Date().toISOString() },
        { id: '1-3', revenue_threshold: 100000000, incentive_rate: 0.8, created_at: new Date().toISOString() },
        { id: '1-4', revenue_threshold: 110000000, incentive_rate: 1.0, created_at: new Date().toISOString() },
        { id: '1-5', revenue_threshold: 120000000, incentive_rate: 1.2, created_at: new Date().toISOString() },
        { id: '1-6', revenue_threshold: 130000000, incentive_rate: 1.5, created_at: new Date().toISOString() },
      ],
      is_active: true,
      created_at: new Date().toISOString(),
    },
  ]);

  // Load sample data on initial load
  useEffect(() => {
    // Sample categories
    const sampleCategories: Category[] = [
      {
        id: '1',
        name: 'Electronics',
        description: 'Electronic devices and gadgets',
        created_at: new Date().toISOString(),
      },
      {
        id: '2',
        name: 'Fashion',
        description: 'Clothing and accessories',
        created_at: new Date().toISOString(),
      },
    ];

    // Sample account data
    const sampleAccounts: Account[] = [
      {
        id: '1',
        username: 'affiliate_store_1',
        email: 'store1@example.com',
        phone: '+62 812-3456-7890',
        status: 'active',
        payment_data: 'belum diatur',
        account_code: 'KS001',
        category_id: '1',
        created_at: new Date().toISOString(),
      },
    ];

    // Sample sales data based on the CSV provided
    const sampleSalesData: SalesData[] = [
      {
        id: '1',
        account_id: '1',
        date: '2025-09-16',
        clicks: 0,
        orders: 0,
        gross_commission: 0,
        products_sold: 0,
        total_purchases: 0,
        new_buyers: 0,
        created_at: new Date().toISOString(),
      },
      {
        id: '2',
        account_id: '1',
        date: '2025-09-15',
        clicks: 0,
        orders: 2,
        gross_commission: 24443.67,
        products_sold: 3,
        total_purchases: 330811,
        new_buyers: 0,
        created_at: new Date().toISOString(),
      },
      {
        id: '3',
        account_id: '1',
        date: '2025-09-14',
        clicks: 1690,
        orders: 17,
        gross_commission: 340535.49,
        products_sold: 28,
        total_purchases: 3148456,
        new_buyers: 0,
        created_at: new Date().toISOString(),
      },
      {
        id: '4',
        account_id: '1',
        date: '2025-09-13',
        clicks: 1551,
        orders: 21,
        gross_commission: 243250.49,
        products_sold: 24,
        total_purchases: 2587178,
        new_buyers: 0,
        created_at: new Date().toISOString(),
      },
      {
        id: '5',
        account_id: '1',
        date: '2025-09-12',
        clicks: 773,
        orders: 9,
        gross_commission: 99517.27,
        products_sold: 12,
        total_purchases: 1148738,
        new_buyers: 0,
        created_at: new Date().toISOString(),
      },
      {
        id: '6',
        account_id: '1',
        date: '2025-09-11',
        clicks: 643,
        orders: 2,
        gross_commission: 43020,
        products_sold: 2,
        total_purchases: 359000,
        new_buyers: 0,
        created_at: new Date().toISOString(),
      },
    ];

    setCategories(sampleCategories);
    setAccounts(sampleAccounts);
    setSalesData(sampleSalesData);
  }, []);

  const generateAccountCode = () => {
    const nextNumber = accounts.length + 1;
    return `KS${nextNumber.toString().padStart(3, '0')}`;
  };

  const handleAddAccount = (accountData: Omit<Account, 'id' | 'created_at' | 'account_code'>) => {
    const newAccount: Account = {
      ...accountData,
      id: Date.now().toString(),
      account_code: generateAccountCode(),
      created_at: new Date().toISOString(),
    };
    setAccounts(prev => [...prev, newAccount]);
  };

  const handleUpdateAccount = (id: string, accountData: Partial<Account>) => {
    setAccounts(prev => prev.map(account => 
      account.id === id ? { ...account, ...accountData } : account
    ));
  };

  const handleDeleteAccount = (id: string) => {
    setAccounts(prev => prev.filter(account => account.id !== id));
    setSalesData(prev => prev.filter(data => data.account_id !== id));
  };

  const handleAddCategory = (categoryData: Omit<Category, 'id' | 'created_at'>) => {
    const newCategory: Category = {
      ...categoryData,
      id: Date.now().toString(),
      created_at: new Date().toISOString(),
    };
    setCategories(prev => [...prev, newCategory]);
  };

  const handleUpdateCategory = (id: string, categoryData: Partial<Category>) => {
    setCategories(prev => prev.map(category => 
      category.id === id ? { ...category, ...categoryData } : category
    ));
  };

  const handleDeleteCategory = (id: string) => {
    // Check if any accounts are using this category
    const accountsUsingCategory = accounts.filter(account => account.category_id === id);
    if (accountsUsingCategory.length > 0) {
      alert(`Cannot delete category. ${accountsUsingCategory.length} account(s) are using this category.`);
      return;
    }
    setCategories(prev => prev.filter(category => category.id !== id));
  };

  const handleUploadData = async (
    accountId: string, 
    data: Omit<SalesData, 'id' | 'account_id' | 'created_at'>[]
  ) => {
    const newSalesData: SalesData[] = data.map(item => ({
      ...item,
      id: `${accountId}-${item.date}-${Date.now()}`,
      account_id: accountId,
      created_at: new Date().toISOString(),
    }));

    // Remove existing data for the same account and dates
    setSalesData(prev => {
      const filtered = prev.filter(existing => 
        !(existing.account_id === accountId && 
          data.some(newItem => newItem.date === existing.date))
      );
      return [...filtered, ...newSalesData];
    });
  };

  const handleDeleteSalesData = (accountId: string, dateRange?: { start: string; end: string }) => {
    setSalesData(prev => {
      return prev.filter(data => {
        if (data.account_id !== accountId) return true;
        
        if (dateRange) {
          const dataDate = new Date(data.date);
          const startDate = new Date(dateRange.start);
          const endDate = new Date(dateRange.end);
          return dataDate < startDate || dataDate > endDate;
        }
        
        return false;
      });
    });
  };

  const handleLogin = (user: User) => {
    setCurrentUser(user);
    setIsAuthenticated(true);
    localStorage.setItem('currentUser', JSON.stringify(user));
    
    // Always redirect to dashboard after login
    setActiveTab('dashboard');
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setIsAuthenticated(false);
    localStorage.removeItem('currentUser');
    setActiveTab('dashboard');
  };

  // Show login page if not authenticated
  if (!isAuthenticated || !currentUser) {
    return <Login onLogin={handleLogin} />;
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard accounts={accounts} salesData={salesData} dateFilter={dateFilter} onDateFilterChange={setDateFilter} />;
      case 'accounts':
        return (
          <AccountManagement
            accounts={accounts}
            categories={categories}
            onAddAccount={handleAddAccount}
            onUpdateAccount={handleUpdateAccount}
            onDeleteAccount={handleDeleteAccount}
            onAddCategory={handleAddCategory}
            onUpdateCategory={handleUpdateCategory}
            onDeleteCategory={handleDeleteCategory}
          />
        );
      case 'upload':
        return (
          <DataUpload 
            accounts={accounts} 
            salesData={salesData}
            categories={categories} 
            onUploadData={handleUploadData}
            onDeleteSalesData={handleDeleteSalesData}
          />
        );
      case 'reports':
        return <Reports accounts={accounts} salesData={salesData} categories={categories} dateFilter={dateFilter} onDateFilterChange={setDateFilter} />;
      case 'incentives':
        return <IncentiveRules />;
      case 'incentive-game':
        return <IncentiveGameMap accounts={accounts} salesData={salesData} incentiveRules={incentiveRules} currentUser={currentUser} />;
      case 'incentive-overview':
        return <IncentiveOverview accounts={accounts} salesData={salesData} incentiveRules={incentiveRules} currentUser={currentUser} />;
      case 'team':
        return <TeamManagement accounts={accounts} currentUser={currentUser} />;
      case 'profile':
        return <Profile currentUser={currentUser} />;
      case 'logout':
        handleLogout();
        return null;
      default:
        return <Dashboard accounts={accounts} salesData={salesData} dateFilter={dateFilter} onDateFilterChange={setDateFilter} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-gray-50">
      <Sidebar activeTab={activeTab} onTabChange={setActiveTab} currentUser={currentUser} />
      <main className="flex-1 p-8 overflow-auto">
        {renderContent()}
      </main>
    </div>
  );
}

export default App;