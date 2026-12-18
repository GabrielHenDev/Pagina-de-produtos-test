# Mudança no banco de dados: Cria a tabela `products` no Supabase/Postgres para armazenar os produtos da loja, com todos os campos usados no front-end. Habilita RLS com política de leitura pública (qualquer pessoa pode ver os produtos) e política de escrita restrita ao service role (apenas o back-end pode inserir/atualizar/deletar). Também insere os 9 produtos iniciais do projeto.

> Proposta pela IA do ViewAI em 2026-12-18, na sessão de edição "criacao".
> **Este SQL não foi executado.** Revise e aplique pelo Lovable (ou no editor SQL do Supabase).

## Como aplicar

1. Revise o SQL abaixo.
2. No Lovable, peça: *"Execute este SQL no banco de dados do projeto"* e cole o bloco **SQL a aplicar**.
3. Confirme que a mudança foi aplicada no banco antes de aceitar o Pull Request com o código.
4. Se algo der errado, use o bloco **Para desfazer**.

## SQL a aplicar

```sql
-- Tabela de produtos
CREATE TABLE IF NOT EXISTS public.products (
  id          BIGSERIAL PRIMARY KEY,
  name        TEXT        NOT NULL,
  category    TEXT        NOT NULL,
  price       NUMERIC(10,2) NOT NULL,
  old_price   NUMERIC(10,2),
  rating      NUMERIC(3,1) NOT NULL DEFAULT 0,
  reviews     INTEGER      NOT NULL DEFAULT 0,
  image       TEXT,
  badge       TEXT,
  description TEXT,
  created_at  TIMESTAMPTZ  NOT NULL DEFAULT NOW()
);

-- Habilitar RLS
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;

-- Política: leitura pública
CREATE POLICY "products_select_public"
  ON public.products
  FOR SELECT
  USING (true);

-- Política: escrita apenas para o service role
CREATE POLICY "products_insert_service"
  ON public.products
  FOR INSERT
  WITH CHECK (auth.role() = 'service_role');

CREATE POLICY "products_update_service"
  ON public.products
  FOR UPDATE
  USING (auth.role() = 'service_role');

CREATE POLICY "products_delete_service"
  ON public.products
  FOR DELETE
  USING (auth.role() = 'service_role');

-- Dados iniciais
INSERT INTO public.products (name, category, price, old_price, rating, reviews, image, badge, description) VALUES
  ('Fone de Ouvido Bluetooth',  'Eletrônicos', 299.90, 399.90, 4.8, 128, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=400&fit=crop', 'Mais Vendido', 'Som imersivo com cancelamento de ruído ativo e 30h de bateria.'),
  ('Smartwatch Pro',             'Eletrônicos', 899.00, 1199.00, 4.6,  95, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400&h=400&fit=crop', 'Novo',         'Monitor cardíaco, GPS integrado e resistência à água 50m.'),
  ('Tênis Casual Moderno',       'Roupas',      189.90, NULL,    4.5, 210, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=400&fit=crop', NULL,           'Conforto e estilo para o dia a dia, solado antiderrapante.'),
  ('Jaqueta Jeans Premium',      'Roupas',      249.90, 320.00,  4.7,  73, 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=400&h=400&fit=crop', 'Oferta',       'Jaqueta jeans de alta qualidade com lavagem especial.'),
  ('Luminária de Mesa LED',      'Casa',        149.90, 189.90,  4.4,  55, 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&h=400&fit=crop', NULL,           'Luz ajustável em temperatura e intensidade, design minimalista.'),
  ('Kit Panelas Antiaderente',   'Casa',        349.00, 499.00,  4.9, 302, 'https://images.unsplash.com/photo-1584990347449-39b2c7f6df3e?w=400&h=400&fit=crop', 'Mais Vendido', 'Kit com 5 panelas antiaderente, alças ergonômicas, livre de PFOA.'),
  ('Bicicleta Mountain Bike',    'Esportes',   1499.00, 1899.00, 4.7,  44, 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=400&fit=crop', 'Oferta',       '21 marchas, freio a disco, quadro de alumínio leve.'),
  ('Garrafa Squeeze 1L',         'Esportes',     59.90, NULL,    4.3, 180, 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&h=400&fit=crop', 'Novo',         'Garrafa esportiva com medidor de consumo e tampa hermética.'),
  ('Câmera Fotográfica DSLR',    'Eletrônicos', 2799.00, 3299.00, 4.9, 67, 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=400&fit=crop', 'Premium',      '24.1 MP, gravação em 4K, Wi-Fi integrado e kit lentes.')
ON CONFLICT DO NOTHING;
```

## Para desfazer

```sql
DROP TABLE IF EXISTS public.products CASCADE;
```
