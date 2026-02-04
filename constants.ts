
import { Product, Order } from './types';

export const MOCK_PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Highland Coffee',
    price: 12.50,
    producer: 'Don Alberto',
    region: 'Boyacá',
    category: 'Coffee',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCbwLIcYmbBYGjmZWfYUd0VhAiAqwzjym17pqxIZcLUZud9nutACbr2ag955eIvqSThr3-eIljvgFQo4Qt0s1LhafRA9Oy47_0Hik6R8FgCU45d4sYkCtVljUjSx55aIxlEmgDZBEV3RMYUOZZVTNFwniOeBFE_kwNgGcLBD23OPb9FO3uG1s34D3SPODc4mTpd7ggdFkDWTCmnQl6Az-4hPOCvJ1C01AcvFJyLbqXvEP1OQ9Kt1VUORLmNiRMyBGbUM2I8hup_',
    badge: 'Specially Selected',
    sku: 'COF-001',
    stock: 45
  },
  {
    id: '2',
    name: 'Native Potatoes',
    price: 4.50,
    producer: 'Familia Rojas',
    region: 'Cundinamarca',
    category: 'Tubers',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC_1Z5lJd-5PfbdX58_ukn5BjLCh7LB6x5V3ZSzUiPVWNh9EiXJ_NTByveGt19mJ8_r84Ok61Ah-cs2t4i7WevxkHJfbgXlUbJ-jXI-zERPb58mvaXKeu1goBipR12zkJOfvnskghKS_qJbt4tOjAwlMQePW3D3rQTvIq_EuUAQpdtuuJJezjYu3VcRRS6YdVyXsIyR284CMr7e042oTRQy_y9hKZfLPPUWk4RnfQao-b8mh5iT88jeumxr7Vu737NjiHiiRKVl',
    sku: 'TUB-002',
    stock: 120
  },
  {
    id: '3',
    name: 'Fresh Strawberries',
    price: 6.00,
    producer: 'María Silva',
    region: 'Tolima',
    category: 'Fruits',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBdFmN2zg-8Yqjr3Z_up-_wkrJptIKenNyeCbcWOfFzPCHQVZlNXk-MPjesag9npTlOqJ0I6JjmkcEL9F8I7pJVQuFxDPEcMzpDXDMGNIth56Ali_JGWMfioWDZXlqpD8ocJ_UwnYkCCsXrg1oUiraSpdg5bDldBg1ECYnP5GLONYexnmvQkKL1jjcy0Rf4YrL5G5B1ryyGLkmQI-GFtgC9MiRnDQWWMGESiyZWGjYdT20Ua4CJeJwB0k939hVzs2Qh8YrdmLXP',
    badge: 'Limited Harvest',
    sku: 'FRU-003',
    stock: 5
  },
  {
    id: '4',
    name: 'Wildflower Honey',
    price: 8.50,
    producer: 'Cooperativa Páramo',
    region: 'Santander',
    category: 'Artisan',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDiUP4BEBszvXmgBBrSwRjim0EdVUp0cPRBHowrWpNM_Z7z-ok1FXFnpkHPh6GCsLIfl4ux4EVH3aIQrsKRJLz-J9oB93mDXJg2pbjVQ1o_V-BD3EUpitLiTQMZhbpVGiONrdStTeh5HZC6plEoL8y0mkvOD2dl-d5aclH6L1ZTu8RMAEBKQgW4GCKtOxHVrude5lHpP_0iJATS37ZboKz4sm-bEImLM2AZTvG3MJGIV4fP7EpqMw1Ga-oG2gehVpCQ80J9bdxn',
    sku: 'HON-004',
    stock: 32
  }
];

export const MOCK_ORDERS: Order[] = [
  { id: 'VA-1024', customer: 'Maria Alvardo', region: 'Ipiales', date: 'Oct 24, 2023', status: 'delivered', amount: 45.00, items: ['Organic Honey (500g)'] },
  { id: 'VA-1028', customer: 'Juan Rojas', region: 'Pasto', date: 'Oct 23, 2023', status: 'preparing', amount: 120.50, items: ['Hand-picked Coffee Beans'] },
  { id: 'VA-1019', customer: 'Lucia Gomez', region: 'Ipiales', date: 'Oct 23, 2023', status: 'pending', amount: 32.00, items: ['Artisanal Cheese Block'] }
];
