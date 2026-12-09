import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  BadgeCheck,
  Building2,
  CheckCircle2,
  GraduationCap,
  MapPin,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  Rotate3d,
  Search,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Star,
  Store,
  Upload,
  Video,
  X,
} from 'lucide-react';
import { t } from '../i18n/translations';
import {
  AppLanguage,
  MarketplaceCategory,
  MarketplaceItem,
  ProductAngleImage,
  SellerTypeFilter,
  UserProfile,
  VendorStore,
} from '../types/campus';
import {
  filterMarketplaceItems,
  formatEtb,
  getEffectiveUnitPriceEtb,
} from '../utils/campusLogic';
import { Product360Viewer } from './Product360Viewer';
import { UniversityStrip } from './UniversityStrip';

interface MarketplaceViewProps {
  user: UserProfile;
  items: MarketplaceItem[];
  vendors: VendorStore[];
  selectedUniversityId: string;
  language: AppLanguage;
  openSellSignal?: number;
  initialProductId?: string | null;
  onClearInitialProduct?: () => void;
  onSelectUniversity: (id: string) => void;
  onOpenSettings: () => void;
  onAddToCart: (item: MarketplaceItem, quantity?: number) => void;
  onCreateListing: (payload: {
    title: string;
    description: string;
    priceEtb: number;
    category: Exclude<MarketplaceCategory, 'All'>;
    condition: MarketplaceItem['condition'];
    universityId: string;
    unitLabel: string;
    imageUrl?: string;
    galleryAngles?: ProductAngleImage[];
  }) => void;
  onMessageSeller: (
    sellerId: string,
    sellerName: string,
    universityShort: string,
    context: string
  ) => void;
  onCallSeller: (
    sellerId: string,
    sellerName: string,
    universityShort: string,
    context: string,
    callType: 'audio' | 'video'
  ) => void;
}

const CATEGORIES: MarketplaceCategory[] = [
  'All',
  'Electronics',
  'Textbooks & Notes',
  'Services & Printing',
  'Dorm & Living',
  'Food & Coffee',
];

