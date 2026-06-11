import { useMemo, useRef, useState } from 'react';
import {
  Animated,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StyleSheet,
  useWindowDimensions,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { Calculator } from '@/components/home/Calculator';
import { DrawerMenu } from '@/components/home/DrawerMenu';
import { DropdownPicker } from '@/components/home/DropdownPicker';
import { HomeHeader } from '@/components/home/HomeHeader';
import { ScrollLoading } from '@/components/home/ScrollLoading';
import { OnPressButtons } from '@/components/home/OnPressButtons';
import { ModalDialog } from '@/components/home/ModalDialog';
import { ScrollTopButton } from '@/components/home/ScrollTopButton';
import { StackNavigation } from '@/components/home/StackNavigation';
import { createListItems, dropdownOptions } from '@/constants/home-data';
import { useAppTheme } from '@/hooks/use-app-theme';

const INITIAL_LIST_COUNT = 8;
const LIST_BATCH_SIZE = 6;
const HEADER_HEIGHT = 104;
const HEADER_CONTENT_GAP = 32;
const WEB_HEADER_HEIGHT = 72;
const WEB_HEADER_CONTENT_GAP = 16;

export default function HomeScreen() {
  const [message, setMessage] = useState('Presiona un botón para cambiar este mensaje.');
  const [activeMessageAction, setActiveMessageAction] = useState(null);
  const [modalVisible, setModalVisible] = useState(false);
  const [dropdownVisible, setDropdownVisible] = useState(false);
  const [selectedOption, setSelectedOption] = useState(dropdownOptions[0]);
  const [firstValue, setFirstValue] = useState('');
  const [secondValue, setSecondValue] = useState('');
  const [result, setResult] = useState('Resultado pendiente');
  const [loading, setLoading] = useState(false);
  const [visibleListCount, setVisibleListCount] = useState(INITIAL_LIST_COUNT);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const drawerProgress = useRef(new Animated.Value(0)).current;
  const headerProgress = useRef(new Animated.Value(1)).current;
  const headerVisibleRef = useRef(true);
  const lastScrollYRef = useRef(0);
  const loadingMoreRef = useRef(false);
  const scrollRef = useRef(null);
  const { colors } = useAppTheme();
  const { width } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const headerHeight = Platform.OS === 'web' ? WEB_HEADER_HEIGHT : HEADER_HEIGHT;
  const headerContentGap = Platform.OS === 'web' ? WEB_HEADER_CONTENT_GAP : HEADER_CONTENT_GAP;
  const drawerWidth = Math.min(300, width * 0.82);
  const styles = useMemo(
    () => createStyles(colors, insets.top, insets.bottom, headerHeight + headerContentGap),
    [colors, headerContentGap, headerHeight, insets.bottom, insets.top]
  );
  const drawerTranslateX = useMemo(
    () =>
      drawerProgress.interpolate({
        inputRange: [0, 1],
        outputRange: [-drawerWidth, 0],
      }),
    [drawerProgress, drawerWidth]
  );
  const headerTranslateY = useMemo(
    () =>
      headerProgress.interpolate({
        inputRange: [0, 1],
        outputRange: [-(headerHeight + insets.top), 0],
      }),
    [headerHeight, headerProgress, insets.top]
  );

  const numericValues = useMemo(() => {
    const a = Number(firstValue.replace(',', '.'));
    const b = Number(secondValue.replace(',', '.'));
    return { a, b, valid: Number.isFinite(a) && Number.isFinite(b) };
  }, [firstValue, secondValue]);
  const visibleListItems = useMemo(() => createListItems(visibleListCount), [visibleListCount]);

  const calculate = (operation) => {
    Keyboard.dismiss();

    if (!firstValue || !secondValue || !numericValues.valid) {
      setResult('Ingresa dos números válidos.');
      return;
    }

    if (operation === 'divide' && numericValues.b === 0) {
      setResult('No se puede dividir entre cero.');
      return;
    }

    const operations = {
      sum: numericValues.a + numericValues.b,
      subtract: numericValues.a - numericValues.b,
      multiply: numericValues.a * numericValues.b,
      divide: numericValues.a / numericValues.b,
    };

    setResult(`Resultado: ${operations[operation]}`);
  };

  const loadMoreItems = () => {
    if (loadingMoreRef.current) {
      return;
    }

    loadingMoreRef.current = true;
    setLoading(true);

    setTimeout(() => {
      setVisibleListCount((current) => current + LIST_BATCH_SIZE);
      setLoading(false);
      loadingMoreRef.current = false;
    }, 900);
  };

  const openDrawer = () => {
    setDrawerVisible(true);
    Animated.timing(drawerProgress, {
      duration: 220,
      toValue: 1,
      useNativeDriver: true,
    }).start();
  };

  const closeDrawer = () => {
    Animated.timing(drawerProgress, {
      duration: 180,
      toValue: 0,
      useNativeDriver: true,
    }).start(({ finished }) => {
      if (finished) {
        setDrawerVisible(false);
      }
    });
  };

  const scrollToTop = () => {
    scrollRef.current?.scrollTo({ y: 0, animated: true });
  };

  const setHeaderVisible = (visible) => {
    if (headerVisibleRef.current === visible) {
      return;
    }

    headerVisibleRef.current = visible;
    Animated.timing(headerProgress, {
      duration: 180,
      toValue: visible ? 1 : 0,
      useNativeDriver: true,
    }).start();
  };

  const handleScroll = ({ nativeEvent }) => {
    const currentY = Math.max(0, nativeEvent.contentOffset.y);
    const scrollDelta = currentY - lastScrollYRef.current;
    const shouldShow = currentY > 160;
    const reachedBottom =
      nativeEvent.layoutMeasurement.height + currentY >= nativeEvent.contentSize.height - 80;

    if (currentY <= 8) {
      setHeaderVisible(true);
    } else if (scrollDelta > 2) {
      setHeaderVisible(false);
    } else if (scrollDelta < -2) {
      setHeaderVisible(true);
    }

    lastScrollYRef.current = currentY;

    setShowScrollTop((current) => (current === shouldShow ? current : shouldShow));

    if (reachedBottom) {
      loadMoreItems();
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      keyboardVerticalOffset={insets.top}
      style={styles.screen}>
      <Animated.View
        style={[
          styles.headerOverlay,
          {
            opacity: headerProgress,
            transform: [{ translateY: headerTranslateY }],
          },
        ]}>
        <HomeHeader colors={colors} onOpenDrawer={openDrawer} />
      </Animated.View>

      <ScrollView
        ref={scrollRef}
        contentContainerStyle={styles.content}
        keyboardDismissMode="on-drag"
        keyboardShouldPersistTaps="handled"
        onScroll={handleScroll}
        scrollEventThrottle={16}>
        <OnPressButtons
          activeAction={activeMessageAction}
          colors={colors}
          message={message}
          onChangeMessage={setMessage}
          onSelectAction={setActiveMessageAction}
        />
        <ModalDialog colors={colors} onClose={() => setModalVisible(false)} onOpen={() => setModalVisible(true)} visible={modalVisible} />
        <DropdownPicker
          colors={colors}
          onClose={() => setDropdownVisible(false)}
          onOpen={() => setDropdownVisible(true)}
          onSelect={setSelectedOption}
          options={dropdownOptions}
          selectedOption={selectedOption}
          visible={dropdownVisible}
        />
        <Calculator
          colors={colors}
          firstValue={firstValue}
          onCalculate={calculate}
          onFirstValueChange={setFirstValue}
          onSecondValueChange={setSecondValue}
          result={result}
          secondValue={secondValue}
        />
        <StackNavigation colors={colors} />
        <ScrollLoading colors={colors} items={visibleListItems} loading={loading} />
      </ScrollView>

      <ScrollTopButton bottomInset={insets.bottom} colors={colors} onPress={scrollToTop} visible={showScrollTop} />
      <DrawerMenu
        bottomInset={insets.bottom}
        colors={colors}
        drawerWidth={drawerWidth}
        onClose={closeDrawer}
        topInset={insets.top}
        translateX={drawerTranslateX}
        visible={drawerVisible}
      />
    </KeyboardAvoidingView>
  );
}

const createStyles = (colors, topInset, bottomInset, contentTopPadding) =>
  StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.background,
    paddingTop: topInset,
  },
  content: {
    gap: 16,
    padding: 20,
    paddingTop: contentTopPadding,
    paddingBottom: bottomInset + 36,
  },
  headerOverlay: {
    backgroundColor: colors.background,
    borderBottomColor: colors.border,
    borderBottomWidth: 1,
    left: 0,
    paddingBottom: 12,
    paddingHorizontal: 20,
    paddingTop: 16,
    position: 'absolute',
    right: 0,
    top: topInset,
    zIndex: 20,
  },
});
