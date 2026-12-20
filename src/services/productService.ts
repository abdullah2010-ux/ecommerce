import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { Product, LookbookItem } from '../types';
import { PRODUCTS, LOOKBOOK_ITEMS } from '../data/products';

function mapRowToProduct(row: any): Product {
  return {
    id: String(row.id),
    sequence: row.sequence ?? row.seq ?? 0,
    name: row.name || 'Untitled Garment',
    category: row.category || 'women',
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

export async function getProducts(): Promise<Product[]> {
  if (!isSupabaseConfigured || !supabase) {
    return PRODUCTS;
  }

  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .order('sequence', { ascending: true });

    if (error || !data || data.length === 0) {
      if (error) console.warn('Supabase products fetch warning:', error.message);
      return PRODUCTS;
    }

    return data.map(mapRowToProduct);
  } catch (err) {
    console.warn('Supabase products connection error, falling back to local dataset:', err);
    return PRODUCTS;
  }
}

export async function getProductById(id: string): Promise<Product | undefined> {
  if (!isSupabaseConfigured || !supabase) {
    return PRODUCTS.find((p) => p.id === id);
  }

  try {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .maybeSingle();

    if (error || !data) {
      return PRODUCTS.find((p) => p.id === id);
    }

    return mapRowToProduct(data);
  } catch (err) {
    return PRODUCTS.find((p) => p.id === id);
  }
}

export async function getLookbookItems(): Promise<LookbookItem[]> {
  if (!isSupabaseConfigured || !supabase) {
    return LOOKBOOK_ITEMS;
  }

  try {
    const { data: lookbooksData, error: lookbooksError } = await supabase
      .from('lookbooks')
      .select('*');

    if (lookbooksError || !lookbooksData || lookbooksData.length === 0) {
      return LOOKBOOK_ITEMS;
    }

    const { data: taggedData } = await supabase
      .from('lookbook_tagged_products')
      .select('*');

    const taggedMap: Record<string, string[]> = {};
    if (taggedData) {
      taggedData.forEach((row: any) => {
        const lbId = String(row.lookbook_id);
        const pId = String(row.product_id);
        if (!taggedMap[lbId]) {
          taggedMap[lbId] = [];
        }
        taggedMap[lbId].push(pId);
      });
    }

    return lookbooksData.map((row: any) => {
      const id = String(row.id);
      return {
        id,
        title: row.title || '',
        subtitle: row.subtitle || '',
        image: row.image || '',
        taggedProductIds: taggedMap[id] || [],
      };
    });
  } catch (err) {
    return LOOKBOOK_ITEMS;
  }
}

export async function seedSupabaseDatabase(): Promise<{ success: boolean; message: string }> {
  if (!isSupabaseConfigured || !supabase) {
    return {
      success: false,
      message: 'Supabase environment variables (VITE_SUPABASE_URL, VITE_SUPABASE_ANON_KEY) are not set.',
    };
  }

  try {
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) {
      return {
        success: false,
        message: 'You must be signed in as an admin to seed the database.',
      };
    }

    const productsToInsert = PRODUCTS.map((p) => ({
      id: p.id,
      sequence: p.sequence ?? 0,
      name: p.name,
      category: p.category,
      price: p.price,
      description: p.description,
      details: p.details,
      fabric: p.fabric,
      fit: p.fit,
      images: p.images,
      sizes: p.sizes,
      colors: p.colors,
      is_new: p.isNew ?? false,
      is_bestseller: p.isBestSeller ?? false,
      rating: p.rating ?? 5.0,
      has_3d_model: p.has3DModel ?? false,
    }));

    const { error: prodError } = await supabase.from('products').upsert(productsToInsert);
    if (prodError) throw prodError;

    const lookbooksToInsert = LOOKBOOK_ITEMS.map((l) => ({
      id: l.id,
      title: l.title,
      subtitle: l.subtitle,
      image: l.image,
    }));

    const { error: lookError } = await supabase.from('lookbooks').upsert(lookbooksToInsert);
    if (lookError) throw lookError;

    const taggedPairs: { lookbook_id: string; product_id: string }[] = [];
    LOOKBOOK_ITEMS.forEach((l) => {
      if (Array.isArray(l.taggedProductIds)) {
        l.taggedProductIds.forEach((pId) => {
          taggedPairs.push({ lookbook_id: l.id, product_id: pId });
        });
      }
    });

    if (taggedPairs.length > 0) {
      const { error: tagError } = await supabase
        .from('lookbook_tagged_products')
        .upsert(taggedPairs);
      if (tagError) console.warn('Lookbook tagged products seed warning:', tagError.message);
    }

    return {
      success: true,
      message: `Successfully seeded ${PRODUCTS.length} products and ${LOOKBOOK_ITEMS.length} lookbook items to Supabase!`,
    };
  } catch (err: any) {
    return {
      success: false,
      message: err.message || 'Failed to seed database.',
    };
  }
}