export const MarketplaceView: React.FC<MarketplaceViewProps> = ({
  user,
  items,
  vendors,
  selectedUniversityId,
  language,
  openSellSignal = 0,
  initialProductId = null,
  onClearInitialProduct,
  onSelectUniversity,
  onOpenSettings,
  onAddToCart,
  onCreateListing,
  onMessageSeller,
  onCallSeller,
}) => {
  const [category, setCategory] = useState<MarketplaceCategory>('All');
  const [sellerType, setSellerType] = useState<SellerTypeFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');

  const [selectedVendor, setSelectedVendor] = useState<VendorStore | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<MarketplaceItem | null>(null);
  const [detailQty, setDetailQty] = useState(1);
  const [showSellModal, setShowSellModal] = useState(false);

  const [newTitle, setNewTitle] = useState('');
  const [newPrice, setNewPrice] = useState('');
  const [newCategory, setNewCategory] =
    useState<Exclude<MarketplaceCategory, 'All'>>('Electronics');
  const [newCondition, setNewCondition] = useState<MarketplaceItem['condition']>('Like New');
  const [newUnit, setNewUnit] = useState('per unit');
  const [newDesc, setNewDesc] = useState('');
  const [newAngles, setNewAngles] = useState<ProductAngleImage[]>([]);
  const [formError, setFormError] = useState('');

  const angleInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (openSellSignal > 0) {
      setShowSellModal(true);
    }
  }, [openSellSignal]);

  useEffect(() => {
    if (initialProductId) {
      const target = items.find((i) => i.id === initialProductId);
      if (target) {
        setSelectedProduct(target);
        setDetailQty(target.minOrderQty || 1);
      }
      onClearInitialProduct?.();
    }
  }, [initialProductId, items, onClearInitialProduct]);

  const visibleItems = useMemo(
    () =>
      filterMarketplaceItems(items, {
        universityId: selectedUniversityId,
        category,
        sellerType,
        searchQuery,
        sortBy,
      }),
    [items, selectedUniversityId, category, sellerType, searchQuery, sortBy]
  );

  const itemCountsByUni = useMemo(() => {
    const counts: Record<string, number> = {};
    items.forEach((i) => {
      counts[i.universityId] = (counts[i.universityId] ?? 0) + 1;
    });
    return counts;
  }, [items]);

  const visibleVendors = useMemo(
    () =>
      selectedUniversityId === 'all'
        ? vendors
        : vendors.filter((v) => v.universityId === selectedUniversityId),
    [vendors, selectedUniversityId]
  );

  const handleUploadAngle = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files ?? []);
    if (files.length === 0) return;
    const labels = ['Front View', 'Side Profile', 'Rear View', 'Detail Angle'];
    const added = files.map((file, index) => ({
      label: labels[(newAngles.length + index) % labels.length],
      url: URL.createObjectURL(file),
    }));
    setNewAngles((prev) => [...prev, ...added].slice(0, 4));
    e.target.value = '';
  };

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = Number(newPrice);
    if (newTitle.trim().length < 4 || !Number.isFinite(numericPrice) || numericPrice <= 0) {
      setFormError('Enter an item title and a valid price in ETB.');
      return;
    }
    setFormError('');
    onCreateListing({
      title: newTitle.trim(),
      description:
        newDesc.trim() ||
        'Listed directly on CampusLink Market with campus-gate inspection and pickup.',
      priceEtb: numericPrice,
      category: newCategory,
      condition: newCondition,
      universityId: selectedUniversityId === 'all' ? user.universityId : selectedUniversityId,
      unitLabel: newUnit.trim() || 'per unit',
      imageUrl: newAngles[0]?.url,
      galleryAngles: newAngles.length > 0 ? newAngles : undefined,
    });
    setNewTitle('');
    setNewPrice('');
    setNewDesc('');
    setNewAngles([]);
    setShowSellModal(false);
  };

  const openProductDetail = (item: MarketplaceItem) => {
    setSelectedProduct(item);
    setDetailQty(item.minOrderQty || 1);
  };

  const selectedVendorForProduct = selectedProduct
    ? vendors.find((v) => v.id === selectedProduct.sellerId) ?? null
    : null;

  const activeUnitPrice = selectedProduct
    ? getEffectiveUnitPriceEtb(selectedProduct, detailQty)
    : 0;

  return (
    <div className="space-y-6">
      {/* Alibaba-Style Storefront Portal Header */}
      <section className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <p className="text-xs font-mono uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1">
              CampusLink B2B &amp; Student Trade Portal
            </p>
            <h1 className="font-display text-2xl sm:text-3xl font-bold text-zinc-950 dark:text-white tracking-tight">
              {t(language, 'marketplaceTitle')}
            </h1>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
              {t(language, 'marketplaceSubtitle')}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 self-start lg:self-auto">
            <button
              type="button"
              onClick={onOpenSettings}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold rounded-xl border border-zinc-300 dark:border-zinc-700 bg-zinc-50 dark:bg-black text-zinc-900 dark:text-white hover:border-zinc-400 dark:hover:border-zinc-500 cursor-pointer"
            >
              <Settings className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t(language, 'settings')}</span>
            </button>
            <button
              type="button"
              onClick={() => setShowSellModal(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-xl transition-colors whitespace-nowrap cursor-pointer"
            >
              <Plus className="w-4 h-4" aria-hidden="true" />
              <span>{t(language, 'sellItemCta')}</span>
            </button>
          </div>
        </div>

        {/* Search + Sort */}
        <div className="flex flex-col md:flex-row gap-3 pt-3 border-t border-zinc-200 dark:border-zinc-800">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t(language, 'searchMarketplacePlaceholder')}
              aria-label={t(language, 'searchMarketplacePlaceholder')}
              className="w-full pl-10 pr-4 py-2.5 text-sm bg-zinc-50 dark:bg-black text-zinc-950 dark:text-white placeholder:text-zinc-500 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:border-zinc-950 dark:focus:border-white"
            />
          </div>

          <select
            aria-label="Sort marketplace items"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')}
            className="px-4 py-2.5 text-sm bg-zinc-50 dark:bg-black text-zinc-900 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:border-zinc-950 dark:focus:border-white cursor-pointer"
          >
            <option value="featured">{t(language, 'sortFeatured')}</option>
            <option value="price-asc">{t(language, 'sortPriceAsc')}</option>
            <option value="price-desc">{t(language, 'sortPriceDesc')}</option>
          </select>
        </div>

        {/* Horizontal Side-Scroll Ethiopian Universities Strip */}
        <UniversityStrip
          selectedUniversityId={selectedUniversityId}
          onSelectUniversity={onSelectUniversity}
          language={language}
          itemCountsByUniversity={itemCountsByUni}
        />
      </section>

      {/* Verified Company Storefronts */}
      {visibleVendors.length > 0 && (
        <section
          aria-label="Verified campus companies"
          className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 space-y-3"
        >
          <div className="flex items-center justify-between gap-2">
            <h2 className="text-xs font-mono font-bold uppercase tracking-wider text-zinc-800 dark:text-zinc-300 inline-flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>
                {t(language, 'vendorsOnly')} ({visibleVendors.length})
              </span>
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {visibleVendors.map((vendor) => (
              <button
                key={vendor.id}
                type="button"
                onClick={() => setSelectedVendor(vendor)}
                className="text-left p-3.5 rounded-xl bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 hover:border-zinc-400 dark:hover:border-zinc-500 transition-colors cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2 text-xs text-zinc-500 dark:text-zinc-400 mb-1.5">
                  <span className="inline-flex items-center gap-1 text-blue-600 dark:text-blue-400 font-semibold">
                    <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{vendor.universityShort}</span>
                  </span>
                  <span className="font-mono tabular-nums inline-flex items-center gap-1 text-zinc-800 dark:text-zinc-200">
                    <Star className="w-3 h-3 fill-current" aria-hidden="true" />
                    {vendor.rating.toFixed(1)}
                  </span>
                </div>
                <p className="text-sm font-bold text-zinc-950 dark:text-white truncate">
                  {vendor.name}
                </p>
                <p className="text-xs text-zinc-600 dark:text-zinc-400 truncate mt-0.5">
                  {vendor.category}
                </p>
                <p className="text-[11px] font-mono text-zinc-500 mt-2">
                  {vendor.completedOrders} orders · {vendor.tradeLicenseNo}
                </p>
              </button>
            ))}
          </div>
        </section>
      )}

      {/* Catalog Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-3 space-y-5">
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-4 space-y-4">
            <div>
              <h2 className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2.5">
                {t(language, 'allSellers')}
              </h2>
              <div className="space-y-1">
                <button
                  type="button"
                  onClick={() => setSellerType('all')}
                  className={`w-full text-left px-3 py-2 text-xs font-semibold rounded-xl cursor-pointer transition-colors ${
                    sellerType === 'all'
                      ? 'bg-blue-600 text-white'
                      : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white'
                  }`}
                >
                  {t(language, 'allSellers')}
                </button>
                <button
                  type="button"
                  onClick={() => setSellerType('vendor')}
                  className={`w-full text-left px-3 py-2 text-xs font-semibold rounded-xl cursor-pointer inline-flex items-center gap-2 transition-colors ${
                    sellerType === 'vendor'
                      ? 'bg-blue-600 text-white'
                      : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white'
                  }`}
                >
                  <Building2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t(language, 'vendorsOnly')}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSellerType('student')}
                  className={`w-full text-left px-3 py-2 text-xs font-semibold rounded-xl cursor-pointer inline-flex items-center gap-2 transition-colors ${
                    sellerType === 'student'
                      ? 'bg-blue-600 text-white'
                      : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white'
                  }`}
                >
                  <GraduationCap className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{t(language, 'studentsOnly')}</span>
                </button>
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800">
              <h2 className="text-xs font-mono uppercase tracking-wider text-zinc-500 mb-2.5">
                {t(language, 'allCategories')}
              </h2>
              <div className="space-y-1">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategory(cat)}
                    className={`w-full text-left px-3 py-1.5 text-xs font-medium rounded-xl cursor-pointer transition-colors ${
                      category === cat
                        ? 'bg-blue-50 text-blue-700 font-semibold dark:bg-blue-950/40 dark:text-blue-300'
                        : 'text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950 dark:text-zinc-400 dark:hover:bg-zinc-900 dark:hover:text-white'
                    }`}
                  >
                    {cat === 'All' ? t(language, 'allCategories') : cat}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>

        {/* Product Grid */}
        <div className="lg:col-span-9 space-y-4">
          <div className="flex items-center justify-between text-xs text-zinc-500 px-1">
            <span>
              <span className="font-mono text-zinc-950 dark:text-zinc-200">
                {visibleItems.length}
              </span>{' '}
              item{visibleItems.length === 1 ? '' : 's'}
            </span>
            <span>{t(language, 'inspect360')}</span>
          </div>

          {visibleItems.length === 0 ? (
            <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-12 text-center">
              <p className="font-display font-semibold text-zinc-950 dark:text-white">
                {t(language, 'noProductsForUni')}
              </p>
              <button
                type="button"
                onClick={() => {
                  setCategory('All');
                  setSellerType('all');
                  setSearchQuery('');
                  onSelectUniversity('all');
                }}
                className="mt-4 px-4 py-2 text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 rounded-xl cursor-pointer"
              >
                {t(language, 'allUniversities')}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {visibleItems.map((item) => {
                const lowestBulk =
                  item.bulkTiers && item.bulkTiers.length > 0
                    ? Math.min(...item.bulkTiers.map((tier) => tier.priceEtb))
                    : null;
                const angleCount = item.galleryAngles?.length ?? (item.imageUrl ? 1 : 0);

                return (
                  <article
                    key={item.id}
                    className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl overflow-hidden flex flex-col justify-between transition-colors hover:border-zinc-500"
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => openProductDetail(item)}
                        className="relative w-full aspect-[4/3] bg-zinc-100 dark:bg-zinc-900 overflow-hidden block text-left cursor-pointer border-b border-zinc-200 dark:border-zinc-800 group"
                      >
                        {item.imageUrl ? (
                          <img
                            src={item.imageUrl}
                            alt={item.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                          />
                        ) : (
                          <div className="w-full h-full p-5 flex flex-col justify-between bg-zinc-100 dark:bg-zinc-900">
                            <span className="text-[11px] font-mono text-zinc-500 uppercase tracking-wider">
                              {item.category}
                            </span>
                            <div>
                              <p className="font-display font-bold text-base text-zinc-950 dark:text-white leading-snug">
                                {item.sellerName}
                              </p>
                              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                                {item.universityShort} · {item.condition}
                              </p>
                            </div>
                          </div>
                        )}

                        {angleCount > 1 && (
                          <span className="absolute bottom-2.5 left-2.5 px-2 py-1 bg-black/85 border border-zinc-700 text-white text-[10px] font-mono font-bold rounded-[2px] inline-flex items-center gap-1">
                            <Rotate3d className="w-3 h-3" aria-hidden="true" />
                            <span>{angleCount} · 360°</span>
                          </span>
                        )}
                      </button>

                      <div className="p-4">
                        <div className="flex items-center justify-between gap-2 text-[11px] text-zinc-500 mb-1.5">
                          <span className="uppercase tracking-wide font-mono">{item.category}</span>
                          <span>
                            {item.universityShort} · {item.condition}
                          </span>
                        </div>

                        <button
                          type="button"
                          onClick={() => openProductDetail(item)}
                          className="text-left font-display font-bold text-base text-zinc-950 dark:text-white hover:underline line-clamp-2 cursor-pointer"
                        >
                          {item.title}
                        </button>

                        <div className="flex items-center gap-1.5 text-xs text-zinc-600 dark:text-zinc-400 mt-2">
                          {item.sellerVerified && (
                            <BadgeCheck
                              className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0"
                              aria-hidden="true"
                            />
                          )}
                          <span className="font-medium text-zinc-800 dark:text-zinc-200 truncate">
                            {item.sellerName}
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="px-4 pb-4 pt-3 border-t border-zinc-200 dark:border-zinc-900 space-y-3">
                      <div className="flex items-baseline justify-between gap-2">
                        <div>
                          <p className="font-mono font-bold text-base text-zinc-950 dark:text-white tabular-nums">
                            {lowestBulk && lowestBulk < item.priceEtb
                              ? `${formatEtb(lowestBulk)} – ${formatEtb(item.priceEtb)}`
                              : formatEtb(item.priceEtb)}
                          </p>
                          <p className="text-[11px] text-zinc-500">
                            MOQ: {item.minOrderQty} {item.unitLabel}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => openProductDetail(item)}
                          className="text-[11px] font-bold text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 underline cursor-pointer shrink-0"
                        >
                          3D / 360°
                        </button>
                      </div>

                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() =>
                            onMessageSeller(
                              item.sellerId,
                              item.sellerName,
                              item.universityShort,
                              `Marketplace · ${item.title}`
                            )
                          }
                          aria-label={`${t(language, 'messageSeller')} ${item.sellerName}`}
                          className="p-2 text-zinc-700 hover:text-blue-600 dark:text-zinc-300 dark:hover:text-blue-400 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 hover:border-blue-600 dark:hover:border-blue-500 rounded-xl transition-colors cursor-pointer"
                        >
                          <MessageCircle className="w-4 h-4" aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            onCallSeller(
                              item.sellerId,
                              item.sellerName,
                              item.universityShort,
                              `Marketplace · ${item.title}`,
                              'audio'
                            )
                          }
                          aria-label={`${t(language, 'callSeller')} ${item.sellerName}`}
                          className="p-2 text-zinc-700 hover:text-blue-600 dark:text-zinc-300 dark:hover:text-blue-400 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 hover:border-blue-600 dark:hover:border-blue-500 rounded-xl transition-colors cursor-pointer"
                        >
                          <Phone className="w-4 h-4" aria-hidden="true" />
                        </button>

                        <button
                          type="button"
                          onClick={() => onAddToCart(item, item.minOrderQty || 1)}
                          className="flex-1 px-3.5 py-2 text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-600 dark:hover:bg-blue-500 rounded-xl transition-colors whitespace-nowrap cursor-pointer inline-flex items-center justify-center gap-1.5"
                        >
                          <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>{t(language, 'addToBag')}</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProduct.title}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5"
        >
          <div className="bg-white dark:bg-zinc-900 rounded-2xl max-w-4xl w-full border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-2xl max-h-[92vh] flex flex-col text-zinc-950 dark:text-white">
            <div className="px-5 py-3.5 bg-zinc-50 dark:bg-black border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between gap-4 shrink-0">
              <div className="flex items-center gap-2 text-xs font-mono text-zinc-500 dark:text-zinc-400">
                <span>{selectedProduct.universityShort}</span>
                <span>·</span>
                <span>{selectedProduct.category}</span>
                {selectedProduct.sellerVerified && (
                  <span className="inline-flex items-center gap-1 text-zinc-950 dark:text-white font-bold ml-1">
                    <BadgeCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    {t(language, 'verifiedSupplier')}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                aria-label="Close product details"
                className="p-1.5 rounded-xl text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-200 dark:hover:bg-zinc-900 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 sm:p-6 overflow-y-auto grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6">
                <Product360Viewer
                  title={selectedProduct.title}
                  angles={selectedProduct.galleryAngles ?? []}
                  fallbackImage={selectedProduct.imageUrl}
                />
              </div>

              <div className="lg:col-span-6 space-y-4">
                <div>
                  <h2 className="font-display text-xl font-bold text-zinc-950 dark:text-white leading-snug">
                    {selectedProduct.title}
                  </h2>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1">
                    {selectedProduct.condition} · {selectedProduct.stockStatus}
                  </p>
                </div>

                {selectedProduct.bulkTiers && selectedProduct.bulkTiers.length > 0 ? (
                  <div className="grid grid-cols-3 gap-2 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl p-3">
                    {selectedProduct.bulkTiers.map((tier) => {
                      const isActive = activeUnitPrice === tier.priceEtb;
                      return (
                        <button
                          key={tier.label}
                          type="button"
                          onClick={() => setDetailQty(tier.minQty)}
                          className={`p-2 rounded-xl text-left border cursor-pointer transition-colors ${
                            isActive
                              ? 'bg-blue-50 dark:bg-blue-950/35 border-blue-600 dark:border-blue-500'
                              : 'bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 hover:border-blue-400'
                          }`}
                        >
                          <p className="text-[11px] text-zinc-500 dark:text-zinc-400">{tier.label}</p>
                          <p className="font-mono font-bold text-sm text-zinc-950 dark:text-white tabular-nums mt-0.5">
                            {formatEtb(tier.priceEtb)}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl p-3.5">
                    <p className="font-mono text-2xl font-bold text-zinc-950 dark:text-white tabular-nums">
                      {formatEtb(selectedProduct.priceEtb)}
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400">
                      {selectedProduct.unitLabel}
                    </p>
                  </div>
                )}

                <p className="text-sm text-zinc-700 dark:text-zinc-300 leading-relaxed">
                  {selectedProduct.description}
                </p>

                {selectedProduct.specs && selectedProduct.specs.length > 0 && (
                  <div className="bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl divide-y divide-zinc-200 dark:divide-zinc-900">
                    {selectedProduct.specs.map((spec) => (
                      <div
                        key={spec.label}
                        className="px-3.5 py-2 flex items-center justify-between gap-4 text-xs"
                      >
                        <span className="text-zinc-500">{spec.label}</span>
                        <span className="font-medium text-zinc-950 dark:text-white text-right">
                          {spec.value}
                        </span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="p-3.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-zinc-950 dark:text-white flex items-center gap-1.5">
                      <Store className="w-3.5 h-3.5" aria-hidden="true" />
                      <span className="truncate">{selectedProduct.sellerName}</span>
                    </p>
                    <p className="text-[11px] text-zinc-500 dark:text-zinc-400 mt-0.5">
                      {selectedVendorForProduct
                        ? `${selectedVendorForProduct.tradeLicenseNo} · ${selectedVendorForProduct.locationOnCampus}`
                        : `${selectedProduct.universityShort} Verified Campus Seller`}
                    </p>
                  </div>
                  {selectedVendorForProduct && (
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedProduct(null);
                        setSelectedVendor(selectedVendorForProduct);
                      }}
                      className="px-2.5 py-1.5 text-[11px] font-semibold bg-white dark:bg-zinc-900 border border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500 rounded-xl cursor-pointer shrink-0"
                    >
                      Storefront
                    </button>
                  )}
                </div>

                <div className="pt-2 space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-zinc-500 dark:text-zinc-400">Qty:</span>
                      <div className="inline-flex items-center border border-zinc-200 dark:border-zinc-800 rounded-xl bg-zinc-50 dark:bg-black">
                        <button
                          type="button"
                          onClick={() => setDetailQty((q) => Math.max(1, q - 1))}
                          aria-label="Decrease order quantity"
                          className="p-2 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white cursor-pointer"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="px-3 text-xs font-mono font-bold text-zinc-950 dark:text-white tabular-nums">
                          {detailQty}
                        </span>
                        <button
                          type="button"
                          onClick={() => setDetailQty((q) => q + 1)}
                          aria-label="Increase order quantity"
                          className="p-2 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>

                    <div className="text-right">
                      <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                        {formatEtb(activeUnitPrice)}/ea
                      </p>
                      <p className="font-mono font-bold text-lg text-zinc-950 dark:text-white tabular-nums">
                        {formatEtb(activeUnitPrice * detailQty)}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onCallSeller(
                          selectedProduct.sellerId,
                          selectedProduct.sellerName,
                          selectedProduct.universityShort,
                          `Marketplace · ${selectedProduct.title}`,
                          'audio'
                        );
                        setSelectedProduct(null);
                      }}
                      className="px-3 py-2.5 text-xs font-semibold text-zinc-950 dark:text-white bg-zinc-50 dark:bg-black border border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500 rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t(language, 'callSeller')}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        onCallSeller(
                          selectedProduct.sellerId,
                          selectedProduct.sellerName,
                          selectedProduct.universityShort,
                          `Marketplace · ${selectedProduct.title}`,
                          'video'
                        );
                        setSelectedProduct(null);
                      }}
                      aria-label={`Video inspect with ${selectedProduct.sellerName}`}
                      className="p-2.5 text-zinc-950 dark:text-white bg-zinc-50 dark:bg-black border border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500 rounded-xl cursor-pointer"
                    >
                      <Video className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        onMessageSeller(
                          selectedProduct.sellerId,
                          selectedProduct.sellerName,
                          selectedProduct.universityShort,
                          `Marketplace · ${selectedProduct.title}`
                        );
                        setSelectedProduct(null);
                      }}
                      className="px-3.5 py-2.5 text-xs font-semibold text-zinc-950 dark:text-white bg-zinc-50 dark:bg-black border border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500 rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>{t(language, 'messageSeller')}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        onAddToCart(selectedProduct, detailQty);
                        setSelectedProduct(null);
                      }}
                      className="flex-1 px-4 py-2.5 text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 rounded-xl cursor-pointer whitespace-nowrap"
                    >
                      {t(language, 'addToBag')} ({detailQty})
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Vendor Storefront Modal */}
      {selectedVendor && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedVendor.name}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-white dark:bg-zinc-900 rounded-2xl max-w-2xl w-full border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-2xl max-h-[90vh] flex flex-col text-zinc-950 dark:text-white">
            <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-mono text-zinc-600 dark:text-zinc-300">
                <CheckCircle2 className="w-4 h-4" />
                <span>
                  {selectedVendor.universityShort} · {selectedVendor.tradeLicenseNo}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSelectedVendor(null)}
                aria-label="Close storefront"
                className="p-1.5 rounded-xl text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 overflow-y-auto space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-2xl font-bold text-zinc-950 dark:text-white">
                    {selectedVendor.name}
                  </h3>
                  <p className="text-sm text-zinc-600 dark:text-zinc-400 flex items-center gap-1.5 mt-1">
                    <MapPin className="w-4 h-4" aria-hidden="true" />
                    <span>{selectedVendor.locationOnCampus}</span>
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      onCallSeller(
                        selectedVendor.id,
                        selectedVendor.name,
                        selectedVendor.universityShort,
                        `Storefront Inquiry · ${selectedVendor.name}`,
                        'audio'
                      );
                      setSelectedVendor(null);
                    }}
                    className="px-3 py-2 text-xs font-semibold text-zinc-950 dark:text-white bg-zinc-50 dark:bg-black border border-zinc-300 dark:border-zinc-700 rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <Phone className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{t(language, 'callSeller')}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onMessageSeller(
                        selectedVendor.id,
                        selectedVendor.name,
                        selectedVendor.universityShort,
                        `Storefront Inquiry · ${selectedVendor.name}`
                      );
                      setSelectedVendor(null);
                    }}
                    className="px-4 py-2 text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 rounded-xl whitespace-nowrap cursor-pointer"
                  >
                    {t(language, 'messageSeller')}
                  </button>
                </div>
              </div>

              <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                {selectedVendor.description}
              </p>

              <div className="grid grid-cols-3 gap-3 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl p-4 text-center">
                <div>
                  <p className="font-mono text-lg font-bold tabular-nums">
                    {selectedVendor.rating.toFixed(1)}
                  </p>
                  <p className="text-xs text-zinc-500">Rating</p>
                </div>
                <div>
                  <p className="font-mono text-lg font-bold tabular-nums">
                    {selectedVendor.completedOrders}
                  </p>
                  <p className="text-xs text-zinc-500">Orders</p>
                </div>
                <div>
                  <p className="text-sm font-semibold">
                    {selectedVendor.responseTime.replace('Typically replies in ', '')}
                  </p>
                  <p className="text-xs text-zinc-500">Response</p>
                </div>
              </div>

              <div className="space-y-2.5">
                {items
                  .filter((i) => i.sellerId === selectedVendor.id)
                  .map((product) => (
                    <div
                      key={product.id}
                      className="p-3.5 bg-zinc-50 dark:bg-black border border-zinc-200 dark:border-zinc-800 rounded-xl flex items-center justify-between gap-3"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedVendor(null);
                          openProductDetail(product);
                        }}
                        className="min-w-0 text-left cursor-pointer"
                      >
                        <p className="text-sm font-semibold hover:underline truncate">
                          {product.title}
                        </p>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 font-mono tabular-nums mt-0.5">
                          {formatEtb(product.priceEtb)} · {product.unitLabel}
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => onAddToCart(product, product.minOrderQty || 1)}
                        className="px-3 py-1.5 text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 rounded-xl whitespace-nowrap cursor-pointer"
                      >
                        {t(language, 'addToBag')}
                      </button>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Sell Product / Service Modal */}
      {showSellModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={t(language, 'sellItemCta')}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="bg-white dark:bg-zinc-900 rounded-2xl max-w-lg w-full border border-zinc-200 dark:border-zinc-800 overflow-hidden shadow-2xl max-h-[90vh] flex flex-col text-zinc-950 dark:text-white">
            <div className="px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-between shrink-0">
              <h3 className="font-display font-bold text-lg">{t(language, 'sellItemCta')}</h3>
              <button
                type="button"
                onClick={() => setShowSellModal(false)}
                aria-label="Close listing form"
                className="p-1.5 rounded-xl text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white hover:bg-zinc-100 dark:hover:bg-zinc-900 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateSubmit} className="p-6 space-y-4 overflow-y-auto">
              <div>
                <label className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1.5">
                  Product Photos (Multiple Angles)
                </label>
                <input
                  ref={angleInputRef}
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={handleUploadAngle}
                  className="hidden"
                />
                <button
                  type="button"
                  onClick={() => angleInputRef.current?.click()}
                  className="px-3.5 py-2 text-xs font-bold bg-zinc-50 dark:bg-black text-zinc-950 dark:text-white border border-zinc-300 dark:border-zinc-700 hover:border-zinc-400 dark:hover:border-zinc-500 rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Upload Angle Photos ({newAngles.length}/4)</span>
                </button>
                {newAngles.length > 0 && (
                  <div className="grid grid-cols-4 gap-2 mt-2">
                    {newAngles.map((a, idx) => (
                      <div
                        key={idx}
                        className="border border-zinc-200 dark:border-zinc-800 rounded-xl overflow-hidden"
                      >
                        <img src={a.url} alt={a.label} className="w-full h-14 object-cover" />
                        <p className="text-[10px] text-zinc-500 dark:text-zinc-400 px-1 py-0.5 truncate">
                          {a.label}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div>
                <label
                  htmlFor="sell-title"
                  className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1"
                >
                  Title
                </label>
                <input
                  id="sell-title"
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="e.g. Calculus II Textbook or Laptop SSD Upgrade"
                  className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-black text-zinc-950 dark:text-white border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:border-zinc-950 dark:focus:border-white"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="sell-price"
                    className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1"
                  >
                    Price (ETB)
                  </label>
                  <input
                    id="sell-price"
                    type="number"
                    min="1"
                    value={newPrice}
                    onChange={(e) => setNewPrice(e.target.value)}
                    placeholder="1200"
                    className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-black text-zinc-950 dark:text-white border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:border-zinc-950 dark:focus:border-white"
                  />
                </div>
                <div>
                  <label
                    htmlFor="sell-unit"
                    className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1"
                  >
                    Unit Label
                  </label>
                  <input
                    id="sell-unit"
                    type="text"
                    value={newUnit}
                    onChange={(e) => setNewUnit(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-black text-zinc-950 dark:text-white border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:border-zinc-950 dark:focus:border-white"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="sell-cat"
                    className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1"
                  >
                    Category
                  </label>
                  <select
                    id="sell-cat"
                    value={newCategory}
                    onChange={(e) =>
                      setNewCategory(e.target.value as Exclude<MarketplaceCategory, 'All'>)
                    }
                    className="w-full px-3 py-2.5 text-sm bg-zinc-50 dark:bg-black text-zinc-950 dark:text-white border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:border-zinc-950 dark:focus:border-white"
                  >
                    {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label
                    htmlFor="sell-cond"
                    className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1"
                  >
                    Condition
                  </label>
                  <select
                    id="sell-cond"
                    value={newCondition}
                    onChange={(e) =>
                      setNewCondition(e.target.value as MarketplaceItem['condition'])
                    }
                    className="w-full px-3 py-2.5 text-sm bg-zinc-50 dark:bg-black text-zinc-950 dark:text-white border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:border-zinc-950 dark:focus:border-white"
                  >
                    <option value="New">New</option>
                    <option value="Like New">Like New</option>
                    <option value="Used - Good">Used - Good</option>
                    <option value="Campus Service">Campus Service</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="sell-desc"
                  className="block text-xs font-medium text-zinc-600 dark:text-zinc-400 mb-1"
                >
                  Description &amp; Pickup Gate
                </label>
                <textarea
                  id="sell-desc"
                  rows={3}
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-zinc-50 dark:bg-black text-zinc-950 dark:text-white border border-zinc-200 dark:border-zinc-800 rounded-xl focus:outline-none focus:border-zinc-950 dark:focus:border-white resize-none"
                />
              </div>

              {formError && <p className="text-xs text-red-600 dark:text-red-400">{formError}</p>}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowSellModal(false)}
                  className="px-4 py-2 text-sm font-medium text-zinc-500 hover:text-zinc-950 dark:text-zinc-400 dark:hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 text-sm font-bold bg-blue-600 text-white hover:bg-blue-700 rounded-xl cursor-pointer"
                >
                  Publish
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
