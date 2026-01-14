
import React, { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { Product } from '../types';

const AdminDashboard: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [activeTab, setActiveTab] = useState<'products' | 'orders'>('products');
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    const { data } = await supabase.from('orders').select('*').order('created_at', { ascending: false });
    if (data) setOrders(data);
  };

  const handleFileUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setLoading(true);
    const reader = new FileReader();
    reader.onload = async (e) => {
      const text = e.target?.result as string;
      const rows = text.split('\n').slice(1); // Skip header
      const productsToUpload = rows.map(row => {
        const [name, brand, category, price, condition, image, description] = row.split(',');
        return { name, brand, category, price: parseFloat(price), condition, image, description };
      }).filter(p => p.name);

      const { error } = await supabase.from('products').insert(productsToUpload);
      if (error) alert("Upload failed: " + error.message);
      else alert("Products uploaded successfully!");
      setLoading(false);
    };
    reader.readAsText(file);
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black overflow-y-auto p-4 md:p-10">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-10">
          <h1 className="font-brand text-4xl uppercase italic">Admin Panel</h1>
          <button onClick={onClose} className="bg-zinc-800 px-6 py-2 rounded-lg font-bold">Close</button>
        </div>

        <div className="flex gap-4 mb-8">
          <button 
            onClick={() => setActiveTab('products')}
            className={`px-6 py-3 rounded-xl font-black uppercase tracking-widest text-xs ${activeTab === 'products' ? 'bg-red-600' : 'bg-zinc-900'}`}
          >
            Product Management
          </button>
          <button 
            onClick={() => setActiveTab('orders')}
            className={`px-6 py-3 rounded-xl font-black uppercase tracking-widest text-xs ${activeTab === 'orders' ? 'bg-red-600' : 'bg-zinc-900'}`}
          >
            Recent Orders
          </button>
        </div>

        {activeTab === 'products' ? (
          <div className="bg-zinc-900 p-8 rounded-3xl border border-white/5">
            <h2 className="text-xl font-black uppercase mb-6">Bulk Upload (CSV)</h2>
            <p className="text-zinc-500 text-sm mb-4">Format: name, brand, category(Shoes/Caps), price, condition, image_url, description</p>
            <input 
              type="file" 
              accept=".csv" 
              onChange={handleFileUpload}
              className="block w-full text-sm text-zinc-500 file:mr-4 file:py-3 file:px-6 file:rounded-xl file:border-0 file:text-sm file:font-black file:bg-red-600 file:text-white hover:file:bg-red-700 cursor-pointer"
            />
            {loading && <p className="mt-4 text-red-500 animate-pulse font-bold">Uploading products...</p>}
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map(order => (
              <div key={order.id} className="bg-zinc-900 p-6 rounded-2xl border border-white/5 flex flex-col md:flex-row justify-between gap-4">
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="bg-blue-600 text-[10px] font-black px-2 py-1 rounded uppercase">{order.status}</span>
                    <span className="text-zinc-500 text-xs font-bold">{new Date(order.created_at).toLocaleDateString()}</span>
                  </div>
                  <h3 className="font-black text-lg">{order.product_name}</h3>
                  <p className="text-zinc-400 font-bold">{order.customer_name} — {order.phone}</p>
                  <p className="text-zinc-500 text-sm">{order.address}, {order.city}</p>
                </div>
                <div className="flex items-center">
                  <a 
                    href={`https://wa.me/${order.phone.replace(/\D/g,'')}`} 
                    target="_blank"
                    className="bg-green-600 px-4 py-2 rounded-lg font-black text-xs uppercase"
                  >
                    Send Video
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
