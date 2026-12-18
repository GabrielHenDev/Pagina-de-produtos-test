import { useState, useEffect } from 'react';
import { supabase, supabaseConfigured } from '../lib/supabase';
import { products as staticProducts, categories as staticCategories } from '../data/products';

/**
 * Hook que busca os produtos da tabela `products` no Supabase.
 * Se o Supabase não estiver configurado, usa os dados estáticos locais como fallback imediato.
 */
export function useProducts() {
  const [products,   setProducts]   = useState([]);
  const [categories, setCategories] = useState(['Todos']);
  const [loading,    setLoading]    = useState(true);
  const [error,      setError]      = useState(null);

  useEffect(() => {
    // Sem configuração do Supabase → fallback imediato, sem erro na tela
    if (!supabaseConfigured || !supabase) {
      setProducts(staticProducts);
      setCategories(staticCategories);
      setLoading(false);
      return;
    }

    let cancelled = false;

    async function fetchProducts() {
      setLoading(true);
      setError(null);

      try {
        const { data, error: sbError } = await supabase
          .from('products')
          .select('*')
          .order('id', { ascending: true });

        if (cancelled) return;
        if (sbError) throw sbError;

        // Normaliza campo old_price → oldPrice para manter compatibilidade
        const normalized = (data || []).map((p) => ({
          ...p,
          oldPrice: p.old_price ?? null,
        }));

        setProducts(normalized);

        const unique = ['Todos', ...new Set(normalized.map((p) => p.category))];
        setCategories(unique);
      } catch (err) {
        if (cancelled) return;
        console.error('[useProducts] Erro ao buscar produtos:', err.message);
        setError(err.message);

        // Fallback para dados estáticos
        setProducts(staticProducts);
        setCategories(staticCategories);
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    fetchProducts();
    return () => { cancelled = true; };
  }, []);

  return { products, categories, loading, error };
}
