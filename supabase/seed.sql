insert into public.categories (name) values
  ('Telefon'), ('Bilgisayar'), ('Giyim'), ('Ayakkabı'), ('Ev & Yaşam'), ('Kitap'), ('Spor'), ('Diğer');
insert into public.brands (name) values
  ('Apple'), ('Samsung'), ('Xiaomi'), ('Lenovo'), ('Asus'), ('Nike'), ('Adidas'), ('Zara'), ('Mavi'), ('Diğer');
insert into public.colors (name) values
  ('Siyah'), ('Beyaz'), ('Gri'), ('Kırmızı'), ('Mavi'), ('Yeşil'), ('Sarı'), ('Mor'), ('Pembe'), ('Kahverengi');
insert into public.using_statuses (name) values
  ('Yeni'), ('Az kullanılmış'), ('Kullanılmış'), ('Yıpranmış');

insert into public.products (name, description, category_id, brand, color, status, price, is_offerable, image_url, user_id)
select v.name, v.description, c.id, v.brand, v.color, v.status, v.price, v.is_offerable, v.image_url, null
from (values
  ('iPhone 12 Pro Max', 'Kutulu, faturalı. Ekranda çizik yok.', 'Telefon', 'Apple', 'Gri', 'Az kullanılmış', 18500, true, 'https://picsum.photos/id/160/700/800'),
  ('Galaxy S21', 'Şarj aleti ile birlikte.', 'Telefon', 'Samsung', 'Siyah', 'Kullanılmış', 9500, true, 'https://picsum.photos/id/0/700/800'),
  ('ThinkPad X1 Carbon', '16 GB RAM, 512 GB SSD.', 'Bilgisayar', 'Lenovo', 'Siyah', 'Az kullanılmış', 24000, false, 'https://picsum.photos/id/48/700/800'),
  ('Kot ceket', 'M beden, bir kez giyildi.', 'Giyim', 'Mavi', 'Mavi', 'Yeni', 650, true, 'https://picsum.photos/id/1005/700/800'),
  ('Koşu ayakkabısı', '42 numara.', 'Ayakkabı', 'Nike', 'Beyaz', 'Kullanılmış', 1200, true, 'https://picsum.photos/id/21/700/800'),
  ('Masa lambası', 'Ayarlanabilir kollu.', 'Ev & Yaşam', 'Diğer', 'Sarı', 'Az kullanılmış', 300, false, 'https://picsum.photos/id/1062/700/800')
) as v(name, description, category, brand, color, status, price, is_offerable, image_url)
join public.categories c on c.name = v.category;
