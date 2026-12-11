import { Image } from 'expo-image';
import { SymbolView } from 'expo-symbols';
import { useMemo, useState, type ReactNode } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';

import { BrandMark } from '@/components/brand-mark';
import { Colors } from '@/constants/theme';

const blue = Colors.light.accent;
const blueSoft = Colors.light.accentSoft;
const canvas = '#F0F2F5';
const ink = '#050505';
const muted = '#65676B';
const line = '#CED0D4';

type Product = {
  id: string;
  title: string;
  price: number;
  was?: number;
  rating: number;
  reviews: number;
  category: string;
  image: string;
  seller: string;
  sellerKind: 'Student' | 'Company';
  delivery: string;
  deal: boolean;
  description: string;
};

const catalog: Product[] = [
  {
    id: 'laptop',
    title: 'CampusBook Air 13, student edition',
    price: 749,
    was: 899,
    rating: 4.6,
    reviews: 128,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80',
    seller: 'Campus Tech',
    sellerKind: 'Company',
    delivery: 'Tomorrow',
    deal: true,
    description: 'Light laptop for lectures and labs. One-year campus warranty and pickup from the union shop.',
  },
  {
    id: 'books',
    title: 'Biology textbook set, year 2',
    price: 18,
    was: 64,
    rating: 4.8,
    reviews: 22,
    category: 'Books',
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=900&q=80',
    seller: 'Ella Morgan',
    sellerKind: 'Student',
    delivery: 'Today',
    deal: true,
    description: 'Three books, light highlighting. Collection from North Halls after 5.',
  },
  {
    id: 'headphones',
    title: 'Wireless headphones, campus collection',
    price: 89,
    rating: 4.4,
    reviews: 86,
    category: 'Electronics',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
    seller: 'Campus Tech',
    sellerKind: 'Company',
    delivery: 'Tomorrow',
    deal: false,
    description: 'New, sealed. Union shop collection or hall delivery.',
  },
  {
    id: 'lamp',
    title: 'Desk lamp for dorm rooms',
    price: 12,
    rating: 4.2,
    reviews: 14,
    category: 'Dorm',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80',
    seller: 'Noah Williams',
    sellerKind: 'Student',
    delivery: 'Today',
    deal: false,
    description: 'Gently used. Warm light, works with a standard bulb.',
  },
  {
    id: 'hoodie',
    title: 'University hoodie, size M',
    price: 24,
    was: 42,
    rating: 4.7,
    reviews: 41,
    category: 'Fashion',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=900&q=80',
    seller: 'Union Store',
    sellerKind: 'Company',
    delivery: 'Thursday',
    deal: true,
    description: 'Official campus hoodie. New stock from the student union shop.',
  },
  {
    id: 'kettle',
    title: 'Compact kettle, halls approved',
    price: 16,
    rating: 4.3,
    reviews: 19,
    category: 'Dorm',
    image: 'https://images.unsplash.com/photo-1544787219-7f47ccb76574?auto=format&fit=crop&w=900&q=80',
    seller: 'Priya Shah',
    sellerKind: 'Student',
    delivery: 'Today',
    deal: false,
    description: 'Used for one semester. Clean, no limescale, ready for the next room.',
  },
];

const categories = ['All', 'Deals', 'Electronics', 'Books', 'Dorm', 'Fashion'] as const;
type Category = (typeof categories)[number];
type MarketTab = 'home' | 'deals' | 'cart' | 'orders' | 'account';
type Address = 'North Halls, Room 214' | 'Union shop pickup' | 'Library desk';

type CartLine = { id: string; qty: number };
type Order = { id: string; title: string; total: number; status: string; address: Address };

type MarketplaceProps = {
  switcher: ReactNode;
};

const money = (value: number) => `£${value.toFixed(2)}`;

