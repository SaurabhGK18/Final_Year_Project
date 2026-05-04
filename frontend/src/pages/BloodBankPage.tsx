import React, { useState, useEffect } from 'react';
import { api, BloodStock } from '../lib/api';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Badge } from '../components/ui/badge';
import { Alert, AlertDescription } from '../components/ui/alert';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../components/ui/dialog';
import { AlertTriangle, RefreshCw, Droplets } from 'lucide-react';

const BloodBankPage: React.FC = () => {
  const [bloodStocks, setBloodStocks] = useState<BloodStock[]>([]);
  const [filteredStocks, setFilteredStocks] = useState<BloodStock[]>([]);
  const [selectedBloodGroup, setSelectedBloodGroup] = useState<string>('all');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string>('');
  const [isUpdateDialogOpen, setIsUpdateDialogOpen] = useState<boolean>(false);
  const [updateForm, setUpdateForm] = useState({
    hospitalId: '',
    bloodGroup: 'A+',
    unitsAvailable: 0
  });

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'O+', 'O-', 'AB+', 'AB-'];

  useEffect(() => {
    fetchBloodStock();
  }, []);

  useEffect(() => {
    filterBloodStock();
  }, [bloodStocks, selectedBloodGroup]);

  const fetchBloodStock = async () => {
    try {
      setLoading(true);
      const data = await api.getBloodStock();
      setBloodStocks(data);
      setError('');
    } catch (err) {
      setError('Failed to fetch blood stock data');
      console.error('Error fetching blood stock:', err);
    } finally {
      setLoading(false);
    }
  };

  const filterBloodStock = () => {
    if (selectedBloodGroup === 'all') {
      setFilteredStocks(bloodStocks);
    } else {
      setFilteredStocks(bloodStocks.filter(stock => stock.bloodGroup === selectedBloodGroup));
    }
  };

  const handleUpdateBloodStock = async () => {
    try {
      await api.updateBloodStock(updateForm.hospitalId, updateForm.bloodGroup, updateForm.unitsAvailable);
      await fetchBloodStock();
      setIsUpdateDialogOpen(false);
      setUpdateForm({ hospitalId: '', bloodGroup: 'A+', unitsAvailable: 0 });
    } catch (err) {
      setError('Failed to update blood stock');
      console.error('Error updating blood stock:', err);
    }
  };

  const getLowStockItems = () => {
    return filteredStocks.filter(stock => stock.warning);
  };

  const getBloodGroupColor = (bloodGroup: string) => {
    const colors: Record<string, string> = {
      'A+': 'bg-red-100 text-red-800',
      'A-': 'bg-red-50 text-red-700',
      'B+': 'bg-blue-100 text-blue-800',
      'B-': 'bg-blue-50 text-blue-700',
      'O+': 'bg-green-100 text-green-800',
      'O-': 'bg-green-50 text-green-700',
      'AB+': 'bg-purple-100 text-purple-800',
      'AB-': 'bg-purple-50 text-purple-700'
    };
    return colors[bloodGroup] || 'bg-gray-100 text-gray-800';
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <RefreshCw className="h-8 w-8 animate-spin" />
        <span className="ml-2">Loading blood bank data...</span>
      </div>
    );
  }

  return (
    <div className="container mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div className="flex items-center">
          <Droplets className="h-8 w-8 text-red-600 mr-3" />
          <h1 className="text-3xl font-bold">Blood Bank Management</h1>
        </div>
        <div className="flex gap-4">
          <Dialog open={isUpdateDialogOpen} onOpenChange={setIsUpdateDialogOpen}>
            <DialogTrigger asChild>
              <Button>Update Blood Stock</Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>Update Blood Stock</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="hospitalId">Hospital ID</Label>
                  <Input
                    id="hospitalId"
                    value={updateForm.hospitalId}
                    onChange={(e) => setUpdateForm({ ...updateForm, hospitalId: e.target.value })}
                    placeholder="Enter hospital ID"
                  />
                </div>
                <div>
                  <Label htmlFor="bloodGroup">Blood Group</Label>
                  <Select value={updateForm.bloodGroup} onValueChange={(value) => setUpdateForm({ ...updateForm, bloodGroup: value })}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {bloodGroups.map(group => (
                        <SelectItem key={group} value={group}>{group}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="units">Units Available</Label>
                  <Input
                    id="units"
                    type="number"
                    value={updateForm.unitsAvailable}
                    onChange={(e) => setUpdateForm({ ...updateForm, unitsAvailable: parseInt(e.target.value) || 0 })}
                    placeholder="Enter units"
                  />
                </div>
                <Button onClick={handleUpdateBloodStock} className="w-full">Update Stock</Button>
              </div>
            </DialogContent>
          </Dialog>
          <Button onClick={fetchBloodStock} variant="outline">
            <RefreshCw className="h-4 w-4 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {error && (
        <Alert variant="destructive" className="mb-6">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}

      {getLowStockItems().length > 0 && (
        <Alert className="mb-6 border-orange-200 bg-orange-50">
          <AlertTriangle className="h-4 w-4 text-orange-600" />
          <AlertDescription className="text-orange-800">
            <strong>Low Stock Warning:</strong> {getLowStockItems().length} blood types have less than 5 units available.
          </AlertDescription>
        </Alert>
      )}

      <div className="mb-6">
        <Label htmlFor="bloodGroupFilter">Filter by Blood Group</Label>
        <Select value={selectedBloodGroup} onValueChange={setSelectedBloodGroup}>
          <SelectTrigger className="w-48">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Blood Groups</SelectItem>
            {bloodGroups.map(group => (
              <SelectItem key={group} value={group}>{group}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Blood Stock Inventory</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-3 font-semibold">Hospital</th>
                  <th className="text-left p-3 font-semibold">Blood Group</th>
                  <th className="text-left p-3 font-semibold">Units Available</th>
                  <th className="text-left p-3 font-semibold">Status</th>
                  <th className="text-left p-3 font-semibold">Last Updated</th>
                </tr>
              </thead>
              <tbody>
                {filteredStocks.map((stock, index) => (
                  <tr key={index} className="border-b hover:bg-gray-50">
                    <td className="p-3">{stock.hospital}</td>
                    <td className="p-3">
                      <Badge className={getBloodGroupColor(stock.bloodGroup)}>
                        {stock.bloodGroup}
                      </Badge>
                    </td>
                    <td className="p-3">
                      <span className={`font-semibold ${stock.warning ? 'text-red-600' : 'text-green-600'}`}>
                        {stock.unitsAvailable}
                      </span>
                    </td>
                    <td className="p-3">
                      {stock.warning ? (
                        <Badge variant="destructive">Low Stock</Badge>
                      ) : (
                        <Badge variant="secondary">Available</Badge>
                      )}
                    </td>
                    <td className="p-3 text-gray-600">
                      {new Date(stock.lastUpdated).toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          
          {filteredStocks.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No blood stock data available for the selected filter.
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
};

export default BloodBankPage;
