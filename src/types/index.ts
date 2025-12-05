export interface Case {
  id: string;
  caseId: string;
  customerName: string;
  customerPhone: string;
  vehicleType: string;
  vehicleNumber: string;
  serviceType: string;
  serviceCode: string;
  status: 'pending' | 'assigned' | 'in_progress' | 'completed' | 'cancelled';
  location: string;
  amount: number;
  providerId?: string;
  providerName?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Provider {
  id: string;
  providerId: string;
  name: string;
  phone: string;
  type: 'technician' | 'tow_driver' | 'washer';
  services: string[];
  status: 'available' | 'busy' | 'offline';
  rating: number;
  totalJobs: number;
  earnings: number;
  verified: boolean;
  documents: {
    aadhar: boolean;
    license: boolean;
    pan: boolean;
  };
  joinedAt: string;
}

export interface Customer {
  id: string;
  phone: string;
  name: string;
  vehicles: Vehicle[];
  totalSpent: number;
  totalCases: number;
  preferredLanguage: string;
  createdAt: string;
}

export interface Vehicle {
  id: string;
  registration: string;
  type: 'car' | 'bike' | 'suv' | 'truck';
  make: string;
  model: string;
}

export interface DashboardStats {
  totalCases: number;
  activeCases: number;
  completedToday: number;
  todayRevenue: number;
  totalProviders: number;
  availableProviders: number;
  avgResponseTime: number;
  successRate: number;
}

export interface ServicePricing {
  code: string;
  name: string;
  basePrice: number;
  perKm: number;
  category: 'ROS' | 'TOW' | 'W2D';
}

export interface Settlement {
  id: string;
  providerId: string;
  providerName: string;
  period: string;
  amount: number;
  status: 'pending' | 'processing' | 'completed';
  jobs: number;
  createdAt: string;
}
