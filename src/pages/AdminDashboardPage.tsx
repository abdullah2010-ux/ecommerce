import React, { useState, useEffect } from 'react';
import {
  Plus,
  Trash2,
  Edit3,
  Image as ImageIcon,
  Upload,
  X,
  Check,
  ShieldCheck,
  AlertCircle,
  RefreshCw,
  ArrowLeft,
  Star,
  Layers,
  Palette,
  CheckCircle2,
  Box
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { Product, ProductCategory, ProductColor } from '../types';

interface AdminDashboardPageProps {
  onNavigate: (path: string) => void;
}

const CATEGORIES: ProductCategory[] = [
  'women',
  'men',
  'accessories',
  'fragrances',
  'suits',
  'shirts',
  'trousers',
  'shoes',
  'qamees',
];

export const SUBCATEGORIES: Record<ProductCategory, { id: string; label: string }[]> = {
  women: [
    { id: '2-piece', label: 'Unstitched 2-Piece' },
    { id: '3-piece', label: 'Unstitched 3-Piece' },
    { id: 'ready-to-wear', label: 'Ready to Wear / Pret' },
    { id: 'couture-abayas', label: 'Couture & Abayas' },
  ],
  men: [
    { id: 'wash-and-wear', label: 'Wash & Wear' },
    { id: 'cotton-unstitched', label: 'Cotton Unstitched' },
    { id: 'kurta-suits', label: 'Kurta Suits' },
    { id: 'waistcoats', label: 'Waistcoats & Jackets' },
  ],
  accessories: [
    { id: 'belts-wallets', label: 'Belts & Leather Goods' },
    { id: 'cufflinks-pins', label: 'Cufflinks & Tie Pins' },
    { id: 'shawls-scarves', label: 'Wool Shawls & Scarves' },
    { id: 'eyewear', label: 'Eyewear & Sunglasses' },
  ],
  fragrances: [
    { id: 'eau-de-parfum', label: 'Eau de Parfum' },
    { id: 'attar-oils', label: 'Concentrated Attar & Oils' },
    { id: 'body-mists', label: 'Body Mists & Sprays' },
  ],
  suits: [
    { id: 'tuxedos', label: 'Tuxedos & Dinner Suits' },
    { id: 'business-suits', label: 'Two-Piece Business Suits' },
    { id: 'three-piece', label: 'Three-Piece Executive Suits' },
  ],
  shirts: [
    { id: 'formal-dress', label: 'Formal Dress Shirts' },
    { id: 'casual-button-down', label: 'Casual Button-Downs' },
    { id: 'linen-shirts', label: 'Linen & Breathable Shirts' },
  ],
  trousers: [
    { id: 'dress-chinos', label: 'Dress Chinos' },
    { id: 'formal-slacks', label: 'Formal Pleated Slacks' },
    { id: 'tailored-denim', label: 'Tailored Luxury Denim' },
  ],
  shoes: [
    { id: 'oxfords-derbies', label: 'Oxfords & Derbies' },
    { id: 'loafers-monks', label: 'Loafers & Monk Straps' },
    { id: 'khussa-traditional', label: 'Khussa & Peshawari Chappal' },
  ],
  qamees: [
    { id: 'traditional-shalwar', label: 'Shalwar Kameez Suits' },
    { id: 'designer-kurta', label: 'Designer Kurtas' },
    { id: 'festive-embroidered', label: 'Festive Embroidered Kurtas' },
  ],
};

const DEFAULT_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL', 'Custom'];

function mapRowToProduct(row: any): Product {
  return {
    id: String(row.id),
    sequence: row.sequence ?? row.seq ?? 0,
    name: row.name || '',
    category: row.category || 'women',
    subcategory: row.subcategory || row.sub_category || '',
    price: Number(row.price) || 0,
    description: row.description || '',
    details: Array.isArray(row.details)
      ? row.details
      : typeof row.details === 'string'
      ? JSON.parse(row.details)
      : [],
    fabric: row.fabric || '',
    fit: row.fit || '',
    images: Array.isArray(row.images)
      ? row.images
      : typeof row.images === 'string'
      ? JSON.parse(row.images)
      : [],
    sizes: Array.isArray(row.sizes)
      ? row.sizes
      : typeof row.sizes === 'string'
      ? JSON.parse(row.sizes)
      : [],
    colors: Array.isArray(row.colors)
      ? row.colors
      : typeof row.colors === 'string'
      ? JSON.parse(row.colors)
      : [],
    isNew: row.is_new ?? row.isNew ?? false,
    isBestSeller: row.is_bestseller ?? row.is_best_seller ?? row.isBestSeller ?? false,
    rating: row.rating ? Number(row.rating) : 5.0,
    has3DModel: row.has_3d_model ?? row.has3DModel ?? false,
  };
}

export const AdminDashboardPage: React.FC<AdminDashboardPageProps> = ({ onNavigate }) => {
  const { user, isAdmin, loading: authLoading } = useAuth();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [statusMsg, setStatusMsg] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Modal / Form States
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  // Delete modal state
  const [deletingProduct, setDeletingProduct] = useState<Product | null>(null);
  const [deleting, setDeleting] = useState(false);

  // Form Fields State
  const [formName, setFormName] = useState('');
  const [formCategory, setFormCategory] = useState<ProductCategory>('women');
  const [formSubCategory, setFormSubCategory] = useState<string>('2-piece');
  const [formPrice, setFormPrice] = useState<number | ''>('');
  const [formDescription, setFormDescription] = useState('');
  const [formFabric, setFormFabric] = useState('');
  const [formFit, setFormFit] = useState('');
  const [formDetails, setFormDetails] = useState<string[]>(['']);
  const [formSizes, setFormSizes] = useState<string[]>(['S', 'M', 'L']);
  const [formColors, setFormColors] = useState<ProductColor[]>([
    { name: 'Onyx Black', hex: '#111111' },
  ]);
  const [formIsNew, setFormIsNew] = useState(false);
  const [formIsBestSeller, setFormIsBestSeller] = useState(false);
  const [formRating, setFormRating] = useState<number>(5.0);
  const [formHas3DModel, setFormHas3DModel] = useState(false);
  const [formModel3DUrl, setFormModel3DUrl] = useState('');

  // Images state
  const [formExistingImages, setFormExistingImages] = useState<string[]>([]);
  const [selectedFiles, setSelectedFiles] = useState<File[]>([]);
  const [uploadProgress, setUploadProgress] = useState<string | null>(null);

  // New color input temp states
  const [newColorName, setNewColorName] = useState('');
  const [newColorHex, setNewColorHex] = useState('#000000');

  // New detail line temp state
  const [newDetailText, setNewDetailText] = useState('');

  const fetchProducts = async () => {
    setLoading(true);
    setStatusMsg(null);
    if (!isSupabaseConfigured || !supabase) {
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        throw error;
      }

      setProducts((data || []).map(mapRowToProduct));
    } catch (err: any) {
      console.error('Error fetching admin products:', err);
      setStatusMsg({
        type: 'error',
        text: err.message || 'Failed to fetch product catalogue.',
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isAdmin) {
      fetchProducts();
    }
  }, [isAdmin]);

  const handleCategoryChange = (newCat: ProductCategory) => {
    setFormCategory(newCat);
    const availableSubcats = SUBCATEGORIES[newCat] || [];
    if (availableSubcats.length > 0) {
      setFormSubCategory(availableSubcats[0].id);
    } else {
      setFormSubCategory('');
    }
  };

  const openCreateModal = () => {
    setEditingProductId(null);
    setFormName('');
    setFormCategory('women');
    setFormSubCategory('2-piece');
    setFormPrice('');
    setFormDescription('');
    setFormFabric('');
    setFormFit('');
    setFormDetails(['Handcrafted premium finish']);
    setFormSizes(['S', 'M', 'L']);
    setFormColors([{ name: 'Midnight Black', hex: '#121212' }]);
    setFormIsNew(true);
    setFormIsBestSeller(false);
    setFormRating(5.0);
    setFormHas3DModel(false);
    setFormModel3DUrl('');
    setFormExistingImages([]);
    setSelectedFiles([]);
    setUploadProgress(null);
    setIsFormOpen(true);
  };

  const openEditModal = (product: Product) => {
    setEditingProductId(product.id);
    setFormName(product.name);
    setFormCategory(product.category);
    const availableSubcats = SUBCATEGORIES[product.category] || [];
    setFormSubCategory(
      product.subcategory || (availableSubcats.length > 0 ? availableSubcats[0].id : '')
    );
    setFormPrice(product.price);
    setFormDescription(product.description || '');
    setFormFabric(product.fabric || '');
    setFormFit(product.fit || '');
    setFormDetails(product.details && product.details.length > 0 ? product.details : ['']);
    setFormSizes(product.sizes && product.sizes.length > 0 ? product.sizes : ['S', 'M', 'L']);
    setFormColors(
      product.colors && product.colors.length > 0
        ? product.colors
        : [{ name: 'Default', hex: '#000000' }]
    );
    setFormIsNew(product.isNew ?? false);
    setFormIsBestSeller(product.isBestSeller ?? false);
    setFormRating(product.rating ?? 5.0);
    setFormHas3DModel(product.has3DModel ?? false);
    setFormModel3DUrl('');
    setFormExistingImages(product.images || []);
    setSelectedFiles([]);
    setUploadProgress(null);
    setIsFormOpen(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const filesArr = Array.from(e.target.files);
      setSelectedFiles((prev) => [...prev, ...filesArr]);
    }
  };

  const removeSelectedFile = (index: number) => {
    setSelectedFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const removeExistingImage = (index: number) => {
    setFormExistingImages((prev) => prev.filter((_, i) => i !== index));
  };

  const toggleSize = (size: string) => {
    if (formSizes.includes(size)) {
      setFormSizes((prev) => prev.filter((s) => s !== size));
    } else {
      setFormSizes((prev) => [...prev, size]);
    }
  };

  const addColor = () => {
    if (!newColorName.trim()) return;
    setFormColors((prev) => [...prev, { name: newColorName.trim(), hex: newColorHex }]);
    setNewColorName('');
  };

  const removeColor = (index: number) => {
    setFormColors((prev) => prev.filter((_, i) => i !== index));
  };

  const addDetailLine = () => {
    if (!newDetailText.trim()) return;
    setFormDetails((prev) => [...prev, newDetailText.trim()]);
    setNewDetailText('');
  };

  const removeDetailLine = (index: number) => {
    setFormDetails((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSupabaseConfigured || !supabase) {
      setStatusMsg({ type: 'error', text: 'Supabase client is not configured.' });
      return;
    }

    if (!formName.trim()) {
      setStatusMsg({ type: 'error', text: 'Product name is required.' });
      return;
    }

    setSaving(true);
    setStatusMsg(null);

    const productId = editingProductId || `prod_${Date.now()}_${Math.random().toString(36).substring(2, 7)}`;
    let uploadedImageUrls: string[] = [];

    // 1. Handle file uploads
    if (selectedFiles.length > 0) {
      setUploadProgress(`Uploading ${selectedFiles.length} image(s)...`);
      for (let i = 0; i < selectedFiles.length; i++) {
        const file = selectedFiles[i];
        const cleanFileName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
        const storagePath = `products/${formCategory}/${productId}/${Date.now()}_${cleanFileName}`;

        try {
          const { error: uploadErr } = await supabase.storage
            .from('products')
            .upload(storagePath, file, { upsert: true });

          if (uploadErr) {
            console.warn('Storage upload note:', uploadErr.message);
            // If storage bucket isn't created or configured, create object URL fallback or log warning
          }

          const { data: publicUrlData } = supabase.storage
            .from('products')
            .getPublicUrl(storagePath);

          if (publicUrlData?.publicUrl) {
            uploadedImageUrls.push(publicUrlData.publicUrl);
          }
        } catch (uploadException: any) {
          console.warn('Upload warning:', uploadException.message);
        }
      }
    }

    const finalImages = [...formExistingImages, ...uploadedImageUrls];
    // Fallback if no images are present at all
    if (finalImages.length === 0) {
      finalImages.push(
        'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?auto=format&fit=crop&w=800&q=80'
      );
    }

    const payload = {
      id: productId,
      name: formName.trim(),
      category: formCategory,
      subcategory: formSubCategory,
      sub_category: formSubCategory,
      price: Number(formPrice) || 0,
      description: formDescription.trim(),
      details: formDetails.filter((d) => d.trim().length > 0),
      fabric: formFabric.trim(),
      fit: formFit.trim(),
      sizes: formSizes,
      colors: formColors,
      images: finalImages,
      is_new: formIsNew,
      is_bestseller: formIsBestSeller,
      rating: Number(formRating) || 5.0,
      has_3d_model: formHas3DModel,
    };

    try {
      if (editingProductId) {
        const { error } = await supabase
          .from('products')
          .update(payload)
          .eq('id', editingProductId);

        if (error) throw error;
        setStatusMsg({ type: 'success', text: `Product "${formName}" updated successfully!` });
      } else {
        const { error } = await supabase.from('products').insert([payload]);

        if (error) throw error;
        setStatusMsg({ type: 'success', text: `Product "${formName}" created successfully!` });
      }

      setIsFormOpen(false);
      await fetchProducts();
    } catch (err: any) {
      console.error('Save product error:', err);
      let errText = err.message || 'Failed to save product.';
      if (
        errText.includes('permission') ||
        errText.includes('policy') ||
        errText.includes('row-level security') ||
        err.code === '42501'
      ) {
        errText = "You don't have permission to modify products. Ensure your account role is set to 'admin' in Supabase profiles.";
      }
      setStatusMsg({ type: 'error', text: errText });
    } finally {
      setSaving(false);
      setUploadProgress(null);
    }
  };

  const handleDeleteProduct = async () => {
    if (!deletingProduct || !supabase) return;
    setDeleting(true);
    setStatusMsg(null);

    try {
      // 1. Attempt listing and removing files from storage
      try {
        const folderPath = `products/${deletingProduct.category}/${deletingProduct.id}`;
        const { data: fileList } = await supabase.storage.from('products').list(folderPath);
        if (fileList && fileList.length > 0) {
          const filesToRemove = fileList.map((f) => `${folderPath}/${f.name}`);
          await supabase.storage.from('products').remove(filesToRemove);
        }
      } catch (storageErr) {
        console.warn('Storage delete warning:', storageErr);
      }

      // 2. Delete database row
      const { error } = await supabase
        .from('products')
        .delete()
        .eq('id', deletingProduct.id);

      if (error) throw error;

      setStatusMsg({
        type: 'success',
        text: `Product "${deletingProduct.name}" deleted successfully.`,
      });
      setDeletingProduct(null);
      await fetchProducts();
    } catch (err: any) {
      console.error('Delete product error:', err);
      let errText = err.message || 'Failed to delete product.';
      if (
        errText.includes('permission') ||
        errText.includes('policy') ||
        errText.includes('row-level security') ||
        err.code === '42501'
      ) {
        errText = "You don't have permission to delete products. Ensure your account role is set to 'admin' in Supabase profiles.";
      }
      setStatusMsg({ type: 'error', text: errText });
    } finally {
      setDeleting(false);
    }
  };

  // 1. Auth Guard Checks
  if (authLoading) {
    return (
      <div className="pt-32 pb-24 max-w-7xl mx-auto px-4 text-center">
        <RefreshCw size={32} className="animate-spin text-neutral-400 mx-auto mb-4" />
        <p className="text-sm font-medium text-neutral-600">Verifying administrator credentials...</p>
      </div>
    );
  }

  if (!user || !isAdmin) {
    return (
      <div className="pt-32 pb-24 max-w-3xl mx-auto px-4 text-center">
        <div className="p-8 bg-white border border-rose-200 rounded-2xl shadow-sm space-y-4">
          <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center mx-auto">
            <AlertCircle size={24} />
          </div>
          <h2 className="text-xl font-bold text-black tracking-tight">Access Restricted</h2>
          <p className="text-sm text-neutral-600 max-w-md mx-auto">
            You are logged in as <span className="font-semibold text-black">{user?.email || 'Guest'}</span>, but your account does not have administrator privileges.
          </p>
          <div className="pt-4 flex items-center justify-center gap-3">
            <button
              onClick={() => onNavigate('/')}
              className="px-5 py-2.5 bg-black text-white rounded-full text-xs font-semibold uppercase tracking-wider hover:bg-neutral-800 transition-colors flex items-center gap-2"
            >
              <ArrowLeft size={16} />
              Return Home
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-neutral-200">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-neutral-500 mb-1">
            <ShieldCheck size={16} className="text-emerald-600" />
            <span>Atelier Management System</span>
          </div>
          <h1 className="text-3xl font-serif text-black tracking-tight">Admin Dashboard</h1>
          <p className="text-xs text-neutral-600 mt-1">
            Manage catalogue items, inventory attributes, and upload product imagery directly to Supabase.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={fetchProducts}
            disabled={loading}
            className="p-2.5 bg-neutral-100 text-black hover:bg-neutral-200 rounded-full transition-colors"
            title="Refresh Catalogue"
          >
            <RefreshCw size={16} className={loading ? 'animate-spin' : ''} />
          </button>
          <button
            onClick={openCreateModal}
            className="px-5 py-2.5 bg-black text-white hover:bg-neutral-800 rounded-full text-xs font-semibold uppercase tracking-widest transition-all shadow-sm flex items-center gap-2"
          >
            <Plus size={16} />
            <span>Add New Product</span>
          </button>
        </div>
      </div>

      {/* Status Banners */}
      {statusMsg && (
        <div
          className={`p-4 rounded-xl text-xs font-medium flex items-center justify-between border ${
            statusMsg.type === 'success'
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-rose-50 border-rose-200 text-rose-800'
          }`}
        >
          <div className="flex items-center gap-2">
            {statusMsg.type === 'success' ? <CheckCircle2 size={16} /> : <AlertCircle size={16} />}
            <span>{statusMsg.text}</span>
          </div>
          <button onClick={() => setStatusMsg(null)} className="hover:opacity-70">
            <X size={14} />
          </button>
        </div>
      )}

      {/* Catalogue Stats Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 bg-white border border-neutral-200 rounded-xl">
          <p className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">Total Products</p>
          <p className="text-2xl font-serif text-black mt-1">{products.length}</p>
        </div>
        <div className="p-4 bg-white border border-neutral-200 rounded-xl">
          <p className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">New Arrivals</p>
          <p className="text-2xl font-serif text-black mt-1">
            {products.filter((p) => p.isNew).length}
          </p>
        </div>
        <div className="p-4 bg-white border border-neutral-200 rounded-xl">
          <p className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">Bestsellers</p>
          <p className="text-2xl font-serif text-black mt-1">
            {products.filter((p) => p.isBestSeller).length}
          </p>
        </div>
        <div className="p-4 bg-white border border-neutral-200 rounded-xl">
          <p className="text-[10px] font-semibold text-neutral-500 uppercase tracking-wider">Categories</p>
          <p className="text-2xl font-serif text-black mt-1">
            {new Set(products.map((p) => p.category)).size}
          </p>
        </div>
      </div>

      {/* Products Table View */}
      <div className="bg-white border border-neutral-200 rounded-2xl overflow-hidden shadow-xs">
        <div className="px-6 py-4 border-b border-neutral-200 flex items-center justify-between">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-black">Product Inventory</h2>
          <span className="text-xs text-neutral-500">{products.length} items listed</span>
        </div>

        {loading ? (
          <div className="p-12 text-center text-neutral-500 space-y-3">
            <RefreshCw size={24} className="animate-spin mx-auto text-neutral-400" />
            <p className="text-xs uppercase tracking-wider">Loading product records...</p>
          </div>
        ) : products.length === 0 ? (
          <div className="p-12 text-center text-neutral-500 space-y-3">
            <Box size={32} className="mx-auto text-neutral-300" />
            <p className="text-sm text-black font-semibold">No products found in database</p>
            <p className="text-xs text-neutral-500 max-w-xs mx-auto">
              Click "Add New Product" above to create your first item in the Supabase catalogue.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-neutral-50 border-b border-neutral-200 text-[10px] font-semibold uppercase tracking-wider text-neutral-500">
                  <th className="py-3.5 px-6">Garment</th>
                  <th className="py-3.5 px-4">Category</th>
                  <th className="py-3.5 px-4">Price</th>
                  <th className="py-3.5 px-4">Badges</th>
                  <th className="py-3.5 px-4">Rating</th>
                  <th className="py-3.5 px-6 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-neutral-100 text-xs">
                {products.map((p) => (
                  <tr key={p.id} className="hover:bg-neutral-50/80 transition-colors">
                    {/* Item & Thumbnail */}
                    <td className="py-3.5 px-6">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-14 bg-neutral-100 rounded-lg overflow-hidden shrink-0 border border-neutral-200">
                          {p.images && p.images[0] ? (
                            <img
                              src={p.images[0]}
                              alt={p.name}
                              className="w-full h-full object-cover"
                            />
                          ) : (
                            <div className="w-full h-full flex items-center justify-center text-neutral-300">
                              <ImageIcon size={18} />
                            </div>
                          )}
                        </div>
                        <div>
                          <p className="font-semibold text-black">{p.name}</p>
                          <p className="text-[10px] text-neutral-400 uppercase tracking-widest mt-0.5">
                            ID: {p.id.length > 18 ? p.id.substring(0, 18) + '...' : p.id}
                          </p>
                        </div>
                      </div>
                    </td>

                    {/* Category & Subcategory */}
                    <td className="py-3.5 px-4">
                      <div className="flex flex-col gap-1 items-start">
                        <span className="px-2.5 py-0.5 bg-neutral-100 text-neutral-800 rounded-full text-[10px] font-semibold uppercase tracking-wider">
                          {p.category}
                        </span>
                        {p.subcategory && (
                          <span className="px-2.5 py-0.5 bg-neutral-50 text-neutral-600 border border-neutral-200 rounded-full text-[9px] font-medium">
                            {SUBCATEGORIES[p.category]?.find((s) => s.id === p.subcategory)?.label || p.subcategory}
                          </span>
                        )}
                      </div>
                    </td>

                    {/* Price */}
                    <td className="py-3.5 px-4 font-semibold text-black">
                      ${Number(p.price).toFixed(2)}
                    </td>

                    {/* Badges */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1.5 flex-wrap">
                        {p.isNew && (
                          <span className="px-2 py-0.5 bg-black text-white text-[9px] font-semibold uppercase tracking-widest rounded-xs">
                            NEW
                          </span>
                        )}
                        {p.isBestSeller && (
                          <span className="px-2 py-0.5 bg-amber-100 text-amber-900 border border-amber-300 text-[9px] font-semibold uppercase tracking-widest rounded-xs">
                            BESTSELLER
                          </span>
                        )}
                        {!p.isNew && !p.isBestSeller && (
                          <span className="text-neutral-400 text-[10px]">—</span>
                        )}
                      </div>
                    </td>

                    {/* Rating */}
                    <td className="py-3.5 px-4">
                      <div className="flex items-center gap-1 text-amber-600 font-semibold text-xs">
                        <Star size={12} className="fill-amber-400 text-amber-400" />
                        <span>{p.rating ? p.rating.toFixed(1) : '5.0'}</span>
                      </div>
                    </td>

                    {/* Actions */}
                    <td className="py-3.5 px-6 text-right">
                      <div className="flex items-center justify-end gap-2">
                        <button
                          onClick={() => openEditModal(p)}
                          className="p-2 text-neutral-700 hover:text-black hover:bg-neutral-100 rounded-lg transition-colors"
                          title="Edit Product"
                        >
                          <Edit3 size={16} />
                        </button>
                        <button
                          onClick={() => setDeletingProduct(p)}
                          className="p-2 text-rose-600 hover:text-rose-800 hover:bg-rose-50 rounded-lg transition-colors"
                          title="Delete Product"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Add / Edit Product Modal */}
      {isFormOpen && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-neutral-200 my-8">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white z-10 px-6 py-4 border-b border-neutral-200 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-serif text-black font-semibold">
                  {editingProductId ? 'Edit Product' : 'Add New Product'}
                </h3>
                <p className="text-xs text-neutral-500">
                  Fill in garment specifications and upload photography.
                </p>
              </div>
              <button
                onClick={() => setIsFormOpen(false)}
                className="p-2 text-neutral-400 hover:text-black rounded-full transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Modal Form Body */}
            <form onSubmit={handleSaveProduct} className="p-6 space-y-6">
              {/* Product Name, Category & Subcategory */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
                    Garment Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={formName}
                    onChange={(e) => setFormName(e.target.value)}
                    placeholder="e.g. DHR Classic Navy Tuxedo"
                    className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded-lg text-xs text-black focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
                    Category *
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => handleCategoryChange(e.target.value as ProductCategory)}
                    className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded-lg text-xs text-black focus:outline-none focus:border-black uppercase font-medium"
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
                    Subcategory *
                  </label>
                  <select
                    value={formSubCategory}
                    onChange={(e) => setFormSubCategory(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded-lg text-xs text-black focus:outline-none focus:border-black font-medium"
                  >
                    {(SUBCATEGORIES[formCategory] || []).map((sub) => (
                      <option key={sub.id} value={sub.id}>
                        {sub.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Price & Rating */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
                    Price (USD $) *
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    min="0"
                    required
                    value={formPrice}
                    onChange={(e) => setFormPrice(e.target.value ? Number(e.target.value) : '')}
                    placeholder="299.00"
                    className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded-lg text-xs text-black focus:outline-none focus:border-black font-mono"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
                    Rating (0.0 to 5.0)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min="0"
                    max="5"
                    value={formRating}
                    onChange={(e) => setFormRating(Number(e.target.value))}
                    className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded-lg text-xs text-black focus:outline-none focus:border-black font-mono"
                  />
                </div>
              </div>

              {/* Description */}
              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={formDescription}
                  onChange={(e) => setFormDescription(e.target.value)}
                  placeholder="Crafted from pure Italian wool with hand-finished lapels..."
                  className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded-lg text-xs text-black focus:outline-none focus:border-black"
                />
              </div>

              {/* Fabric & Fit */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
                    Fabric Specification
                  </label>
                  <input
                    type="text"
                    value={formFabric}
                    onChange={(e) => setFormFabric(e.target.value)}
                    placeholder="100% Super 130s Merino Wool"
                    className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded-lg text-xs text-black focus:outline-none focus:border-black"
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
                    Silhouette & Fit
                  </label>
                  <input
                    type="text"
                    value={formFit}
                    onChange={(e) => setFormFit(e.target.value)}
                    placeholder="Tailored Slim Fit"
                    className="w-full px-3.5 py-2.5 bg-neutral-50 border border-neutral-300 rounded-lg text-xs text-black focus:outline-none focus:border-black"
                  />
                </div>
              </div>

              {/* Product Details (Dynamic List) */}
              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
                  Craftsmanship Bullet Points
                </label>
                <div className="space-y-2">
                  {formDetails.map((detail, idx) => (
                    <div key={idx} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={detail}
                        onChange={(e) => {
                          const updated = [...formDetails];
                          updated[idx] = e.target.value;
                          setFormDetails(updated);
                        }}
                        placeholder="Detail feature..."
                        className="flex-1 px-3 py-2 bg-neutral-50 border border-neutral-300 rounded-lg text-xs text-black focus:outline-none focus:border-black"
                      />
                      <button
                        type="button"
                        onClick={() => removeDetailLine(idx)}
                        className="p-2 text-rose-500 hover:text-rose-700"
                      >
                        <X size={14} />
                      </button>
                    </div>
                  ))}
                  <div className="flex items-center gap-2 pt-1">
                    <input
                      type="text"
                      value={newDetailText}
                      onChange={(e) => setNewDetailText(e.target.value)}
                      placeholder="Add new detail line..."
                      className="flex-1 px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-lg text-xs text-black focus:outline-none focus:border-black"
                    />
                    <button
                      type="button"
                      onClick={addDetailLine}
                      className="px-3 py-2 bg-neutral-100 hover:bg-neutral-200 text-black rounded-lg text-xs font-semibold uppercase tracking-wider"
                    >
                      Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Available Sizes Selection */}
              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
                  Available Sizes
                </label>
                <div className="flex flex-wrap gap-2">
                  {DEFAULT_SIZES.map((sz) => {
                    const isSelected = formSizes.includes(sz);
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => toggleSize(sz)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                          isSelected
                            ? 'bg-black text-white'
                            : 'bg-neutral-100 text-neutral-700 hover:bg-neutral-200'
                        }`}
                      >
                        {sz}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Colors Palette (Dynamic) */}
              <div>
                <label className="block text-[10px] font-semibold uppercase tracking-wider text-neutral-700 mb-1.5">
                  Color Variants
                </label>
                <div className="flex flex-wrap gap-2 mb-3">
                  {formColors.map((col, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-2 px-3 py-1.5 bg-neutral-100 rounded-lg text-xs font-medium border border-neutral-200"
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-black/20 shrink-0"
                        style={{ backgroundColor: col.hex }}
                      />
                      <span className="text-black">{col.name}</span>
                      <button
                        type="button"
                        onClick={() => removeColor(idx)}
                        className="text-neutral-400 hover:text-rose-600 ml-1"
                      >
                        <X size={12} />
                      </button>
                    </div>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="color"
                    value={newColorHex}
                    onChange={(e) => setNewColorHex(e.target.value)}
                    className="w-9 h-9 p-0 border-0 bg-transparent cursor-pointer rounded-lg overflow-hidden shrink-0"
                  />
                  <input
                    type="text"
                    value={newColorName}
                    onChange={(e) => setNewColorName(e.target.value)}
                    placeholder="Color Name (e.g. Royal Cream)"
                    className="flex-1 px-3 py-2 bg-neutral-50 border border-neutral-200 rounded-lg text-xs text-black focus:outline-none focus:border-black"
                  />
                  <button
                    type="button"
                    onClick={addColor}
                    className="px-3.5 py-2 bg-neutral-100 hover:bg-neutral-200 text-black text-xs font-semibold uppercase tracking-wider rounded-lg"
                  >
                    Add Color
                  </button>
                </div>
              </div>

              {/* Checkboxes: is_new, is_bestseller */}
              <div className="pt-2 border-t border-neutral-200 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formIsNew}
                    onChange={(e) => setFormIsNew(e.target.checked)}
                    className="w-4 h-4 rounded-xs border-neutral-300 text-black focus:ring-black"
                  />
                  <span className="text-xs font-medium text-black">Flag as New Arrival</span>
                </label>

                <label className="flex items-center gap-2.5 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formIsBestSeller}
                    onChange={(e) => setFormIsBestSeller(e.target.checked)}
                    className="w-4 h-4 rounded-xs border-neutral-300 text-black focus:ring-black"
                  />
                  <span className="text-xs font-medium text-black">Flag as Bestseller</span>
                </label>
              </div>

              {/* Image Upload Section */}
              <div className="pt-4 border-t border-neutral-200 space-y-3">
                <label className="block text-[10px] font-semibold uppercase tracking-wider text-neutral-700">
                  Product Photography & Storage
                </label>

                {/* Existing Images */}
                {formExistingImages.length > 0 && (
                  <div>
                    <p className="text-[10px] text-neutral-500 uppercase tracking-wider mb-2">
                      Current Images ({formExistingImages.length}):
                    </p>
                    <div className="flex flex-wrap gap-3">
                      {formExistingImages.map((imgUrl, idx) => (
                        <div key={idx} className="relative w-20 h-24 bg-neutral-100 rounded-lg overflow-hidden border border-neutral-200 group">
                          <img src={imgUrl} alt="Garment preview" className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() => removeExistingImage(idx)}
                            className="absolute top-1 right-1 p-1 bg-black/70 text-white rounded-full hover:bg-rose-600 transition-colors"
                          >
                            <X size={12} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Upload New File Input */}
                <div className="border-2 border-dashed border-neutral-300 hover:border-black rounded-xl p-4 text-center bg-neutral-50/50 transition-colors">
                  <Upload size={20} className="mx-auto text-neutral-400 mb-1" />
                  <p className="text-xs text-neutral-700 font-medium">Upload new garment images</p>
                  <p className="text-[10px] text-neutral-400 mt-0.5">JPG, PNG, or WEBP files supported</p>
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleFileChange}
                    className="hidden"
                    id="admin-file-upload"
                  />
                  <label
                    htmlFor="admin-file-upload"
                    className="mt-3 inline-block px-4 py-1.5 bg-black text-white rounded-full text-xs font-semibold uppercase tracking-wider cursor-pointer hover:bg-neutral-800 transition-colors"
                  >
                    Select Files
                  </label>
                </div>

                {/* Selected Files List */}
                {selectedFiles.length > 0 && (
                  <div className="space-y-1">
                    <p className="text-[10px] text-neutral-500 uppercase tracking-wider">
                      Selected for upload ({selectedFiles.length}):
                    </p>
                    <div className="space-y-1">
                      {selectedFiles.map((file, idx) => (
                        <div key={idx} className="flex items-center justify-between p-2 bg-neutral-100 rounded-lg text-xs">
                          <span className="truncate max-w-xs font-medium text-black">{file.name}</span>
                          <button
                            type="button"
                            onClick={() => removeSelectedFile(idx)}
                            className="text-neutral-400 hover:text-rose-600"
                          >
                            <X size={14} />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {uploadProgress && (
                  <p className="text-xs text-amber-700 font-semibold animate-pulse">{uploadProgress}</p>
                )}
              </div>

              {/* Form Action Footer */}
              <div className="sticky bottom-0 bg-white pt-4 border-t border-neutral-200 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setIsFormOpen(false)}
                  className="px-5 py-2.5 bg-neutral-100 text-black hover:bg-neutral-200 rounded-full text-xs font-semibold uppercase tracking-wider"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saving}
                  className="px-6 py-2.5 bg-black text-white hover:bg-neutral-800 rounded-full text-xs font-semibold uppercase tracking-widest flex items-center gap-2 shadow-sm"
                >
                  {saving ? (
                    <>
                      <RefreshCw size={14} className="animate-spin" />
                      <span>Saving...</span>
                    </>
                  ) : (
                    <span>{editingProductId ? 'Update Product' : 'Create Product'}</span>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deletingProduct && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 space-y-4 border border-neutral-200 shadow-xl">
            <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-full flex items-center justify-center mx-auto">
              <Trash2 size={24} />
            </div>
            <div className="text-center">
              <h3 className="text-lg font-serif text-black font-semibold">Delete Product?</h3>
              <p className="text-xs text-neutral-600 mt-2">
                Are you sure you want to permanently remove <span className="font-semibold text-black">"{deletingProduct.name}"</span> and its associated images from the catalogue? This action cannot be undone.
              </p>
            </div>

            <div className="flex items-center justify-center gap-3 pt-2">
              <button
                onClick={() => setDeletingProduct(null)}
                disabled={deleting}
                className="px-5 py-2.5 bg-neutral-100 text-black hover:bg-neutral-200 rounded-full text-xs font-semibold uppercase tracking-wider"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteProduct}
                disabled={deleting}
                className="px-5 py-2.5 bg-rose-600 text-white hover:bg-rose-700 rounded-full text-xs font-semibold uppercase tracking-wider flex items-center gap-2"
              >
                {deleting ? (
                  <>
                    <RefreshCw size={14} className="animate-spin" />
                    <span>Deleting...</span>
                  </>
                ) : (
                  <span>Yes, Delete</span>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
