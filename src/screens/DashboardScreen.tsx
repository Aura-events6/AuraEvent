import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  Pressable,
  Animated,
  StyleSheet,
  SafeAreaView,
  StatusBar,
  Modal,
  TextInput,
  Platform,
  useWindowDimensions,
  RefreshControl,
  ActivityIndicator,
  LayoutAnimation,
  UIManager,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import {
  Crown,
  Search,
  Coins,
  CheckCircle2,
  BookMarked,
  CalendarCheck,
  Send,
  FileText,
  X,
  Check,
  ChevronRight,
  MessageCircle,
  Sparkles,
} from 'lucide-react-native';
import { useNavigation } from '@react-navigation/native';
import { useAuth } from '../context/AuthContext';
import { colors, getThemeColors } from '../theme/colors';
import { glassStyles } from '../theme/glass';
import { spacing, layout } from '../theme/spacing';
import { radius } from '../theme/radius';
import { typography } from '../theme/typography';
import { getGoldGlowShadow } from '../theme/shadows';
import { OPTICAL_THEME } from '../theme/opticalSurfaceTokens';
import {
  fetchDashboardYearKPIs,
  fetchDashboardPendingDues,
  fetchDashboardTimeline,
} from '../services/dashboardService';
import { recordPayment } from '../services/khatabookService';
import { generateAndShareInvoicePdf } from '../services/pdfService';
import {
  ScreenBackground,
  OpticalCard,
  KPICard,
  AppCard,
  SectionHeader,
  StatusBadge,
  IconContainer,
} from '../components/common';
import {
  DashboardYearKPIs,
  DashboardDueCardItem,
  DashboardTimelineRowItem,
} from '../types/dashboard';
import { EmptyStateCard } from '../components/EmptyStateCard';
import { useRealtimeCalendar } from '../hooks/useRealtimeCalendar';
import { useBackOverlay } from '../hooks/useBackOverlay';
import {
  SkeletonShimmer,
  DashboardPaymentModal,
  SwipeableTimelineCard,
} from '../components/dashboard';
import { motionTokens } from '../theme/motion';

if (Platform.OS === 'android' && UIManager.setLayoutAnimationEnabledExperimental) {
  UIManager.setLayoutAnimationEnabledExperimental(true);
}