export function Marketplace({ switcher }: MarketplaceProps) {
  const insets = useSafeAreaInsets();
  const [products, setProducts] = useState(catalog);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<Category>('All');
  const [tab, setTab] = useState<MarketTab>('home');
  const [cart, setCart] = useState<CartLine[]>([]);
  const [orders, setOrders] = useState<Order[]>([
    { id: 'CL-2041', title: 'Desk organiser', total: 9, status: 'Out for campus delivery', address: 'North Halls, Room 214' },
  ]);
  const [selected, setSelected] = useState<Product | null>(null);
  const [address, setAddress] = useState<Address>('North Halls, Room 214');
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [sellOpen, setSellOpen] = useState(false);
  const [storeName, setStoreName] = useState('');
  const [storeAbout, setStoreAbout] = useState('');
  const [storeLive, setStoreLive] = useState('');
  const [listingTitle, setListingTitle] = useState('');
  const [listingPrice, setListingPrice] = useState('');
  const [notice, setNotice] = useState('');

  const visible = useMemo(
    () =>
      products.filter((product) => {
        const matchesCategory =
          category === 'All' || (category === 'Deals' ? product.deal : product.category === category);
        const haystack = `${product.title} ${product.seller} ${product.category}`.toLowerCase();
        return matchesCategory && haystack.includes(query.trim().toLowerCase());
      }),
    [category, products, query]
  );

  const cartCount = cart.reduce((sum, line) => sum + line.qty, 0);
  const cartProducts = cart
    .map((line) => {
      const product = products.find((item) => item.id === line.id);
      return product ? { ...product, qty: line.qty } : null;
    })
    .filter((item): item is Product & { qty: number } => item != null);
  const cartTotal = cartProducts.reduce((sum, item) => sum + item.price * item.qty, 0);

  const addToCart = (id: string) => {
    setCart((current) => {
      const existing = current.find((line) => line.id === id);
      if (existing) return current.map((line) => (line.id === id ? { ...line, qty: line.qty + 1 } : line));
      return [...current, { id, qty: 1 }];
    });
    setNotice('Added to basket.');
  };

  const placeOrder = () => {
    if (!cartProducts.length) return;
    setOrders((current) => [
      {
        id: `CL-${2100 + current.length}`,
        title: cartProducts.map((item) => item.title).join(', '),
        total: cartTotal,
        status: 'Order placed · preparing campus delivery',
        address,
      },
      ...current,
    ]);
    setCart([]);
    setCheckoutOpen(false);
    setSelected(null);
    setTab('orders');
    setNotice('Order placed. Delivery stays on campus.');
  };

  const createStore = () => {
    if (!storeName.trim()) {
      setNotice('Give the company store a name.');
      return;
    }
    setStoreLive(storeName.trim());
    setStoreName('');
    setStoreAbout('');
    setNotice('Company store profile is ready in this preview.');
  };

  const createListing = () => {
    const amount = Number(listingPrice);
    if (!listingTitle.trim() || !amount) {
      setNotice('Add a title and a price.');
      return;
    }
    setProducts((current) => [
      {
        id: `${Date.now()}`,
        title: listingTitle.trim(),
        price: amount,
        rating: 5,
        reviews: 0,
        category: 'Dorm',
        image: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=900&q=80',
        seller: storeLive || 'Jordan Davis',
        sellerKind: storeLive ? 'Company' : 'Student',
        delivery: 'Today',
        deal: false,
        description: 'New listing from your Campuslink profile.',
      },
      ...current,
    ]);
    setListingTitle('');
    setListingPrice('');
    setSellOpen(false);
    setTab('home');
    setNotice('Listing is live for students on campus.');
  };

  return (
    <SafeAreaView style={styles.safe} edges={['top']}>
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <BrandMark />
          {switcher}
        </View>
        <Pressable accessibilityRole="button" accessibilityLabel="Basket" onPress={() => setTab('cart')} style={styles.cartButton}>
          <SymbolView name={{ ios: 'cart.fill', android: 'shopping_cart', web: 'shopping_cart' }} size={22} tintColor={ink} />
          <Text style={styles.cartCount}>{cartCount}</Text>
        </Pressable>
      </View>
      <View style={styles.searchWrap}>
        <View style={styles.search}>
          <SymbolView name={{ ios: 'magnifyingglass', android: 'search', web: 'search' }} size={18} tintColor={muted} />
          <TextInput
            accessibilityLabel="Search marketplace"
            onChangeText={setQuery}
            placeholder="Search Campuslink"
            placeholderTextColor="#6B7280"
            style={styles.searchInput}
            value={query}
          />
        </View>
      </View>
      <Pressable accessibilityRole="button" onPress={() => setTab('account')} style={styles.deliver}>
        <SymbolView name={{ ios: 'mappin.and.ellipse', android: 'location_on', web: 'location_on' }} size={14} tintColor={blue} />
        <Text style={styles.deliverText}>Deliver to {address}</Text>
      </Pressable>

      {tab === 'home' || tab === 'deals' ? (
        <ScrollView style={styles.scroll} contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
          <View style={styles.banner}>
            <Text style={styles.bannerKicker}>CAMPUS DAY</Text>
            <Text style={styles.bannerTitle}>Deals from students and campus shops</Text>
            <Text style={styles.bannerCopy}>Hall delivery and union pickup. Companies can open a store. Students can list in a minute.</Text>
            <Pressable accessibilityRole="button" onPress={() => { setCategory('Deals'); setTab('deals'); }} style={styles.bannerButton}>
              <Text style={styles.bannerButtonText}>Shop deals</Text>
            </Pressable>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.categories}>
            {categories.map((item) => {
              const active = (tab === 'deals' ? 'Deals' : category) === item;
              return (
                <Pressable
                  key={item}
                  accessibilityRole="button"
                  onPress={() => {
                    setCategory(item);
                    setTab(item === 'Deals' ? 'deals' : 'home');
                  }}
                  style={[styles.category, active && styles.categoryOn]}>
                  <Text style={[styles.categoryText, active && styles.categoryTextOn]}>{item}</Text>
                </Pressable>
              );
            })}
          </ScrollView>

          {notice ? <Text style={styles.notice}>{notice}</Text> : null}
          <Text style={styles.section}>{tab === 'deals' || category === 'Deals' ? 'Today’s deals' : 'Recommended for campus'}</Text>

          <View style={styles.grid}>
            {(tab === 'deals' ? visible.filter((item) => item.deal) : visible).map((product) => (
              <Pressable key={product.id} accessibilityRole="button" onPress={() => setSelected(product)} style={styles.card}>
                <Image source={{ uri: product.image }} style={styles.image} contentFit="cover" accessibilityLabel={product.title} />
                <View style={styles.cardBody}>
                  <Text numberOfLines={2} style={styles.productTitle}>{product.title}</Text>
                  <Text style={styles.rating}>{'★'.repeat(Math.round(product.rating))}{'☆'.repeat(5 - Math.round(product.rating))} {product.reviews}</Text>
                  <Text style={styles.price}>{money(product.price)}</Text>
                  {product.was ? <Text style={styles.was}>List: {money(product.was)}</Text> : null}
                  <Text style={styles.delivery}>Get it {product.delivery.toLowerCase()}</Text>
                  <Text style={styles.seller}>{product.sellerKind === 'Company' ? 'Company' : 'Student'} · {product.seller}</Text>
                </View>
              </Pressable>
            ))}
          </View>
        </ScrollView>
      ) : null}

      {tab === 'cart' ? (
        <ScrollView style={styles.scroll} contentContainerStyle={styles.panel}>
          <Text style={styles.panelTitle}>Basket</Text>
          <Text style={styles.panelLead}>{cartCount} items · campus delivery</Text>
          {cartProducts.map((item) => (
            <View key={item.id} style={styles.line}>
              <Image source={{ uri: item.image }} style={styles.lineImage} contentFit="cover" />
              <View style={styles.lineCopy}>
                <Text style={styles.productTitle}>{item.title}</Text>
                <Text style={styles.price}>{money(item.price)}</Text>
                <Text style={styles.seller}>Qty {item.qty}</Text>
              </View>
              <Pressable accessibilityRole="button" onPress={() => setCart((current) => current.filter((line) => line.id !== item.id))}>
                <Text style={styles.remove}>Remove</Text>
              </Pressable>
            </View>
          ))}
          {cartProducts.length === 0 ? <Text style={styles.empty}>Your basket is empty.</Text> : null}
          <View style={styles.totalRow}>
            <Text style={styles.totalLabel}>Subtotal</Text>
            <Text style={styles.totalValue}>{money(cartTotal)}</Text>
          </View>
          <Pressable
            accessibilityRole="button"
            disabled={!cartProducts.length}
            onPress={() => setCheckoutOpen(true)}
            style={[styles.yellowButton, !cartProducts.length && styles.disabled]}>
            <Text style={styles.yellowText}>Proceed to checkout</Text>
          </Pressable>
        </ScrollView>
      ) : null}

      {tab === 'orders' ? (
        <ScrollView style={styles.scroll} contentContainerStyle={styles.panel}>
          <Text style={styles.panelTitle}>Your orders</Text>
          {notice ? <Text style={styles.notice}>{notice}</Text> : null}
          {orders.map((order) => (
            <View key={order.id} style={styles.order}>
              <Text style={styles.orderId}>{order.id}</Text>
              <Text style={styles.productTitle}>{order.title}</Text>
              <Text style={styles.delivery}>{order.status}</Text>
              <Text style={styles.seller}>{order.address}</Text>
              <Text style={styles.price}>{money(order.total)}</Text>
            </View>
          ))}
        </ScrollView>
      ) : null}

      {tab === 'account' ? (
        <ScrollView style={styles.scroll} contentContainerStyle={styles.panel}>
          <Text style={styles.panelTitle}>Hello, Jordan</Text>
          <Text style={styles.panelLead}>Student buyer · Campuslink University</Text>
          <View style={styles.accountCard}>
            <Text style={styles.accountLabel}>Delivery address</Text>
            {(['North Halls, Room 214', 'Union shop pickup', 'Library desk'] as const).map((item) => (
              <Pressable key={item} accessibilityRole="button" onPress={() => setAddress(item)} style={styles.addressRow}>
                <View style={[styles.radio, address === item && styles.radioOn]} />
                <Text style={styles.addressText}>{item}</Text>
              </Pressable>
            ))}
          </View>
          <View style={styles.accountCard}>
            <Text style={styles.accountLabel}>{storeLive ? storeLive : 'Sell on Campuslink'}</Text>
            <Text style={styles.seller}>
              {storeLive
                ? 'Your company store profile is set up. Add products for students to buy.'
                : 'List as a student, or create a company profile for a campus shop.'}
            </Text>
            <Pressable accessibilityRole="button" onPress={() => setSellOpen(true)} style={styles.yellowButton}>
              <Text style={styles.yellowText}>{storeLive ? 'Add a product' : 'Start selling'}</Text>
            </Pressable>
          </View>
        </ScrollView>
      ) : null}

      <View style={[styles.tabBar, { paddingBottom: Math.max(insets.bottom, 8) }]}>
        {(
          [
            ['home', 'Home', { ios: 'house.fill', android: 'home', web: 'home' }],
            ['deals', 'Deals', { ios: 'tag.fill', android: 'local_offer', web: 'local_offer' }],
            ['cart', 'Basket', { ios: 'cart.fill', android: 'shopping_cart', web: 'shopping_cart' }],
            ['orders', 'Orders', { ios: 'shippingbox.fill', android: 'local_shipping', web: 'local_shipping' }],
            ['account', 'Account', { ios: 'person.crop.circle.fill', android: 'account_circle', web: 'account_circle' }],
          ] as const
        ).map(([id, label, icon]) => {
          const active = tab === id;
          return (
            <Pressable key={id} accessibilityRole="button" accessibilityState={{ selected: active }} onPress={() => setTab(id)} style={styles.tab}>
              <SymbolView name={icon} size={20} tintColor={active ? blue : muted} />
              <Text style={[styles.tabLabel, active && styles.tabLabelOn]}>{label}</Text>
            </Pressable>
          );
        })}
      </View>

      <Modal animationType="slide" visible={selected != null} onRequestClose={() => setSelected(null)}>
        <SafeAreaView style={styles.detailSafe}>
          <ScrollView contentContainerStyle={styles.detail}>
            <Pressable accessibilityRole="button" onPress={() => setSelected(null)}>
              <Text style={styles.back}>Back to results</Text>
            </Pressable>
            {selected ? (
              <>
                <Image source={{ uri: selected.image }} style={styles.detailImage} contentFit="cover" accessibilityLabel={selected.title} />
                <Text style={styles.detailTitle}>{selected.title}</Text>
                <Text style={styles.rating}>{'★'.repeat(Math.round(selected.rating))} {selected.rating} · {selected.reviews} ratings</Text>
                <Text style={styles.detailPrice}>{money(selected.price)}</Text>
                <Text style={styles.delivery}>FREE campus delivery · Get it {selected.delivery.toLowerCase()}</Text>
                <Text style={styles.description}>{selected.description}</Text>
                <View style={styles.buyBox}>
                  <Text style={styles.buyPrice}>{money(selected.price)}</Text>
                  <Text style={styles.delivery}>Deliver to {address}</Text>
                  <Text style={styles.seller}>{selected.sellerKind} store · {selected.seller}</Text>
                  <Pressable accessibilityRole="button" onPress={() => addToCart(selected.id)} style={styles.yellowButton}>
                    <Text style={styles.yellowText}>Add to basket</Text>
                  </Pressable>
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => {
                      addToCart(selected.id);
                      setCheckoutOpen(true);
                    }}
                    style={styles.orangeButton}>
                    <Text style={styles.secondaryText}>Buy now</Text>
                  </Pressable>
                  {notice ? <Text style={styles.noticeDark}>{notice}</Text> : null}
                </View>
              </>
            ) : null}
          </ScrollView>
        </SafeAreaView>
      </Modal>

      <Modal animationType="slide" visible={checkoutOpen} onRequestClose={() => setCheckoutOpen(false)}>
        <SafeAreaView style={styles.detailSafe}>
          <View style={styles.checkout}>
            <Text style={styles.panelTitle}>Checkout</Text>
            <Text style={styles.panelLead}>Campus delivery · {money(cartTotal || selected?.price || 0)}</Text>
            {(['North Halls, Room 214', 'Union shop pickup', 'Library desk'] as const).map((item) => (
              <Pressable key={item} accessibilityRole="button" onPress={() => setAddress(item)} style={styles.addressRow}>
                <View style={[styles.radio, address === item && styles.radioOn]} />
                <Text style={styles.addressText}>{item}</Text>
              </Pressable>
            ))}
            <Pressable accessibilityRole="button" onPress={placeOrder} style={styles.yellowButton}>
              <Text style={styles.yellowText}>Place your order</Text>
            </Pressable>
            <Pressable accessibilityRole="button" onPress={() => setCheckoutOpen(false)} style={styles.textButton}>
              <Text style={styles.remove}>Cancel</Text>
            </Pressable>
          </View>
        </SafeAreaView>
      </Modal>

      <Modal animationType="slide" visible={sellOpen} onRequestClose={() => setSellOpen(false)}>
        <SafeAreaView style={styles.detailSafe}>
          <ScrollView contentContainerStyle={styles.checkout}>
            <View style={styles.modalHead}>
              <Text style={styles.panelTitle}>Sell</Text>
              <Pressable accessibilityRole="button" onPress={() => setSellOpen(false)}>
                <Text style={styles.remove}>Close</Text>
              </Pressable>
            </View>
            <Text style={styles.accountLabel}>Company store</Text>
            <TextInput onChangeText={setStoreName} placeholder="Store name" placeholderTextColor="#6B7280" style={styles.field} value={storeName} />
            <TextInput onChangeText={setStoreAbout} placeholder="What do you sell to students?" placeholderTextColor="#6B7280" style={styles.field} value={storeAbout} />
            <Pressable accessibilityRole="button" onPress={createStore} style={styles.orangeButton}>
              <Text style={styles.secondaryText}>Create company profile</Text>
            </Pressable>
            <Text style={[styles.accountLabel, { marginTop: 22 }]}>Student listing</Text>
            <TextInput onChangeText={setListingTitle} placeholder="Item title" placeholderTextColor="#6B7280" style={styles.field} value={listingTitle} />
            <TextInput keyboardType="decimal-pad" onChangeText={setListingPrice} placeholder="Price" placeholderTextColor="#6B7280" style={styles.field} value={listingPrice} />
            <Pressable accessibilityRole="button" onPress={createListing} style={styles.yellowButton}>
              <Text style={styles.yellowText}>Publish listing</Text>
            </Pressable>
            {notice ? <Text style={styles.noticeDark}>{notice}</Text> : null}
          </ScrollView>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
  header: {
    height: 56,
    paddingHorizontal: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: line,
  },
  headerLeft: { flexDirection: 'row', alignItems: 'center' },
  cartButton: { flexDirection: 'row', alignItems: 'flex-end', gap: 2, padding: 6 },
  cartCount: { color: blue, fontWeight: '800', fontSize: 14 },
  searchWrap: { backgroundColor: '#FFFFFF', paddingHorizontal: 12, paddingBottom: 10, paddingTop: 8 },
  search: {
    minHeight: 44,
    borderRadius: 22,
    backgroundColor: canvas,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    gap: 8,
  },
  searchInput: { flex: 1, color: ink, fontSize: 16 },
  deliver: {
    minHeight: 36,
    backgroundColor: '#FFFFFF',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 12,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: line,
  },
  deliverText: { color: ink, fontSize: 13 },
  scroll: { flex: 1, backgroundColor: canvas },
  content: { paddingBottom: 16 },
  banner: { margin: 12, padding: 16, borderRadius: 12, backgroundColor: '#FFFFFF' },
  bannerKicker: { color: blue, fontSize: 11, fontWeight: '800', letterSpacing: 1 },
  bannerTitle: { color: ink, fontSize: 22, lineHeight: 28, fontWeight: '800', marginTop: 6 },
  bannerCopy: { color: muted, fontSize: 14, lineHeight: 20, marginTop: 8 },
  bannerButton: { alignSelf: 'flex-start', marginTop: 14, backgroundColor: blue, borderRadius: 8, paddingHorizontal: 14, paddingVertical: 8 },
  bannerButtonText: { color: '#FFFFFF', fontWeight: '800' },
  categories: { paddingHorizontal: 12, gap: 8, paddingBottom: 8 },
  category: { minHeight: 34, paddingHorizontal: 12, borderRadius: 16, backgroundColor: '#FFFFFF', alignItems: 'center', justifyContent: 'center' },
  categoryOn: { backgroundColor: blue },
  categoryText: { color: ink, fontWeight: '700', fontSize: 13 },
  categoryTextOn: { color: '#FFFFFF' },
  notice: { color: blue, paddingHorizontal: 12, marginBottom: 6 },
  noticeDark: { color: blue, marginTop: 10 },
  section: { color: ink, fontSize: 18, fontWeight: '800', paddingHorizontal: 12, marginBottom: 8 },
  grid: { flexDirection: 'row', flexWrap: 'wrap', paddingHorizontal: 8 },
  card: { width: '50%', padding: 4 },
  image: { width: '100%', height: 140, backgroundColor: '#FFFFFF' },
  cardBody: { backgroundColor: '#FFFFFF', padding: 8, minHeight: 148 },
  productTitle: { color: ink, fontSize: 14, lineHeight: 18, fontWeight: '600' },
  rating: { color: blue, fontSize: 12, marginTop: 4 },
  price: { color: ink, fontSize: 18, fontWeight: '700', marginTop: 4 },
  was: { color: muted, fontSize: 12, textDecorationLine: 'line-through' },
  delivery: { color: ink, fontSize: 12, marginTop: 4 },
  seller: { color: muted, fontSize: 12, marginTop: 4 },
  panel: { padding: 16, gap: 12 },
  panelTitle: { color: ink, fontSize: 24, fontWeight: '800' },
  panelLead: { color: muted, fontSize: 14 },
  line: { flexDirection: 'row', gap: 10, backgroundColor: '#FFFFFF', padding: 10, borderRadius: 8, alignItems: 'center' },
  lineImage: { width: 72, height: 72, borderRadius: 4, backgroundColor: canvas },
  lineCopy: { flex: 1 },
  remove: { color: blue, fontWeight: '700' },
  empty: { color: muted, paddingVertical: 12 },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalLabel: { color: ink, fontSize: 16 },
  totalValue: { color: ink, fontSize: 20, fontWeight: '800' },
  yellowButton: { minHeight: 44, borderRadius: 8, backgroundColor: blue, alignItems: 'center', justifyContent: 'center', marginTop: 8 },
  orangeButton: { minHeight: 44, borderRadius: 8, backgroundColor: blueSoft, alignItems: 'center', justifyContent: 'center', marginTop: 8 },
  yellowText: { color: '#FFFFFF', fontWeight: '700', fontSize: 15 },
  secondaryText: { color: blue, fontWeight: '700', fontSize: 15 },
  disabled: { opacity: 0.45 },
  order: { backgroundColor: '#FFFFFF', borderRadius: 8, padding: 14, gap: 4 },
  orderId: { color: muted, fontSize: 12, fontWeight: '700' },
  accountCard: { backgroundColor: '#FFFFFF', borderRadius: 8, padding: 14, gap: 8 },
  accountLabel: { color: ink, fontSize: 16, fontWeight: '800' },
  addressRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingVertical: 6 },
  radio: { width: 18, height: 18, borderRadius: 9, borderWidth: 2, borderColor: '#888C8C' },
  radioOn: { borderColor: blue, backgroundColor: blue },
  addressText: { color: ink, fontSize: 15 },
  tabBar: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingTop: 6,
    borderTopWidth: StyleSheet.hairlineWidth,
    borderTopColor: line,
  },
  tab: { flex: 1, alignItems: 'center', gap: 2, minHeight: 46 },
  tabLabel: { color: muted, fontSize: 11 },
  tabLabelOn: { color: blue, fontWeight: '700' },
  detailSafe: { flex: 1, backgroundColor: '#FFFFFF' },
  detail: { padding: 16, paddingBottom: 32 },
  back: { color: blue, fontWeight: '700', marginBottom: 12 },
  detailImage: { width: '100%', height: 260, backgroundColor: canvas, borderRadius: 8 },
  detailTitle: { color: ink, fontSize: 22, lineHeight: 28, fontWeight: '700', marginTop: 14 },
  detailPrice: { color: ink, fontSize: 28, fontWeight: '700', marginTop: 8 },
  description: { color: ink, fontSize: 15, lineHeight: 22, marginTop: 12 },
  buyBox: { marginTop: 16, padding: 14, borderWidth: 1, borderColor: line, borderRadius: 8 },
  buyPrice: { color: ink, fontSize: 24, fontWeight: '800' },
  checkout: { padding: 16, gap: 8 },
  textButton: { alignItems: 'center', padding: 12 },
  modalHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  field: { minHeight: 48, borderWidth: 1, borderColor: '#D5D9D9', borderRadius: 8, paddingHorizontal: 12, color: ink, backgroundColor: '#FFFFFF' },
});
