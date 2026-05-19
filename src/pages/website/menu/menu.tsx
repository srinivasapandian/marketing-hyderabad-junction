import { useState, useEffect, useCallback, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import './menu.css';
import OrderingBar from '../../../components/orderingBar/OrderingBar';
import CategoryFilter from '../../../components/categoryFilter/CategoryFilter';
import MenuGrid from '../../../components/menuGrid/MenuGrid';
import { useMenuData } from '../../../hooks/useMenuData';
import { setOrderTypeAction } from '../../../redux/cart/cartReducer';
import { toSlug } from '../../../utils/slugify';
import ClosedBar from '../../../components/ClosedBar/ClosedBar';
import ClosingSoonBar from '../../../components/ClosingSoonBar/ClosingSoonBar';
import type { MenuItem } from '../../../types';
import { buildStaticMenuPayload } from '../../../utils/staticMenuTransformer';

import PageBg from '../../../components/pageBg/PageBg';
import PageBanner from '../../../components/pageBanner/PageBanner';
import { BANNER_IMAGES } from '../../../components/pageBanner/bannerImages';

const staticMenuPayload = buildStaticMenuPayload();

function Menu() {
  const dispatch = useDispatch();
  const { categorySlug: urlCategorySlug } = useParams<{ categorySlug: string }>();

  const [availableNow, setAvailableNow] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Menu page is Pickup-only — ensure cart orderType is synced
  useEffect(() => {
    dispatch(setOrderTypeAction('Pickup'));
  }, [dispatch]);

  const {
    loading, error,
    sectionCats, grouped,
    exclusiveItems, hasExclusive, getCategoryCount,
    activeId,
    filterRef, pillsRef, sectionRefs,
    scrollToSection,
  } = useMenuData('Pickup', { availableNow, initialData: staticMenuPayload });

  // ── Scroll to section from URL param on initial load ─────────────────
  useEffect(() => {
    if (!urlCategorySlug || loading || !sectionCats.length) return;

    if (urlCategorySlug === 'todays-exclusive' && hasExclusive) {
      scrollToSection('exclusive');
      return;
    }
    const matched = sectionCats.find((cat) => toSlug(cat.name) === urlCategorySlug);
    if (matched) scrollToSection(matched.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [urlCategorySlug, loading]);

  // ── Category pill click → scroll only (no navigation — /menu/:slug hits MenuCategoryRouter)
  const handleCategorySelect = useCallback((catId: string) => {
    scrollToSection(catId);
  }, [scrollToSection]);

  // ── Flat item list for search suggestions (static data bypasses Redux store) ──
  const allMenuItems = useMemo(() => {
    const items: MenuItem[] = [];
    Object.values(grouped).forEach((group) => {
      items.push(...group.direct);
      Object.values(group.subCategories).forEach((sub) => items.push(...sub.items));
    });
    return items;
  }, [grouped]);

  // ── Search suggestion click → scroll directly to that item card
  const handleSuggestionSelect = useCallback((item: MenuItem) => {
    const itemId = String(item.id ?? item.itemId ?? '');
    setSearchQuery('');

    // Double rAF: let the dropdown close and DOM settle before measuring
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        const card = document.querySelector<HTMLElement>(`[data-item-id="${CSS.escape(itemId)}"]`);
        if (!card) return;

        const header    = document.querySelector<HTMLElement>('.header');
        const obBar     = document.querySelector<HTMLElement>('.ob-wrap');
        const catFilter = document.querySelector<HTMLElement>('.mn-filter-outer');
        const offset =
          (header?.offsetHeight    ?? 0) +
          (obBar?.offsetHeight     ?? 0) +
          (catFilter?.offsetHeight ?? 0) +
          16;

        const top = card.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: 'smooth' });

        card.classList.add('mic-highlight');
        setTimeout(() => card.classList.remove('mic-highlight'), 1600);
      });
    });
  }, []);

  return (
    <PageBg className="mn-page">
      <PageBanner title="Our Menu" backgroundImage={BANNER_IMAGES.menu} />
      <div className="mn-bg">
        <div className="mn-bg-scrim" />
        <OrderingBar
          orderType="Pickup"
          onOrderTypeChange={() => { }}
          availableNow={availableNow}
          onAvailableNowChange={setAvailableNow}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          hideOrderType
          menuItems={allMenuItems}
          sectionCats={sectionCats}
          hasExclusive={hasExclusive}
          getCategoryCount={getCategoryCount}
          onCategorySelect={handleCategorySelect}
          onSuggestionSelect={handleSuggestionSelect}
          activeId={activeId}
        />
        <CategoryFilter
          loading={loading}
          activeId={activeId}
          sectionCats={sectionCats}
          hasExclusive={hasExclusive}
          getCategoryCount={getCategoryCount}
          onSelect={handleCategorySelect}
          filterRef={filterRef}
          pillsRef={pillsRef}
          withOrderBar
        />
        <MenuGrid
          loading={loading}
          error={error}
          sectionCats={sectionCats}
          grouped={grouped}
          hasExclusive={hasExclusive}
          exclusiveItems={exclusiveItems}
          sectionRefs={sectionRefs}
        />
      </div>

      {/* Menu page is Pickup-only — always use Pickup ETA for closing-soon window */}
      <ClosingSoonBar orderType="Pickup" />
      <ClosedBar />
    </PageBg>
  );
}

export default Menu;