export const DashboardScreen: React.FC = () => {
  const navigation = useNavigation<any>();
  const { user, hall, theme } = useAuth();
  const isDark = theme === 'dark';
  const t = getThemeColors(isDark);

  const { width: windowWidth } = useWindowDimensions();
  const isMobile = windowWidth < 600;

  // Live Dashboard State
  const [kpis, setKpis] = useState<DashboardYearKPIs | null>(null);
  const [dues, setDues] = useState<DashboardDueCardItem[]>([]);
  const [timeline, setTimeline] = useState<DashboardTimelineRowItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [refreshing, setRefreshing] = useState<boolean>(false);
  const [isCollecting, setIsCollecting] = useState<boolean>(false);

  // Filter state for timeline
  const [timelineFilter, setTimelineFilter] = useState<'all' | 'events'>('all');

  // Modals state
  const [selectedDue, setSelectedDue] = useState<DashboardDueCardItem | null>(null);
  const [isCollectModalOpen, setIsCollectModalOpen] = useState<boolean>(false);
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState<boolean>(false);
  const [isSearchModalOpen, setIsSearchModalOpen] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [originCoords, setOriginCoords] = useState<{ x: number; y: number } | null>(null);

  // Wire screen-level modals to Central BackDispatcher (Rule 1)
  useBackOverlay(isWhatsAppModalOpen, () => setIsWhatsAppModalOpen(false));
  useBackOverlay(isSearchModalOpen, () => setIsSearchModalOpen(false));

  // Micro-interaction 6.2: Sticky Header Compression on Scroll
  const scrollY = useRef(new Animated.Value(0)).current;

  // Micro-interaction 2.4: Progressive Brand Emblem Blur-Up
  const emblemBlurAnim = useRef(new Animated.Value(1.06)).current;
  useEffect(() => {
    Animated.timing(emblemBlurAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: Platform.OS !== 'web',
    }).start();
  }, []);

  // Micro-interaction 3.3: Sliding Tab Indicator for Timeline Filter
  const timelineFilterAnim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    Animated.spring(timelineFilterAnim, {
      toValue: timelineFilter === 'all' ? 0 : 1,
      tension: 65,
      friction: 7,
      useNativeDriver: false,
    }).start();
  }, [timelineFilter]);

  // Micro-interaction 14/15: Animated Toast Slide-Up Banner
  const toastSlideAnim = useRef(new Animated.Value(40)).current;
  const toastFadeAnim = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (toastMessage) {
      toastSlideAnim.setValue(40);
      toastFadeAnim.setValue(0);
      Animated.parallel([
        Animated.spring(toastSlideAnim, {
          toValue: 0,
          tension: 70,
          friction: 8,
          useNativeDriver: Platform.OS !== 'web',
        }),
        Animated.timing(toastFadeAnim, {
          toValue: 1,
          duration: 180,
          useNativeDriver: Platform.OS !== 'web',
        }),
      ]).start();
    }
  }, [toastMessage]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  /**
   * Loads live dashboard data from PostgreSQL
   */
  const loadDashboardData = useCallback(
    async (isSilent = false) => {
      try {
        if (!isSilent) setLoading(true);

        const currentHallId = hall?.id || (user as any)?.hallId;

        const [kpiRes, duesRes, timelineRes] = await Promise.all([
          fetchDashboardYearKPIs(currentHallId),
          fetchDashboardPendingDues(currentHallId),
          fetchDashboardTimeline(currentHallId),
        ]);

        setKpis(kpiRes);
        setDues(duesRes);
        setTimeline(timelineRes);
      } catch (err) {
        console.warn('[DashboardScreen] Error loading dashboard data:', err);
      } finally {
        if (!isSilent) setLoading(false);
        setRefreshing(false);
      }
    },
    [hall?.id, (user as any)?.hallId]
  );

  // Mount effect
  useEffect(() => {
    loadDashboardData(false);
  }, [loadDashboardData]);

  // Pull-to-refresh
  const handlePullRefresh = () => {
    setRefreshing(true);
    loadDashboardData(true);
  };

  // Realtime Live Sync: auto-refresh when booking or payment occurs
  useRealtimeCalendar(hall?.id || (user as any)?.hallId, () => {
    loadDashboardData(true);
  });

  // Micro-interaction 3.1: Coordinate-aware Collect Trigger
  const openCollectModal = (item: DashboardDueCardItem, e?: any) => {
    setSelectedDue(item);
    if (e && e.nativeEvent) {
      setOriginCoords({
        x: e.nativeEvent.pageX || windowWidth / 2,
        y: e.nativeEvent.pageY || 300,
      });
    } else {
      setOriginCoords(null);
    }
    setIsCollectModalOpen(true);
  };

  // Helper: 2-letter uppercase initials for customer avatar badges
  const getInitials = (name: string) => {
    const clean = (name || 'GU').trim();
    const parts = clean.split(/\s+/).filter(Boolean);
    if (parts.length >= 2) {
      return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
    }
    return clean.slice(0, 2).toUpperCase();
  };

  // Micro-interaction 2.3 & 5.2: Optimistic UI Insertion + FLIP Layout Reflow
  const handleConfirmPaymentModal = async (
    val: number,
    mode: 'UPI' | 'Cash' | 'Card' | 'Credit',
    noteText: string,
    isSplit: boolean
  ) => {
    if (!selectedDue) return;

    // 1. FLIP Layout Reflow: animate removal of card
    LayoutAnimation.configureNext(LayoutAnimation.Presets.easeInEaseOut);
    setDues(prev => prev.filter(d => d.id !== selectedDue.id));

    // 2. Optimistic Timeline row prepend
    const nowTime = new Date().toLocaleTimeString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });
    const newRow: DashboardTimelineRowItem = {
      id: `opt-${Date.now()}`,
      bookingId: selectedDue.bookingId,
      timeLabel: `Today ${nowTime}`,
      primaryTime: 'Today',
      secondaryTime: nowTime,
      title: `${mode} Payment`,
      subtitle: selectedDue.customerName,
      category: 'payments',
      amount: `+₹${val.toLocaleString('en-IN')}`,
    };
    setTimeline(prev => [newRow, ...prev]);

    // 3. Optimistic live KPI ticker update
    setKpis(prev => {
      if (!prev) return prev;
      const newCollected = prev.collectedRevenue + val;
      const newPending = Math.max(0, prev.pendingDueAmount - val);
      const newPendingCount = Math.max(0, prev.pendingDueCount - 1);
      return {
        ...prev,
        collectedRevenue: newCollected,
        pendingDueAmount: newPending,
        pendingDueCount: newPendingCount,
        formatted: {
          ...prev.formatted,
          collectedRevenue: `₹${(newCollected / 100000).toFixed(1)}L`,
          pendingDue: `₹${(newPending / 100000).toFixed(2)}L`,
          pendingSub: newPendingCount > 0 ? `${newPendingCount} Unpaid →` : 'All Settled ✓',
        },
      };
    });

    showToast(`Collected ₹${val.toLocaleString('en-IN')} via ${mode}`);

    // 4. Authoritative backend RPC
    try {
      await recordPayment({
        bookingId: selectedDue.bookingId,
        amount: val,
        paymentMode: mode.toLowerCase() as any,
        notes: noteText || undefined,
      });
      await loadDashboardData(true);
    } catch (err) {
      console.warn('Payment recording error:', err);
      await loadDashboardData(true);
    }
  };

  // WhatsApp Reminder modal handlers
  const openWhatsAppModal = (item: DashboardDueCardItem) => {
    setSelectedDue(item);
    setIsWhatsAppModalOpen(true);
  };

  const handleSendWhatsApp = async () => {
    if (!selectedDue) return;
    setIsWhatsAppModalOpen(false);
    const parseAmount = (val?: string) => Number((val || '0').replace(/[^0-9.]/g, '')) || 0;
    const totalContractNum = parseAmount(selectedDue.totalContract);
    const advancePaidNum = parseAmount(selectedDue.advancePaid);
    const balanceDueNum = selectedDue.rawDue || Math.max(0, totalContractNum - advancePaidNum);

    const res = await generateAndShareInvoicePdf({
      billNumber: `${hall?.billPrefix || 'BILL-'}${selectedDue.bookingId.slice(0, 6).toUpperCase()}`,
      hallName: hall?.name || user?.hallName || 'Function Hall',
      hallPhone: hall?.phone || null,
      hallAddress: hall?.address || null,
      hallGst: hall?.gstNumber || null,
      customerName: selectedDue.customerName,
      customerMobile: selectedDue.phone,
      eventType: selectedDue.eventType,
      eventDate: selectedDue.rawDate || selectedDue.eventDate,
      slot: selectedDue.slot,
      basePrice: totalContractNum,
      totalContract: totalContractNum,
      totalPaid: advancePaidNum,
      balanceDue: balanceDueNum,
      currencySymbol: hall?.currency_symbol || '₹',
    });

    if (res.success) {
      showToast('PDF Bill ready to share');
    }
  };

  // Filtered timeline rows
  const filteredTimeline = timeline.filter(item => {
    if (timelineFilter === 'events') return item.category === 'events';
    return true;
  });

  // Max-4 overdue/pending cards constraint
  const displayedDues = dues.slice(0, 4);

  // Micro-interaction 6.2: Header Compression interpolations (4px grid)
  const headerPadding = scrollY.interpolate({
    inputRange: [0, 50],
    outputRange: [12, 8],
    extrapolate: 'clamp',
  });
  const emblemScale = scrollY.interpolate({
    inputRange: [0, 50],
    outputRange: [1, 0.88],
    extrapolate: 'clamp',
  });

  return (
    <ScreenBackground isDark={isDark}>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle={isDark ? 'light-content' : 'dark-content'} />

      {/* 1. HEADER: BRAND EMBLEM + SPOTLIGHT SEARCH */}
      <View
        style={[
          styles.headerWrapper,
          {
            paddingTop: Platform.OS === 'android' ? 26 : 10,
            paddingHorizontal: isMobile ? 16 : 24,
          },
        ]}
      >
        <OpticalCard
          isDark={isDark}
          radius={OPTICAL_THEME.layout.cardRadius}
          padding={0}
          style={styles.headerOuterCard}
        >
          <Animated.View
            style={[
              styles.headerContainer,
              { paddingVertical: headerPadding },
            ]}
          >
            <View style={styles.brandRow}>
              <Animated.View
                style={{
                  transform: [
                    { scale: emblemScale },
                    { scale: emblemBlurAnim },
                  ],
                }}
              >
                <LinearGradient
                  colors={isDark ? colors.goldGradientDark : colors.goldGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.headerEmblem}
                >
                  <Crown size={20} color="#FFFFFF" strokeWidth={2.3} />
                </LinearGradient>
              </Animated.View>
              <View style={styles.brandTextCol}>
                <Text
                  numberOfLines={1}
                  ellipsizeMode="tail"
                  style={[styles.headerTitle, { color: t.text }]}
                >
                  {hall?.name || user?.hallName || 'Royal Palace'}
                </Text>
                <Text numberOfLines={1} style={[styles.headerSubtitle, { color: t.textMuted }]}>
                  {new Date().toLocaleString('en-US', { month: 'short' })} {new Date().getFullYear()} • Operations
                </Text>
              </View>
            </View>

            {/* SEARCH BAR AT THE HEADER (.control-surface) */}
            <Pressable
              onPress={() => navigation.navigate('Search')}
              style={({ pressed }) => [
                styles.headerSearchBar,
                {
                  backgroundColor: t.controlSurface,
                  borderColor: t.controlBorder,
                  transform: [{ scale: pressed ? OPTICAL_THEME.layout.pressScale : 1 }],
                },
              ]}
              accessibilityRole="button"
              accessibilityLabel="Search bookings, directory and clients"
            >
              <Search size={15} color={t.goldText} strokeWidth={2.4} />
              <Text style={[styles.headerSearchText, { color: t.text }]}>
                Search
              </Text>
            </Pressable>
          </Animated.View>
        </OpticalCard>
      </View>

      <Animated.ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event(
          [{ nativeEvent: { contentOffset: { y: scrollY } } }],
          { useNativeDriver: false }
        )}
        scrollEventThrottle={16}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handlePullRefresh}
            tintColor={isDark ? colors.gold[400] : colors.gold[600]}
            colors={[colors.gold[500]]}
          />
        }
      >

        {/* 2. 4 SIDE-BY-SIDE KPI CARDS WITH ROLLING TICKERS & SHIMMER */}
        <View style={styles.kpiGrid}>
          {/* KPI 1: Expected Revenue */}
          <KPICard
            label="Expected"
            numericValue={kpis?.expectedRevenue}
            isCurrency
            value={kpis ? kpis.formatted.expectedRevenue : '...'}
            subtitle={kpis ? kpis.formatted.expectedBookings : '...'}
            icon={Coins}
            variant="gold"
            loading={loading || refreshing}
            isDark={isDark}
            onPress={() => navigation.navigate('Analytics')}
            accessibilityLabel="View executive financial analytics"
            style={styles.kpiCardCell}
          />

          {/* KPI 2: Collected Revenue */}
          <KPICard
            label="Collected"
            numericValue={kpis?.collectedRevenue}
            isCurrency
            value={kpis ? kpis.formatted.collectedRevenue : '...'}
            subtitle={kpis ? kpis.formatted.collectedPercentage : '...'}
            icon={CheckCircle2}
            variant="emerald"
            loading={loading || refreshing}
            isDark={isDark}
            style={styles.kpiCardCell}
          />

          {/* KPI 3: Pending Balance (Khatabook) */}
          <KPICard
            label="Pending Due"
            numericValue={kpis?.pendingDueAmount}
            isCurrency
            value={kpis ? kpis.formatted.pendingDue : '...'}
            subtitle={kpis ? kpis.formatted.pendingSub : '...'}
            icon={BookMarked}
            variant={(kpis?.pendingDueAmount || 0) === 0 ? 'emerald' : 'amber'}
            loading={loading || refreshing}
            isDark={isDark}
            onPress={() => navigation.navigate('Khatabook')}
            accessibilityLabel="Open Khatabook dues management"
            style={styles.kpiCardCell}
          />

          {/* KPI 4: Functions Done */}
          <KPICard
            label="Completed"
            numericValue={kpis?.completedCount}
            value={kpis ? kpis.formatted.completedCount : '...'}
            subtitle={kpis ? kpis.formatted.upcomingCount : '...'}
            subtitleVariant="neutral"
            icon={CalendarCheck}
            variant="gold"
            loading={loading || refreshing}
            isDark={isDark}
            style={styles.kpiCardCell}
          />
        </View>

        {/* 3. CARD CAROUSEL: PENDING DUES (MAX 4 OVERDUES + VIEW ALL) */}
        <SectionHeader
          title="Pending Dues"
          count={dues.length}
          badgeVariant="gold"
          actionLabel="View All Bookings →"
          onPressAction={() => navigation.navigate('Calendar')}
          isDark={isDark}
        />

        {/* Carousel Content or Bespoke Empty/Settled State Seal */}
        {dues.length === 0 ? (
          <AppCard variant="glass" padding="lg" isDark={isDark} style={styles.settledDuesCard}>
            <IconContainer variant="emerald" size="lg" isDark={isDark} style={styles.settledCheckBadge}>
              <Check size={24} color={t.emeraldText} strokeWidth={2.8} />
            </IconContainer>
            <Text style={[typography.screenTitle, { color: t.text, textAlign: 'center', fontSize: 15 }]}>
              All Customer Dues Settled!
            </Text>
            <Text style={[typography.subtitle, { color: t.textMuted, textAlign: 'center', marginTop: 4 }]}>
              Zero pending balances in your Khatabook.
            </Text>
          </AppCard>
        ) : (
          <View style={{ position: 'relative' }}>
            <SkeletonShimmer active={loading || refreshing} borderRadius={radius.xl} />
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={styles.duesCarousel}
              snapToInterval={292}
              snapToAlignment="start"
              decelerationRate="fast"
            >
              {/* Max 4 Cards Rendered with Strict Design System */}
              {displayedDues.map(item => {
                const isOverdue = item.status === 'Overdue';
                return (
                  <AppCard key={item.id} variant="glass" padding="lg" isDark={isDark} style={styles.dueCard}>
                    {/* Row 1: Status Pill + Date */}
                    <View style={styles.dueCardTop}>
                      <StatusBadge
                        label={item.status}
                        variant={isOverdue ? 'rose' : 'amber'}
                        size="sm"
                        dot={isOverdue}
                        isDark={isDark}
                      />
                      <Text style={[typography.subtitle, { color: t.textMuted, fontVariant: ['tabular-nums'] }]}>
                        {item.eventDate}
                      </Text>
                    </View>

                    {/* Row 2: 44x44 Gold Initials Avatar + Customer Name & Event Subtitle */}
                    <View style={styles.dueProfileRow}>
                      <IconContainer variant="gold" size="sm" isDark={isDark} style={styles.dueAvatarBox}>
                        <Text style={[typography.caption, { color: t.goldText, fontWeight: '700' }]}>
                          {getInitials(item.customerName)}
                        </Text>
                      </IconContainer>
                      <View style={styles.dueProfileTextCol}>
                        <Text style={[typography.cardTitle, { color: t.text }]} numberOfLines={1}>
                          {item.customerName}
                        </Text>
                        <Text style={[typography.subtitle, { color: t.textSecondary, marginTop: 2 }]} numberOfLines={1}>
                          {item.eventType}
                        </Text>
                      </View>
                    </View>

                    {/* Row 3: Hairline Gold Divider + Tabular Price */}
                    <View style={[styles.dueDivider, { borderTopColor: t.divider }]}>
                      <Text style={[typography.subtitle, { color: t.textMuted }]}>Due</Text>
                      <Text style={[typography.kpiValue, { fontSize: 20, color: t.text }]}>
                        {item.dueAmount}
                      </Text>
                    </View>

                    {/* Row 4: 44px Metallic Champagne Collect CTA + 44x44 Emerald Share/WhatsApp */}
                    <View style={styles.dueActionsRow}>
                      <Pressable
                        onPress={(e) => openCollectModal(item, e)}
                        style={({ pressed }) => [
                          styles.collectBtnWrapper,
                          getGoldGlowShadow(),
                          { transform: [{ scale: pressed ? 0.965 : 1 }] },
                        ]}
                        accessibilityRole="button"
                        accessibilityLabel={`Collect payment from ${item.customerName}`}
                      >
                        <LinearGradient
                          colors={isDark ? colors.goldGradientDark : colors.goldGradient}
                          start={{ x: 0, y: 0 }}
                          end={{ x: 1, y: 1 }}
                          style={styles.collectBtn}
                        >
                          <Text style={[typography.buttonCompact, { color: colors.onGold }]}>Collect</Text>
                        </LinearGradient>
                      </Pressable>

                      <Pressable
                        onPress={() => openWhatsAppModal(item)}
                        style={({ pressed }) => [
                          styles.whatsappBtn,
                          {
                            backgroundColor: t.emeraldPillBg,
                            transform: [{ scale: pressed ? OPTICAL_THEME.layout.pressScale : 1 }],
                          },
                        ]}
                        accessibilityRole="button"
                        accessibilityLabel={`Share PDF bill with ${item.customerName}`}
                      >
                        <MessageCircle size={19} color={t.emeraldText} strokeWidth={2.2} />
                      </Pressable>
                    </View>
                  </AppCard>
                );
              })}

              {/* Sleek Carousel Tail Card -> Navigates to Bookings Calendar */}
              <AppCard
                variant="glass"
                padding="md"
                isDark={isDark}
                onPress={() => navigation.navigate('Calendar')}
                accessibilityLabel="Open all bookings in master calendar"
                style={styles.viewAllTailCard}
              >
                <View
                  style={[
                    styles.viewAllTailIconCircle,
                    {
                      backgroundColor: t.goldPillBg,
                    },
                  ]}
                >
                  <ChevronRight size={20} color={t.goldText} strokeWidth={2.5} />
                </View>
                <Text style={[typography.overline, { color: t.goldText, fontSize: 9, textAlign: 'center' }]}>
                  MASTER SCHEDULE
                </Text>
                <Text style={[typography.cardTitle, { color: t.text, fontSize: 13, textAlign: 'center' }]}>
                  View All Bookings
                </Text>
                <Text style={[typography.micro, { color: t.textMuted, textAlign: 'center', marginTop: 2, fontWeight: '500' }]}>
                  {dues.length > 4
                    ? `+${dues.length - 4} more dues in ledger`
                    : 'Explore calendar slots'}
                </Text>
              </AppCard>
            </ScrollView>
          </View>
        )}

        {/* 4. COMPLETED TIMELINE (LEFT-RAIL CHRONOLOGICAL) */}
        <SectionHeader
          title="Timeline"
          isDark={isDark}
          style={styles.timelineHeader}
          rightElement={
            <View
              style={[
                styles.filterCapsule,
                {
                  backgroundColor: t.controlSurface,
                  borderColor: t.controlBorder,
                },
              ]}
            >
              <Animated.View
                pointerEvents="none"
                style={[
                  styles.slidingFilterPill,
                  getGoldGlowShadow(),
                  {
                    left: timelineFilterAnim.interpolate({
                      inputRange: [0, 1],
                      outputRange: ['2.5%', '50%'],
                    }),
                  },
                ]}
              >
                <LinearGradient
                  colors={isDark ? colors.goldGradientDark : colors.goldGradient}
                  start={{ x: 0, y: 0 }}
                  end={{ x: 1, y: 1 }}
                  style={styles.slidingFilterPillGradient}
                />
              </Animated.View>

              <Pressable
                onPress={() => setTimelineFilter('all')}
                style={({ pressed }) => [
                  styles.filterTab,
                  { transform: [{ scale: pressed ? 0.96 : 1 }] },
                ]}
                accessibilityRole="tab"
                accessibilityState={{ selected: timelineFilter === 'all' }}
              >
                <Text
                  style={[
                    styles.filterTabText,
                    {
                      color: timelineFilter === 'all' ? colors.onGold : t.textSecondary,
                      fontWeight: timelineFilter === 'all' ? '700' : '600',
                    },
                  ]}
                >
                  All
                </Text>
              </Pressable>

              <Pressable
                onPress={() => setTimelineFilter('events')}
                style={({ pressed }) => [
                  styles.filterTab,
                  { transform: [{ scale: pressed ? 0.96 : 1 }] },
                ]}
                accessibilityRole="tab"
                accessibilityState={{ selected: timelineFilter === 'events' }}
              >
                <Text
                  style={[
                    styles.filterTabText,
                    {
                      color: timelineFilter === 'events' ? colors.onGold : t.textSecondary,
                      fontWeight: timelineFilter === 'events' ? '700' : '600',
                    },
                  ]}
                >
                  Events
                </Text>
              </Pressable>
            </View>
          }
        />

        {/* 6.1 Vertical Connected Railway Timeline with Swipe-to-Action Gestures */}
        {filteredTimeline.length === 0 ? (
          <EmptyStateCard
            variant="timeline-empty"
            onAction={() => navigation.navigate('Calendar')}
            style={{ marginTop: 6 }}
          />
        ) : (
          <View style={styles.timelineList}>
            <SkeletonShimmer active={loading || refreshing} borderRadius={16} />
            {filteredTimeline.map((item, idx) => (
              <SwipeableTimelineCard
                key={item.id}
                item={item}
                isLast={idx === filteredTimeline.length - 1}
                isDark={isDark}
                onAction={timelineItem => {
                  if (timelineItem.bookingId) {
                    navigation.navigate('BookingDetails', {
                      bookingId: timelineItem.bookingId,
                    });
                  } else if (timelineItem.billNumber) {
                    showToast(`Bill #${timelineItem.billNumber} opened`);
                  } else {
                    showToast(`Receipt for ${timelineItem.title} accessed`);
                  }
                }}
              />
            ))}
          </View>
        )}

      </Animated.ScrollView>

      {/* 14/15. ANIMATED TOAST SLIDE-UP BANNER */}
      {toastMessage ? (
        <Animated.View
          style={[
            styles.toastContainer,
            {
              opacity: toastFadeAnim,
              transform: [{ translateY: toastSlideAnim }],
            },
          ]}
          pointerEvents="none"
        >
          <OpticalCard isDark={isDark} radius={20} padding={0} style={styles.toastCard}>
            <CheckCircle2 size={16} color={t.emeraldText} />
            <Text style={[styles.toastText, { color: t.text }]}>{toastMessage}</Text>
          </OpticalCard>
        </Animated.View>
      ) : null}

      {/* 2.2 & 3.1 & 3.4 & 4.1 HIGH-FIDELITY DASHBOARD PAYMENT MODAL */}
      <DashboardPaymentModal
        visible={isCollectModalOpen}
        selectedDue={selectedDue}
        onClose={() => setIsCollectModalOpen(false)}
        onConfirm={handleConfirmPaymentModal}
        isDark={isDark}
        originCoords={originCoords}
      />

      {/* WHATSAPP REMINDER MODAL */}
      <Modal
        visible={isWhatsAppModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsWhatsAppModalOpen(false)}
      >
        <View style={[styles.modalOverlay, { backgroundColor: t.backdrop }]}>
          <View style={[styles.modalCard, glassStyles.getModalStyle(isDark)]}>
            <View style={styles.modalHeader}>
              <Text style={[typography.screenTitle, { color: t.text }]}>Share PDF Invoice</Text>
              <Pressable
                onPress={() => setIsWhatsAppModalOpen(false)}
                style={({ pressed }) => [{ transform: [{ scale: pressed ? 0.90 : 1 }] }]}
                hitSlop={8}
              >
                <X size={20} color={t.textMuted} />
              </Pressable>
            </View>

            <Text style={[typography.body, styles.modalSubtitle, { color: t.textMuted }]}>
              Customer: <Text style={{ fontWeight: '700', color: t.text }}>{selectedDue?.customerName}</Text> ({selectedDue?.phone})
            </Text>

            <View style={[styles.waPreviewBox, { backgroundColor: t.subcard, borderWidth: 1, borderColor: t.subcardBorder }]}>
              <Text style={[typography.subtitle, { color: t.text }]}>
                {`A formatted PDF bill for ${selectedDue?.eventType} (${selectedDue?.eventDate}) showing Total Contract ${selectedDue?.totalContract}, Paid ${selectedDue?.advancePaid}, and Pending Due ${selectedDue?.dueAmount} will be generated and opened in your Android share sheet.`}
              </Text>
            </View>

            <Pressable
              onPress={handleSendWhatsApp}
              style={({ pressed }) => [
                { marginTop: spacing.xl },
                getGoldGlowShadow(),
                { transform: [{ scale: pressed ? 0.965 : 1 }] },
              ]}
            >
              <LinearGradient
                colors={isDark ? colors.goldGradientDark : colors.goldGradient}
                style={styles.modalPrimaryBtn}
              >
                <FileText size={16} color={colors.onGold} style={{ marginRight: 6 }} />
                <Text style={[typography.buttonPrimary, { color: colors.onGold }]}>
                  Generate & Share PDF Bill
                </Text>
              </LinearGradient>
            </Pressable>
          </View>
        </View>
      </Modal>

      {/* SPOTLIGHT SEARCH MODAL */}
      <Modal
        visible={isSearchModalOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsSearchModalOpen(false)}
      >
        <View style={[styles.modalOverlay, { backgroundColor: t.backdrop }]}>
          <View style={[styles.modalCard, glassStyles.getModalStyle(isDark)]}>
            <View style={styles.modalHeader}>
              <Text style={[typography.screenTitle, { color: t.text }]}>Spotlight Search</Text>
              <Pressable
                onPress={() => setIsSearchModalOpen(false)}
                style={({ pressed }) => [{ transform: [{ scale: pressed ? 0.90 : 1 }] }]}
                hitSlop={8}
              >
                <X size={20} color={t.textMuted} />
              </Pressable>
            </View>

            <View style={[styles.searchInputRow, glassStyles.getInputStyle(isDark)]}>
              <Search size={18} color={t.goldText} />
              <TextInput
                value={searchQuery}
                onChangeText={setSearchQuery}
                placeholder="Search customer, booking ID, bill..."
                placeholderTextColor={t.textSubtle}
                style={[styles.spotlightInput, { color: t.text }]}
                autoFocus
              />
            </View>

            <Text style={[typography.overline, styles.searchQuickHeader, { color: t.textMuted }]}>
              Recent Bookings
            </Text>
            {dues.slice(0, 3).map(due => (
              <Pressable
                key={due.id}
                onPress={(e) => {
                  setIsSearchModalOpen(false);
                  openCollectModal(due, e);
                }}
                style={({ pressed }) => [
                  styles.searchResultRow,
                  { borderBottomColor: t.divider, transform: [{ scale: pressed ? 0.98 : 1 }] },
                ]}
              >
                <View>
                  <Text style={[typography.cardTitle, { fontSize: 13, color: t.text }]}>{due.customerName}</Text>
                  <Text style={[typography.caption, { color: t.textMuted, marginTop: 2 }]}>{due.eventType} • {due.eventDate}</Text>
                </View>
                <Text
                  style={[
                    typography.cardTitle,
                    {
                      fontSize: 13,
                      fontVariant: ['tabular-nums'],
                      color: due.status === 'Overdue' ? t.roseText : t.goldText,
                    },
                  ]}
                >
                  {due.dueAmount}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  </ScreenBackground>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  headerWrapper: {
    width: '100%',
    maxWidth: 800,
    alignSelf: 'center',
    marginBottom: 6,
  },
  headerOuterCard: {
    borderRadius: OPTICAL_THEME.layout.cardRadius,
  },
  headerContainer: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  brandRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    flex: 1,
    minWidth: 0,
    marginRight: 12,
  },
  headerEmblem: {
    width: 44,
    height: 44,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#B8863B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 4,
    flexShrink: 0,
  },
  brandTextCol: {
    justifyContent: 'center',
    flex: 1,
    minWidth: 0,
  },
  headerTitle: {
    fontSize: 16,
    fontWeight: '800',
    letterSpacing: -0.3,
    flexShrink: 1,
  },
  headerSubtitle: {
    fontSize: 11,
    fontWeight: '500',
    marginTop: 1,
  },
  headerSearchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    height: 44,
    paddingHorizontal: 14,
    borderRadius: 16,
    borderWidth: 1.5,
    flexShrink: 0,
  },
  headerSearchText: {
    fontSize: 12,
    fontWeight: '600',
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchPill: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: 14,
    gap: 6,
  },
  searchPillText: {
    fontSize: 12,
    fontWeight: '600',
  },
  scrollContent: {
    paddingHorizontal: 16,
    paddingBottom: 120,
  },
  kpiGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    rowGap: OPTICAL_THEME.layout.kpiRowGap,
    marginBottom: OPTICAL_THEME.layout.sectionGap,
  },
  kpiCardCell: {
    width: OPTICAL_THEME.layout.kpiCellWidth,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
    paddingHorizontal: 2,
  },
  sectionTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    letterSpacing: -0.3,
  },
  countBadge: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  countBadgeText: {
    fontSize: 11,
    fontWeight: '700',
    fontVariant: ['tabular-nums'],
  },
  carouselHint: {
    fontSize: 11,
    fontWeight: '600',
  },
  viewAllHeaderBtn: {
    paddingVertical: 4,
    paddingHorizontal: 6,
  },
  duesCarousel: {
    gap: 14,
    paddingBottom: 8,
  },
  dueCard: {
    width: 278,
    padding: 20,
    borderRadius: 24,
    justifyContent: 'space-between',
  },
  dueCardTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  dueBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: 999,
  },
  dueBadgeDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
  },
  dueBadgeText: {
    fontSize: 10,
    fontWeight: '700',
  },
  dueDate: {
    fontSize: 12,
    fontWeight: '500',
    fontVariant: ['tabular-nums'],
  },
  dueProfileRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  dueAvatarBox: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  dueAvatarText: {
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.3,
  },
  dueProfileTextCol: {
    flex: 1,
    minWidth: 0,
  },
  dueCustomer: {
    fontSize: 14,
    fontWeight: '700',
  },
  dueEvent: {
    fontSize: 12,
    fontWeight: '500',
    marginTop: 2,
  },
  dueDivider: {
    borderTopWidth: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'baseline',
    marginVertical: 14,
    paddingTop: 12,
  },
  dueAmountLabel: {
    fontSize: 12,
    fontWeight: '500',
  },
  dueAmountValue: {
    fontSize: 20,
    fontWeight: '700',
    letterSpacing: -0.3,
    fontVariant: ['tabular-nums'],
  },
  dueActionsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  collectBtnWrapper: {
    flex: 1,
    height: 44,
    borderRadius: 12,
    shadowColor: '#B8863B',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.38,
    shadowRadius: 10,
    elevation: 4,
  },
  collectBtn: {
    flex: 1,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
  },
  collectBtnText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.2,
  },
  whatsappBtn: {
    width: 44,
    height: 44,
    borderRadius: 12,
    justifyContent: 'center',
    alignItems: 'center',
    flexShrink: 0,
  },
  viewAllTailCard: {
    width: 170,
    padding: 16,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 4,
  },
  viewAllTailIconCircle: {
    width: 44,
    height: 44,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 8,
  },
  viewAllTailOverline: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 1.2,
    textAlign: 'center',
  },
  viewAllTailTitle: {
    fontSize: 13,
    fontWeight: '700',
    textAlign: 'center',
  },
  viewAllTailSub: {
    fontSize: 10,
    fontWeight: '500',
    textAlign: 'center',
    marginTop: 2,
  },
  settledDuesCard: {
    borderRadius: 26,
    paddingVertical: 26,
    paddingHorizontal: 20,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 12,
  },
  settledCheckBadge: {
    width: 48,
    height: 48,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  settledDuesTitle: {
    fontSize: 15,
    fontWeight: '700',
    textAlign: 'center',
  },
  settledDuesSub: {
    fontSize: 12,
    fontWeight: '500',
    textAlign: 'center',
    marginTop: 4,
    opacity: 0.7,
  },
  timelineHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 16,
    marginBottom: 12,
    paddingHorizontal: 2,
  },
  chronBadge: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 10,
  },
  chronBadgeText: {
    fontSize: 9,
    fontWeight: '700',
  },
  filterCapsule: {
    position: 'relative',
    flexDirection: 'row',
    height: 44,
    padding: 4,
    borderRadius: 999,
    borderWidth: 1.5,
    minWidth: 152,
    alignItems: 'center',
  },
  slidingFilterPill: {
    position: 'absolute',
    top: 4,
    bottom: 4,
    width: '47.5%',
    borderRadius: 999,
    shadowColor: '#B8863B',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.35,
    shadowRadius: 8,
    elevation: 3,
  },
  slidingFilterPillGradient: {
    flex: 1,
    borderRadius: 999,
  },
  filterTab: {
    flex: 1,
    height: 36,
    borderRadius: 999,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  filterTabText: {
    fontSize: 12,
    fontWeight: '600',
  },
  timelineList: {
    marginTop: 4,
  },
  timelineRow: {
    flexDirection: 'row',
    marginBottom: 10,
    minHeight: 58,
  },
  timelineLeftTime: {
    width: 65,
    paddingTop: 8,
    alignItems: 'flex-end',
    paddingRight: 8,
  },
  timelineTimePrimary: {
    fontSize: 11,
    fontWeight: '700',
  },
  timelineTimeSecondary: {
    fontSize: 9,
    fontWeight: '500',
    marginTop: 2,
  },
  timelineRailContainer: {
    width: 24,
    alignItems: 'center',
  },
  railSpine: {
    width: 2,
    flex: 1,
  },
  railNode: {
    width: 16,
    height: 16,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 2,
  },
  timelineCard: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 10,
    marginLeft: 6,
  },
  timelineCardContent: {
    flex: 1,
    marginRight: 8,
  },
  timelineCardTitle: {
    fontSize: 12,
    fontWeight: '700',
  },
  timelineCardSubtitle: {
    fontSize: 10,
    fontWeight: '500',
    marginTop: 2,
  },
  billButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
  },
  billButtonText: {
    fontSize: 10,
    fontWeight: '700',
  },
  timelineAmountBadge: {
    fontSize: 12,
    fontWeight: '800',
  },
  toastContainer: {
    position: 'absolute',
    bottom: 20,
    left: 20,
    right: 20,
    alignItems: 'center',
  },
  toastCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 20,
  },
  toastText: {
    fontSize: 12,
    fontWeight: '600',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    padding: 24,
  },
  modalCard: {
    padding: 22,
    borderRadius: 26,
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '800',
  },
  modalSubtitle: {
    fontSize: 13,
    marginBottom: 16,
  },
  modalInputGroup: {
    marginBottom: 10,
  },
  modalInputLabel: {
    fontSize: 12,
    fontWeight: '600',
    marginBottom: 6,
  },
  modalTextInput: {
    height: 48,
    paddingHorizontal: 14,
    fontSize: 16,
    fontWeight: '700',
  },
  modeChipsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
  },
  modeChip: {
    flex: 1,
    paddingVertical: 10,
    borderRadius: 12,
    alignItems: 'center',
  },
  modeChipText: {
    fontSize: 12,
    fontWeight: '700',
  },
  modalPrimaryBtn: {
    height: 48,
    borderRadius: 14,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalPrimaryBtnText: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '700',
  },
  waPreviewBox: {
    padding: 14,
    borderRadius: 14,
    marginTop: 8,
  },
  waPreviewText: {
    fontSize: 12,
    lineHeight: 18,
  },
  searchInputRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    height: 48,
    gap: 8,
    marginBottom: 14,
  },
  spotlightInput: {
    flex: 1,
    fontSize: 14,
  },
  searchQuickHeader: {
    fontSize: 11,
    fontWeight: '700',
    textTransform: 'uppercase',
    marginBottom: 8,
  },
  searchResultRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(198,151,73,0.1)',
  },
  searchResultTitle: {
    fontSize: 13,
    fontWeight: '700',
  },
  searchResultSub: {
    fontSize: 11,
    marginTop: 2,
  },
  searchResultAmount: {
    fontSize: 13,
    fontWeight: '700',
  },
});
