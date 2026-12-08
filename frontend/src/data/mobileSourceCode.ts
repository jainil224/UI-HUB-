/**
 * Mobile component sources - single ground truth.
 *
 * Every mobile component stores its production source here, never inline in
 * `mobileComponentsData.ts`. The code viewer, the AI prompt builders and the
 * unit tests all read these exact strings, so what a user copies and what an
 * AI receives can never drift apart.
 *
 * Rules:
 *  - Keep the code complete and runnable. No placeholders, no truncation.
 *  - Escape backticks and dollar-brace sequences if a future source needs them.
 */

export const MONEA_ONBOARDING_RN = `import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  Animated,
  Easing,
  PanResponder,
  Pressable,
  StatusBar,
  StyleSheet,
  Text,
  View,
  useWindowDimensions,
  type LayoutChangeEvent,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Circle, Defs, Path, RadialGradient, Stop } from 'react-native-svg';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export type MoneaOnboardingProps = {
  /** Brand wordmark rendered above the headline. */
  brand?: string;
  /** Page shown on mount. 0 = blue intro, 1 = orange final. */
  initialPage?: 0 | 1;
  /** Disable the drifting colour field (reduce-motion is always respected). */
  animate?: boolean;
  onNext?: () => void;
  onSkip?: () => void;
  onLogin?: () => void;
  onStart?: () => void;
};

type BlobSpec = {
  id: string;
  color: string;
  opacity: number;
  width: number;
  height: number;
  left?: number;
  right?: number;
  top: number;
  duration: number;
  delay: number;
};

type PageTheme = {
  accent: string;
  primary: string;
  background: string;
  blobs: BlobSpec[];
  scrim: [string, string, string, string];
  scrimStops: [number, number, number, number];
};
const BLUE: PageTheme = {
  accent: '#2F86FF',
  primary: '#1F7BFF',
  background: '#02070D',
  scrim: ['rgba(0,0,0,0)', 'rgba(0,0,0,0)', 'rgba(0,0,0,0.88)', '#000000'],
  scrimStops: [0, 0.34, 0.6, 0.74],
  blobs: [
    { id: 'moneaBlueA', color: '#DBE6FF', opacity: 0.95, width: 0.95, height: 0.46, right: -0.28, top: -0.12, duration: 11000, delay: 0 },
    { id: 'moneaBlueB', color: '#1D57FF', opacity: 1, width: 1.1, height: 0.56, left: -0.3, top: 0.04, duration: 14000, delay: 700 },
    { id: 'moneaBlueC', color: '#0B2FC4', opacity: 0.9, width: 0.8, height: 0.4, left: 0.1, top: 0.3, duration: 17000, delay: 1400 },
  ],
};

const ORANGE: PageTheme = {
  accent: '#FF4A2C',
  primary: '#FF4A2F',
  background: '#02070D',
  scrim: ['rgba(0,0,0,0)', 'rgba(0,0,0,0)', 'rgba(0,0,0,0.9)', '#000000'],
  scrimStops: [0, 0.38, 0.64, 0.74],
  blobs: [
    { id: 'moneaOrangeA', color: '#FFA21F', opacity: 1, width: 1.3, height: 0.42, left: -0.15, top: -0.1, duration: 12000, delay: 0 },
    { id: 'moneaOrangeB', color: '#FF4326', opacity: 1, width: 0.78, height: 0.78, left: 0.11, top: 0.13, duration: 15000, delay: 700 },
    { id: 'moneaOrangeC', color: '#FF8A00', opacity: 0.9, width: 0.6, height: 0.34, right: -0.22, top: 0.06, duration: 18000, delay: 1400 },
  ],
};

type PageSpec = {
  theme: PageTheme;
  title: string;
  accentWord: string;
  subtitle: string;
  primaryLabel: string;
  showDots: boolean;
};

const PAGES: PageSpec[] = [
  {
    theme: BLUE,
    title: 'Own Your Money,',
    accentWord: 'Shape Your Life.',
    subtitle: 'From saving smart to spending wise, your financial goals begin to rise.',
    primaryLabel: 'Next',
    showDots: true,
  },
  {
    theme: ORANGE,
    title: 'Build Wealth with',
    accentWord: 'Confidence',
    subtitle: 'Track your spending, grow your savings, and achieve your goals - effortlessly.',
    primaryLabel: 'Start Planning',
    showDots: false,
  },
];

const clamp = (value: number, min: number, max: number) => Math.min(max, Math.max(min, value));

const useReduceMotion = () => {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    let mounted = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => {
        if (mounted) setReduced(enabled);
      })
      .catch(() => undefined);
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduced);
    return () => {
      mounted = false;
      subscription.remove();
    };
  }, []);

  return reduced;
};

const useDrift = (duration: number, delay: number, enabled: boolean) => {
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!enabled) {
      progress.setValue(0);
      return;
    }
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(progress, {
          toValue: 1,
          duration,
          delay,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
        Animated.timing(progress, {
          toValue: 0,
          duration,
          easing: Easing.inOut(Easing.ease),
          useNativeDriver: true,
        }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [delay, duration, enabled, progress]);

  return progress;
};
const GlowBlob = ({
  spec,
  screenWidth,
  screenHeight,
  enabled,
}: {
  spec: BlobSpec;
  screenWidth: number;
  screenHeight: number;
  enabled: boolean;
}) => {
  const progress = useDrift(spec.duration, spec.delay, enabled);
  const width = spec.width * screenWidth;
  const height = spec.height * screenHeight;

  const translateX = progress.interpolate({
    inputRange: [0, 0.33, 0.66, 1],
    outputRange: [0, width * 0.14, width * -0.1, width * 0.08],
  });
  const translateY = progress.interpolate({
    inputRange: [0, 0.33, 0.66, 1],
    outputRange: [0, height * 0.09, height * 0.16, height * -0.08],
  });
  const scale = progress.interpolate({
    inputRange: [0, 0.33, 0.66, 1],
    outputRange: [1, 1.18, 0.92, 1.1],
  });

  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: 'absolute',
        width,
        height,
        top: spec.top * screenHeight,
        left: spec.left !== undefined ? spec.left * screenWidth : undefined,
        right: spec.right !== undefined ? spec.right * screenWidth : undefined,
        transform: [{ translateX }, { translateY }, { scale }],
      }}
    >
      <Svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none">
        <Defs>
          <RadialGradient id={spec.id} cx="50%" cy="50%" r="50%">
            <Stop offset="0" stopColor={spec.color} stopOpacity={spec.opacity} />
            <Stop offset="0.55" stopColor={spec.color} stopOpacity={spec.opacity * 0.55} />
            <Stop offset="1" stopColor={spec.color} stopOpacity={0} />
          </RadialGradient>
        </Defs>
        <Circle cx="50" cy="50" r="50" fill={'url(#' + spec.id + ')'} />
      </Svg>
    </Animated.View>
  );
};

const BrandMark = ({ color }: { color: string }) => (
  <Svg width={22} height={22} viewBox="0 0 24 24" fill="none">
    <Path d="M3 15c0-5 5-7 9-3s9 2 9-3" stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
    <Path d="M3 20c0-5 5-7 9-3s9 2 9-3" stroke={color} strokeOpacity={0.55} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" />
  </Svg>
);

const ButtonSheen = ({ width, enabled }: { width: number; enabled: boolean }) => {
  const shift = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    if (!enabled || width === 0) {
      shift.setValue(0);
      return;
    }
    const loop = Animated.loop(
      Animated.sequence([
        Animated.timing(shift, { toValue: 1, duration: 5000, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
        Animated.timing(shift, { toValue: 0, duration: 5000, easing: Easing.inOut(Easing.ease), useNativeDriver: true }),
      ]),
    );
    loop.start();
    return () => loop.stop();
  }, [enabled, shift, width]);

  const translateX = shift.interpolate({
    inputRange: [0, 1],
    outputRange: [width * -0.45, width * 0.45],
  });

  return (
    <Animated.View
      pointerEvents="none"
      style={{
        position: 'absolute',
        top: 0,
        bottom: 0,
        width: width * 0.6,
        transform: [{ translateX }, { rotate: '-70deg' }],
      }}
    >
      <LinearGradient
        colors={['rgba(255,255,255,0)', 'rgba(255,255,255,0.45)', 'rgba(255,255,255,0)']}
        start={{ x: 0, y: 0.5 }}
        end={{ x: 1, y: 0.5 }}
        style={StyleSheet.absoluteFill}
      />
    </Animated.View>
  );
};
export default function MoneaOnboarding({
  brand = 'Monea',
  initialPage = 0,
  animate = true,
  onNext,
  onSkip,
  onLogin,
  onStart,
}: MoneaOnboardingProps) {
  const insets = useSafeAreaInsets();
  const { width, height } = useWindowDimensions();
  const reduceMotion = useReduceMotion();
  const motionEnabled = animate && !reduceMotion;

  const [page, setPage] = useState<0 | 1>(initialPage === 1 ? 1 : 0);
  const [buttonWidth, setButtonWidth] = useState(0);
  const glow = useRef(new Animated.ValueXY({ x: 0, y: 0 })).current;

  const spec = PAGES[page];
  const theme = spec.theme;
  const scale = clamp(width / 330, 0.74, 1);
  const titleSize = Math.round(31 * scale);
  const subtitleSize = Math.round(13.5 * scale);
  const horizontal = Math.round(18 * scale);

  const goTo = (next: 0 | 1) => {
    if (next !== page) setPage(next);
  };

  const handlePrimary = () => {
    if (page === 0) {
      onNext?.();
      setPage(1);
      return;
    }
    onStart?.();
  };

  const handleSkip = () => {
    onSkip?.();
    setPage(1);
  };

  const handleLogin = () => {
    onLogin?.();
  };

  const panResponder = useMemo(
    () =>
      PanResponder.create({
        onMoveShouldSetPanResponder: (_event, gesture) =>
          Math.abs(gesture.dx) > 6 && Math.abs(gesture.dx) > Math.abs(gesture.dy),
        onPanResponderMove: (_event, gesture) => {
          glow.setValue({ x: clamp(gesture.dx, -16, 16), y: clamp(gesture.dy, -16, 16) });
        },
        onPanResponderRelease: (_event, gesture) => {
          Animated.spring(glow, { toValue: { x: 0, y: 0 }, useNativeDriver: true, friction: 7 }).start();
          if (gesture.dx < -48) goTo(1);
          else if (gesture.dx > 48) goTo(0);
        },
        onPanResponderTerminate: () => {
          Animated.spring(glow, { toValue: { x: 0, y: 0 }, useNativeDriver: true, friction: 7 }).start();
        },
      }),
    [glow, page],
  );

  const onButtonLayout = (event: LayoutChangeEvent) => {
    setButtonWidth(event.nativeEvent.layout.width);
  };

  return (
    <View style={[styles.root, { backgroundColor: theme.background }]} {...panResponder.panHandlers}>
      <StatusBar barStyle="light-content" translucent backgroundColor="transparent" />

      <Animated.View
        pointerEvents="none"
        style={[StyleSheet.absoluteFill, { transform: [{ translateX: glow.x }, { translateY: glow.y }] }]}
      >
        {theme.blobs.map((blob) => (
          <GlowBlob key={blob.id} spec={blob} screenWidth={width} screenHeight={height} enabled={motionEnabled} />
        ))}
      </Animated.View>

      <LinearGradient
        pointerEvents="none"
        colors={theme.scrim}
        locations={theme.scrimStops}
        style={StyleSheet.absoluteFill}
      />

      <View
        style={[
          styles.content,
          {
            paddingHorizontal: horizontal,
            paddingBottom: Math.max(insets.bottom, 18) + 22,
            paddingTop: insets.top + 12,
          },
        ]}
      >
        <View style={styles.brand}>
          <BrandMark color="#FFFFFF" />
          <Text style={[styles.brandText, { fontSize: Math.round(14 * scale) }]}>{brand}</Text>
        </View>

        <Text
          accessibilityRole="header"
          style={[styles.title, { fontSize: titleSize, lineHeight: Math.round(titleSize * 1.18) }]}
        >
          {spec.title}
          {'\\n'}
          <Text style={{ color: theme.accent }}>{spec.accentWord}</Text>
        </Text>

        <Text style={[styles.subtitle, { fontSize: subtitleSize }]}>{spec.subtitle}</Text>

        {spec.showDots ? (
          <View style={styles.dots} accessible accessibilityLabel="Step 1 of 2">
            <View style={[styles.dot, styles.dotActive, { backgroundColor: theme.primary }]} />
            <View style={styles.dot} />
            <View style={styles.dot} />
            <View style={styles.dot} />
          </View>
        ) : (
          <View style={styles.gap} />
        )}

        <Pressable
          accessibilityRole="button"
          accessibilityLabel={spec.primaryLabel}
          onPress={handlePrimary}
          onLayout={onButtonLayout}
          style={({ pressed }) => [
            styles.button,
            { backgroundColor: theme.primary, opacity: pressed ? 0.88 : 1 },
          ]}
        >
          <ButtonSheen width={buttonWidth} enabled={motionEnabled} />
          <Text style={styles.buttonLabel}>{spec.primaryLabel}</Text>
        </Pressable>

        {page === 0 ? (
          <Pressable accessibilityRole="button" accessibilityLabel="Skip" onPress={handleSkip} hitSlop={10}>
            <Text style={styles.skip}>Skip</Text>
          </Pressable>
        ) : (
          <Text style={styles.footer}>
            Already have an account?{' '}
            <Text accessibilityRole="button" onPress={handleLogin} style={{ color: theme.accent }}>
              Log in
            </Text>
          </Text>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, overflow: 'hidden' },
  content: { flex: 1, justifyContent: 'flex-end' },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 8, marginBottom: 14 },
  brandText: { color: '#FFFFFF', fontWeight: '600', letterSpacing: -0.2 },
  title: { color: '#FFFFFF', fontWeight: '500', letterSpacing: -0.9 },
  subtitle: { color: 'rgba(255,255,255,0.62)', lineHeight: 19, maxWidth: 280, marginTop: 10 },
  dots: { flexDirection: 'row', alignItems: 'center', gap: 5, marginTop: 14, marginBottom: 24 },
  dot: { width: 6, height: 4, borderRadius: 3, backgroundColor: 'rgba(255,255,255,0.25)' },
  dotActive: { width: 26 },
  gap: { height: 24, marginTop: 14, marginBottom: 24 },
  button: { height: 48, borderRadius: 18, alignItems: 'center', justifyContent: 'center', overflow: 'hidden' },
  buttonLabel: { color: '#FFFFFF', fontSize: 15, fontWeight: '500' },
  skip: { marginTop: 16, textAlign: 'center', color: '#FFFFFF', fontSize: 14, fontWeight: '500' },
  footer: { marginTop: 16, textAlign: 'center', color: '#FFFFFF', fontSize: 14, fontWeight: '500' },
});
`;
export const MONEA_ONBOARDING_KT = `package com.uihub.mobile

import androidx.compose.animation.core.EaseInOut
import androidx.compose.animation.core.RepeatMode
import androidx.compose.animation.core.animateFloat
import androidx.compose.animation.core.infiniteRepeatable
import androidx.compose.animation.core.rememberInfiniteTransition
import androidx.compose.animation.core.tween
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.gestures.detectHorizontalDragGestures
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.Column
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.Spacer
import androidx.compose.foundation.layout.WindowInsets
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.systemBars
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.layout.widthIn
import androidx.compose.foundation.layout.windowInsetsPadding
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material3.Button
import androidx.compose.material3.ButtonDefaults
import androidx.compose.material3.Text
import androidx.compose.material3.TextButton
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.drawBehind
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp

private data class BlobSpec(
    val color: Color,
    val alpha: Float,
    val widthFraction: Float,
    val heightFraction: Float,
    val leftFraction: Float,
    val topFraction: Float,
    val durationMillis: Int,
)

private data class PageTheme(
    val accent: Color,
    val primary: Color,
    val background: Color,
    val blobs: List<BlobSpec>,
    val scrimStart: Float,
    val scrimMid: Float,
)

private val BlueTheme = PageTheme(
    accent = Color(0xFF2F86FF),
    primary = Color(0xFF1F7BFF),
    background = Color(0xFF02070D),
    scrimStart = 0.34f,
    scrimMid = 0.6f,
    blobs = listOf(
        BlobSpec(Color(0xFFDBE6FF), 0.95f, 0.95f, 0.46f, 0.62f, -0.12f, 11000),
        BlobSpec(Color(0xFF1D57FF), 1f, 1.10f, 0.56f, -0.30f, 0.04f, 14000),
        BlobSpec(Color(0xFF0B2FC4), 0.90f, 0.80f, 0.40f, 0.10f, 0.30f, 17000),
    ),
)

private val OrangeTheme = PageTheme(
    accent = Color(0xFFFF4A2C),
    primary = Color(0xFFFF4A2F),
    background = Color(0xFF02070D),
    scrimStart = 0.38f,
    scrimMid = 0.64f,
    blobs = listOf(
        BlobSpec(Color(0xFFFFA21F), 1f, 1.30f, 0.42f, -0.15f, -0.10f, 12000),
        BlobSpec(Color(0xFFFF4326), 1f, 0.78f, 0.78f, 0.11f, 0.13f, 15000),
        BlobSpec(Color(0xFFFF8A00), 0.90f, 0.60f, 0.34f, 0.62f, 0.06f, 18000),
    ),
)

private data class PageSpec(
    val theme: PageTheme,
    val title: String,
    val accentWord: String,
    val subtitle: String,
    val primaryLabel: String,
    val showDots: Boolean,
)

private val Pages = listOf(
    PageSpec(
        theme = BlueTheme,
        title = "Own Your Money,",
        accentWord = "Shape Your Life.",
        subtitle = "From saving smart to spending wise, your financial goals begin to rise.",
        primaryLabel = "Next",
        showDots = true,
    ),
    PageSpec(
        theme = OrangeTheme,
        title = "Build Wealth with",
        accentWord = "Confidence",
        subtitle = "Track your spending, grow your savings, and achieve your goals - effortlessly.",
        primaryLabel = "Start Planning",
        showDots = false,
    ),
)
@Composable
fun MoneaOnboarding(
    modifier: Modifier = Modifier,
    brand: String = "Monea",
    initialPage: Int = 0,
    animate: Boolean = true,
    onNext: () -> Unit = {},
    onSkip: () -> Unit = {},
    onLogin: () -> Unit = {},
    onStart: () -> Unit = {},
) {
    var page by remember { mutableStateOf(initialPage.coerceIn(0, 1)) }
    val spec = Pages[page]

    BoxWithConstraints(
        modifier = modifier
            .fillMaxSize()
            .background(spec.theme.background)
            .pointerInput(page) {
                var dragged = 0f
                detectHorizontalDragGestures(
                    onDragEnd = {
                        if (dragged < -120f && page == 0) page = 1
                        if (dragged > 120f && page == 1) page = 0
                        dragged = 0f
                    },
                ) { _, amount -> dragged += amount }
            },
    ) {
        val screenWidth = maxWidth.value
        val screenHeight = maxHeight.value

        spec.theme.blobs.forEach { blob ->
            GlowBlob(blob = blob, screenWidth = screenWidth, screenHeight = screenHeight, animate = animate)
        }

        Box(
            modifier = Modifier
                .fillMaxSize()
                .background(
                    Brush.verticalGradient(
                        0f to Color.Transparent,
                        spec.theme.scrimStart to Color.Transparent,
                        spec.theme.scrimMid to Color.Black.copy(alpha = 0.88f),
                        0.74f to Color.Black,
                        1f to Color.Black,
                    ),
                ),
        )

        Column(
            modifier = Modifier
                .fillMaxSize()
                .windowInsetsPadding(WindowInsets.systemBars)
                .padding(horizontal = 18.dp, vertical = 20.dp),
            verticalArrangement = Arrangement.Bottom,
        ) {
            Row(verticalAlignment = Alignment.CenterVertically) {
                BrandMark(color = Color.White)
                Spacer(Modifier.width(8.dp))
                Text(
                    text = brand,
                    color = Color.White,
                    fontSize = 14.sp,
                    fontWeight = FontWeight.SemiBold,
                )
            }

            Spacer(Modifier.height(14.dp))

            Text(
                text = spec.title,
                color = Color.White,
                fontSize = 31.sp,
                lineHeight = 37.sp,
                fontWeight = FontWeight.Medium,
                letterSpacing = (-0.9).sp,
            )
            Text(
                text = spec.accentWord,
                color = spec.theme.accent,
                fontSize = 31.sp,
                lineHeight = 37.sp,
                fontWeight = FontWeight.Medium,
                letterSpacing = (-0.9).sp,
            )

            Spacer(Modifier.height(10.dp))

            Text(
                text = spec.subtitle,
                color = Color.White.copy(alpha = 0.62f),
                fontSize = 13.5.sp,
                lineHeight = 19.sp,
                modifier = Modifier.widthIn(max = 280.dp),
            )

            if (spec.showDots) {
                Row(
                    modifier = Modifier.padding(top = 14.dp, bottom = 24.dp),
                    verticalAlignment = Alignment.CenterVertically,
                    horizontalArrangement = Arrangement.spacedBy(5.dp),
                ) {
                    Box(
                        Modifier
                            .width(26.dp)
                            .height(4.dp)
                            .clip(RoundedCornerShape(3.dp))
                            .background(spec.theme.primary),
                    )
                    repeat(3) {
                        Box(
                            Modifier
                                .width(6.dp)
                                .height(4.dp)
                                .clip(RoundedCornerShape(3.dp))
                                .background(Color.White.copy(alpha = 0.25f)),
                        )
                    }
                }
            } else {
                Spacer(Modifier.height(24.dp))
            }

            PrimaryButton(
                label = spec.primaryLabel,
                color = spec.theme.primary,
                animate = animate,
                onClick = {
                    if (page == 0) {
                        onNext()
                        page = 1
                    } else {
                        onStart()
                    }
                },
            )

            if (page == 0) {
                TextButton(onClick = { onSkip(); page = 1 }, modifier = Modifier.fillMaxWidth()) {
                    Text("Skip", color = Color.White, fontSize = 14.sp, fontWeight = FontWeight.Medium)
                }
            } else {
                Row(
                    modifier = Modifier
                        .fillMaxWidth()
                        .padding(top = 8.dp),
                    horizontalArrangement = Arrangement.Center,
                    verticalAlignment = Alignment.CenterVertically,
                ) {
                    Text("Already have an account?", color = Color.White, fontSize = 14.sp)
                    TextButton(onClick = onLogin) {
                        Text("Log in", color = spec.theme.accent, fontSize = 14.sp, fontWeight = FontWeight.Medium)
                    }
                }
            }
        }
    }
}
@Composable
private fun GlowBlob(blob: BlobSpec, screenWidth: Float, screenHeight: Float, animate: Boolean) {
    val transition = rememberInfiniteTransition(label = "monea-blob")
    val phase by transition.animateFloat(
        initialValue = 0f,
        targetValue = 1f,
        animationSpec = infiniteRepeatable(
            animation = tween(blob.durationMillis, easing = EaseInOut),
            repeatMode = RepeatMode.Reverse,
        ),
        label = "phase",
    )

    val driftX = if (animate) (phase - 0.5f) * blob.widthFraction * screenWidth * 0.2f else 0f
    val driftY = if (animate) (phase - 0.5f) * blob.heightFraction * screenHeight * 0.2f else 0f
    val blobScale = if (animate) 1f + phase * 0.12f else 1f

    Box(
        modifier = Modifier
            .offset(
                x = (blob.leftFraction * screenWidth + driftX).dp,
                y = (blob.topFraction * screenHeight + driftY).dp,
            )
            .size(
                width = (blob.widthFraction * screenWidth * blobScale).dp,
                height = (blob.heightFraction * screenHeight * blobScale).dp,
            )
            .drawBehind {
                drawCircle(
                    brush = Brush.radialGradient(
                        colors = listOf(
                            blob.color.copy(alpha = blob.alpha),
                            blob.color.copy(alpha = blob.alpha * 0.5f),
                            Color.Transparent,
                        ),
                        center = center,
                        radius = size.maxDimension * 0.5f,
                    ),
                )
            },
    )
}

@Composable
private fun PrimaryButton(label: String, color: Color, animate: Boolean, onClick: () -> Unit) {
    val transition = rememberInfiniteTransition(label = "monea-sheen")
    val sheen by transition.animateFloat(
        initialValue = 0f,
        targetValue = 1f,
        animationSpec = infiniteRepeatable(
            animation = tween(5000, easing = EaseInOut),
            repeatMode = RepeatMode.Reverse,
        ),
        label = "sheen",
    )

    Box(modifier = Modifier.fillMaxWidth()) {
        Button(
            onClick = onClick,
            modifier = Modifier
                .fillMaxWidth()
                .height(48.dp),
            shape = RoundedCornerShape(18.dp),
            colors = ButtonDefaults.buttonColors(containerColor = color),
        ) {
            Text(label, color = Color.White, fontSize = 15.sp, fontWeight = FontWeight.Medium)
        }
        Box(
            modifier = Modifier
                .fillMaxWidth()
                .height(48.dp)
                .clip(RoundedCornerShape(18.dp))
                .graphicsLayer { translationX = (if (animate) sheen else 0f) * 40f - 20f }
                .background(
                    Brush.horizontalGradient(
                        listOf(Color.Transparent, Color.White.copy(alpha = 0.35f), Color.Transparent),
                    ),
                ),
        )
    }
}

@Composable
private fun BrandMark(color: Color) {
    Canvas(modifier = Modifier.size(22.dp)) {
        val unit = size.width / 24f

        fun drawWave(yOffset: Float, alpha: Float) {
            val path = Path().apply {
                moveTo(3f * unit, (15f + yOffset) * unit)
                cubicTo(3f * unit, (10f + yOffset) * unit, 8f * unit, (8f + yOffset) * unit, 12f * unit, (12f + yOffset) * unit)
                cubicTo(16f * unit, (16f + yOffset) * unit, 21f * unit, (14f + yOffset) * unit, 21f * unit, (9f + yOffset) * unit)
            }
            drawPath(path, color = color.copy(alpha = alpha), style = Stroke(width = 2.2f * unit, cap = StrokeCap.Round))
        }

        drawWave(0f, 1f)
        drawWave(5f, 0.55f)
    }
}
`;

export const MONEA_ONBOARDING_USAGE = `import React from 'react';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import MoneaOnboarding from './MoneaOnboarding';

export default function App() {
  return (
    <SafeAreaProvider>
      <MoneaOnboarding
        brand="Monea"
        onNext={() => console.log('step 2')}
        onSkip={() => console.log('skip onboarding')}
        onStart={() => console.log('start planning')}
        onLogin={() => console.log('go to login')}
      />
    </SafeAreaProvider>
  );
}
`;
export const MENISCUS_TAB_BAR_RN = `/**
 * Meniscus - Liquid Bottom Tab Bar (Expo React Native).
 *
 * Port of the UI HUB web component. The selected tab is a bead and the bar's
 * top edge dips beneath it through one parametric SVG socket, so the surface
 * leans into the direction of travel and stretches with speed. One critically
 * damped spring (damping ratio 1) drives the bead, so it arrives without
 * overshoot or wobble. Drag the bead to scrub tabs.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  Animated,
  PanResponder,
  Pressable,
  StyleSheet,
  View,
  type LayoutChangeEvent,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, {
  Circle,
  Defs,
  LinearGradient as SvgLinearGradient,
  Path,
  Stop,
} from 'react-native-svg';

export type MeniscusItem = {
  label: string;
  /** Bead colour while this tab is selected. */
  accent: string;
  /** 24x24 stroke icon built from react-native-svg primitives. */
  icon: React.ReactNode;
};

export const DEFAULT_ITEMS: MeniscusItem[] = [
  {
    label: 'Home',
    accent: '#c9f24a',
    icon: (
      <>
        <Path d="M3.5 10.6 12 3.9l8.5 6.7" />
        <Path d="M5.7 9.2v9.1a1.6 1.6 0 0 0 1.6 1.6h9.4a1.6 1.6 0 0 0 1.6-1.6V9.2" />
        <Path d="M9.9 19.9v-4.8a1.2 1.2 0 0 1 1.2-1.2h1.8a1.2 1.2 0 0 1 1.2 1.2v4.8" />
      </>
    ),
  },
  {
    label: 'Profile',
    accent: '#ffd23f',
    icon: (
      <>
        <Circle cx="12" cy="8.5" r="3.7" />
        <Path d="M4.9 20.1a7.35 7.35 0 0 1 14.2 0" />
      </>
    ),
  },
  {
    label: 'Messages',
    accent: '#ffa02e',
    icon: <Path d="M20.3 11.9a7.7 7.7 0 0 1-11.1 6.9l-5 1.4 1.4-4.7A7.7 7.7 0 1 1 20.3 11.9Z" />,
  },
  {
    label: 'Camera',
    accent: '#ff6a45',
    icon: (
      <>
        <Path d="M4.7 8.5h2.8l1.4-2.3h6.2l1.4 2.3h2.8a1.7 1.7 0 0 1 1.7 1.7v7.5a1.7 1.7 0 0 1-1.7 1.7H4.7A1.7 1.7 0 0 1 3 18.2v-7.5a1.7 1.7 0 0 1 1.7-1.7Z" />
        <Circle cx="12" cy="13.9" r="3.3" />
      </>
    ),
  },
  {
    label: 'Settings',
    accent: '#ff4d7d',
    icon: (
      <>
        <Path d="M3.6 7.9h4.1M12.4 7.9h8" />
        <Circle cx="10.1" cy="7.9" r="2.3" />
        <Path d="M3.6 16.1h7.5M15.4 16.1h5" />
        <Circle cx="13.2" cy="16.1" r="2.3" />
      </>
    ),
  },
];

const PALETTE = {
  dark: {
    plateHi: '#1b1529',
    plateLo: '#0c0814',
    rim: '#ffffff',
    rimHi: 0.6,
    rimLo: 0.06,
    iconOff: '#a79eb8',
    iconOn: '#1a1420',
  },
  light: {
    plateHi: '#ffffff',
    plateLo: '#f1edf6',
    rim: '#ffffff',
    rimHi: 1,
    rimLo: 0.4,
    iconOff: '#6b6478',
    iconOn: '#1a1420',
  },
} as const;

export type MeniscusTabBarProps = {
  items?: MeniscusItem[];
  /** Selected index (controlled). Leave out to let the bar manage it. */
  value?: number;
  defaultValue?: number;
  onChange?: (index: number) => void;
  theme?: 'dark' | 'light';
  /** Spring stiffness for a tap. Lower is slower. */
  stiffness?: number;
  /** How much the surface leans and stretches with speed, 0-1.5. */
  liquid?: number;
  /** Bar height in points. */
  height?: number;
  /** Screen-reader name for the tab list. */
  accessibilityLabel?: string;
  style?: StyleProp<ViewStyle>;
};

type Geo = {
  W: number;
  H: number;
  R: number;
  D: number;
  RB: number;
  S: number;
  slots: number[];
  span: number;
};

/** react-native-svg exposes setNativeProps on the host component, but its
 *  TypeScript surface does not declare it. This is the narrow handle we need. */
type SvgPathHandle = { setNativeProps?: (props: { d: string }) => void };

const clamp = (v: number, a: number, b: number) => (v < a ? a : v > b ? b : v);
const smooth = (t: number) => t * t * (3 - 2 * t);
const reach = (s: number, rb: number, by: number) =>
  Math.sqrt(Math.max((s + rb) * (s + rb) - (s - by) * (s - by), 1));

const hexRgb = (value: string): [number, number, number] => {
  const hex = value.trim().replace('#', '');
  const expanded = hex.length === 3 ? hex.split('').map((c) => c + c).join('') : hex;
  const parsed = parseInt(expanded, 16);
  return [(parsed >> 16) & 255, (parsed >> 8) & 255, parsed & 255];
};

const mixRgb = (a: number[], b: number[], t: number): [number, number, number] => [
  Math.round(a[0] + (b[0] - a[0]) * t),
  Math.round(a[1] + (b[1] - a[1]) * t),
  Math.round(a[2] + (b[2] - a[2]) * t),
];

const rgbCss = (c: number[]) => 'rgb(' + c[0] + ', ' + c[1] + ', ' + c[2] + ')';

/* One closed path. Along the top edge the flat run is interrupted by a socket
   of three tangent arcs: a convex shoulder down, a concave bowl that wraps the
   bead, and a shoulder back up. The two shoulder radii are independent; that is
   where the liquid lives. */
function socketPath(g: Geo, bx: number, rb: number, sL: number, sR: number): string {
  const { W, H, R } = g;
  const by = 0;
  const wing = (s: number, side: number) => {
    const L = s + rb;
    const sx = bx + side * reach(s, rb, by);
    return { sx, tx: sx + ((bx - sx) / L) * s, ty: s + ((by - s) / L) * s };
  };
  const A = wing(sL, -1);
  const B = wing(sR, 1);
  const a0 = Math.atan2(A.ty - by, A.tx - bx);
  const a1 = Math.atan2(B.ty - by, B.tx - bx);
  let sweep = ((a0 - a1) * 180) / Math.PI;
  while (sweep < 0) sweep += 360;
  const large = sweep > 180 ? 1 : 0;
  const n = (v: number) => v.toFixed(2);
  return (
    'M0 ' + n(R) + 'A' + n(R) + ' ' + n(R) + ' 0 0 1 ' + n(R) + ' 0' +
    'L' + n(clamp(A.sx, R, W - R)) + ' 0' +
    'A' + n(sL) + ' ' + n(sL) + ' 0 0 1 ' + n(A.tx) + ' ' + n(A.ty) +
    'A' + n(rb) + ' ' + n(rb) + ' 0 ' + large + ' 0 ' + n(B.tx) + ' ' + n(B.ty) +
    'A' + n(sR) + ' ' + n(sR) + ' 0 0 1 ' + n(clamp(B.sx, R, W - R)) + ' 0' +
    'L' + n(W - R) + ' 0A' + n(R) + ' ' + n(R) + ' 0 0 1 ' + n(W) + ' ' + n(R) +
    'L' + n(W) + ' ' + n(H - R) + 'A' + n(R) + ' ' + n(R) + ' 0 0 1 ' + n(W - R) + ' ' + n(H) +
    'L' + n(R) + ' ' + n(H) + 'A' + n(R) + ' ' + n(R) + ' 0 0 1 0 ' + n(H - R) + 'Z'
  );
}

/* Every dimension is derived from the measured bar, so nothing here is a fixed
   pixel value: a phone and a tablet run the same code. */
function buildGeo(W: number, H: number, count: number): Geo {
  const pad = clamp(W * 0.105, 26, 54);
  const usable = Math.max(W - pad * 2, count * 8);
  const step = usable / Math.max(count, 1);
  const slots = Array.from({ length: count }, (_, i) => pad + step * (i + 0.5));
  const R = clamp(H * 0.2, 13, 20);
  const span = count > 1 ? slots[1] - slots[0] : W;
  let D = Math.min(H * 0.68, span * 0.78);
  const room = Math.max(slots[0] - R - 6, 10);
  for (let i = 0; i < 3; i++) {
    const halfWidth = reach(D * 0.22, D / 2 + 6, 0);
    if (halfWidth <= room) break;
    D *= room / halfWidth;
  }
  return { W, H, R, D: Math.max(Math.round(D), 30), RB: 0, S: 0, slots, span };
}

export default function MeniscusTabBar({
  items = DEFAULT_ITEMS,
  value,
  defaultValue = 0,
  onChange,
  theme = 'light',
  stiffness = 140,
  liquid = 1,
  height = 78,
  accessibilityLabel = 'Sections',
  style,
}: MeniscusTabBarProps) {
  const pal = PALETTE[theme];
  const [inner, setInner] = useState(defaultValue);
  const current = clamp(value === undefined ? inner : value, 0, items.length - 1);
  const [dragging, setDragging] = useState(false);
  const [reduceMotion, setReduceMotion] = useState(false);
  const [box, setBox] = useState({ W: 0, H: 0, D: 56, R: 16, pad: 26 });
  const [glow, setGlow] = useState<string>(() =>
    rgbCss(hexRgb(items[0] ? items[0].accent : '#c9f24a')),
  );

  const beadX = useMemo(() => new Animated.Value(0), []);
  const beadScaleX = useMemo(() => new Animated.Value(1), []);
  const beadScaleY = useMemo(() => new Animated.Value(1), []);
  const progress = useMemo(
    () => items.map(() => new Animated.Value(0)),
    // Rebuild only when the number of tabs changes.
    [items.length],
  );

  const pathRef = useRef<SvgPathHandle | null>(null);
  const geo = useRef<Geo>({ W: 0, H: 0, R: 17, D: 56, RB: 34, S: 12, slots: [], span: 80 });
  const sim = useRef({ x: 0, v: 0, target: 0, raf: 0, last: 0 });
  sim.current.dragging = dragging;
  const opts = useRef({ stiffness, liquid, theme });
  opts.current = { stiffness, liquid, theme };
  const accents = useRef<number[][]>([]);
  accents.current = items.map((item) => hexRgb(item.accent));
  const glowRef = useRef(glow);
  glowRef.current = glow;
  const frame = useRef(0);
  const suppress = useRef(0);
  const dragOrigin = useRef(0);
  const selectRef = useRef<(index: number) => void>(() => undefined);

  useEffect(() => {
    let alive = true;
    AccessibilityInfo.isReduceMotionEnabled()
      .then((enabled) => {
        if (alive) setReduceMotion(enabled);
      })
      .catch(() => undefined);
    const subscription = AccessibilityInfo.addEventListener('reduceMotionChanged', (enabled) => {
      setReduceMotion(enabled);
    });
    return () => {
      alive = false;
      subscription.remove();
    };
  }, []);

  const paint = useCallback(() => {
    const g = geo.current;
    const s = sim.current;
    if (!g.slots.length) return;

    // q = signed speed, -1..1. The trailing shoulder draws out long, the leading
    // one tightens, so the socket smears behind the weight in it.
    const q = clamp(s.v / 1100, -1, 1) * (s.dragging ? 0.5 : 1) * opts.current.liquid;
    const mag = Math.abs(q);
    const sL = clamp(g.S * (1 + 0.06 * mag + 0.4 * q), g.S * 0.55, g.S * 2.1);
    const sR = clamp(g.S * (1 + 0.06 * mag - 0.4 * q), g.S * 0.55, g.S * 2.1);
    const d = socketPath(g, s.x, g.RB, sL, sR);

    // react-native-svg implements setNativeProps on every Shape, so the plate
    // path animates without a React render.
    pathRef.current?.setNativeProps?.({ d });

    // Volume-preserving squash along the travel.
    const sx = 1 + 0.06 * Math.min(mag, 1);
    beadX.setValue(s.x);
    beadScaleX.setValue(sx);
    beadScaleY.setValue(1 / sx);

    // Icons rise into the bead as it passes over them.
    let near = 0;
    let nd = Infinity;
    g.slots.forEach((slot, i) => {
      const dx = Math.abs(s.x - slot);
      if (dx < nd) {
        nd = dx;
        near = i;
      }
      progress[i]?.setValue(smooth(clamp(1 - dx / (g.span * 0.55), 0, 1)));
    });

    const side = s.x >= g.slots[near] ? 1 : -1;
    const other = clamp(near + side, 0, g.slots.length - 1);
    const t = other === near ? 0 : clamp(Math.abs(s.x - g.slots[near]) / g.span, 0, 1);
    const ac = accents.current;
    if (ac[near] && ac[other] && frame.current % 3 === 0) {
      const nextGlow = rgbCss(mixRgb(ac[near], ac[other], t));
      if (nextGlow !== glowRef.current) setGlow(nextGlow);
    }
    frame.current += 1;
  }, [beadScaleX, beadScaleY, beadX, progress]);

  const loop = useCallback(
    (now: number) => {
      const s = sim.current;
      s.raf = 0;
      const dt = Math.min((now - s.last) / 1000, 1 / 30);
      s.last = now;
      // Critically damped (zeta = 1): it arrives without overshoot or wobble.
      const K = s.dragging ? 900 : opts.current.stiffness;
      const C = 2 * Math.sqrt(K);
      let step = dt;
      while (step > 0) {
        const h = Math.min(step, 1 / 240);
        s.v += (-K * (s.x - s.target) - C * s.v) * h;
        s.x += s.v * h;
        step -= h;
      }
      if (Math.abs(s.x - s.target) > 0.05 || Math.abs(s.v) > 0.6 || s.dragging) {
        paint();
        s.raf = requestAnimationFrame(loop);
      } else {
        s.x = s.target;
        s.v = 0;
        paint();
      }
    },
    [paint],
  );

  const run = useCallback(() => {
    const s = sim.current;
    if (s.raf) return;
    s.last = performance.now();
    s.raf = requestAnimationFrame(loop);
  }, [loop]);

  const jumpTo = useCallback(
    (to: number, animate: boolean) => {
      const s = sim.current;
      s.target = to;
      if (!animate || (reduceMotion && !s.dragging)) {
        s.x = to;
        s.v = 0;
        paint();
        return;
      }
      run();
    },
    [paint, reduceMotion, run],
  );

  const select = useCallback(
    (index: number) => {
      const n = ((index % items.length) + items.length) % items.length;
      if (value === undefined) setInner(n);
      onChange?.(n);
      const slot = geo.current.slots[n];
      if (slot !== undefined) jumpTo(slot, true);
    },
    [items.length, jumpTo, onChange, value],
  );
  selectRef.current = select;

  const applyLayout = useCallback(
    (nextWidth: number, nextHeight: number) => {
      const g = buildGeo(Math.round(nextWidth), Math.round(nextHeight), items.length);
      g.S = g.D * 0.22;
      g.RB = g.D / 2 + 6;
      geo.current = g;
      const s = sim.current;
      if (s.raf) cancelAnimationFrame(s.raf);
      s.raf = 0;
      s.x = g.slots[current] ?? 0;
      s.v = 0;
      s.target = s.x;
      paint();
      setBox({ W: g.W, H: g.H, D: g.D, R: g.R, pad: clamp(g.W * 0.105, 26, 54) });
    },
    [current, items.length, paint],
  );

  const onLayout = useCallback(
    (event: LayoutChangeEvent) => {
      const { width, height: measuredHeight } = event.nativeEvent.layout;
      if (width < 40 || measuredHeight < 30) return;
      applyLayout(width, measuredHeight);
    },
    [applyLayout],
  );

  // Follow the selected index (internal or controlled) with the spring.
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    const slot = geo.current.slots[current];
    if (slot !== undefined) jumpTo(slot, true);
  }, [current, jumpTo]);

  useEffect(
    () => () => {
      const raf = sim.current.raf;
      if (raf) cancelAnimationFrame(raf);
      sim.current.raf = 0;
    },
    [],
  );

  const pan = useMemo(
    () =>
      PanResponder.create({
        // Taps belong to the Pressables; only a real horizontal drag starts here.
        onStartShouldSetPanResponder: () => false,
        onMoveShouldSetPanResponder: (_event, gesture) => Math.abs(gesture.dx) > 7,
        onPanResponderGrant: () => {
          const s = sim.current;
          s.dragging = true;
          s.target = s.x;
          dragOrigin.current = s.x;
          setDragging(true);
        },
        onPanResponderMove: (_event, gesture) => {
          const g = geo.current;
          const s = sim.current;
          if (!g.slots.length) return;
          // Rebase from the grab point so the bead tracks the finger 1:1.
          s.target = clamp(dragOrigin.current + gesture.dx, g.slots[0], g.slots[g.slots.length - 1]);
          run();
        },
        onPanResponderRelease: () => {
          const s = sim.current;
          const g = geo.current;
          s.dragging = false;
          setDragging(false);
          suppress.current = Date.now() + 60;
          if (!g.slots.length) return;
          let nearest = 0;
          let best = Infinity;
          g.slots.forEach((slot, i) => {
            const distance = Math.abs(s.x - slot);
            if (distance < best) {
              best = distance;
              nearest = i;
            }
          });
          selectRef.current(nearest);
        },
        onPanResponderTerminate: () => {
          const s = sim.current;
          s.dragging = false;
          setDragging(false);
        },
      }),
    [run],
  );

  const rise = box.H / 2;
  const viewBox = box.W > 0 ? '0 0 ' + box.W + ' ' + box.H : '0 0 1 1';

  return (
    <View
      onLayout={onLayout}
      style={[{ width: '100%', height }, style]}
      {...pan.panHandlers}
    >
      <Svg width="100%" height="100%" viewBox={viewBox}>
        <Defs>
          <SvgLinearGradient id="mnPlate" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={pal.plateHi} />
            <Stop offset="1" stopColor={pal.plateLo} />
          </SvgLinearGradient>
          <SvgLinearGradient id="mnRim" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0" stopColor={pal.rim} stopOpacity={pal.rimHi} />
            <Stop offset="1" stopColor={pal.rim} stopOpacity={pal.rimLo} />
          </SvgLinearGradient>
        </Defs>
        <Path
          ref={(node) => {
            pathRef.current = (node as unknown) as SvgPathHandle | null;
          }}
          d=""
          fill="url(#mnPlate)"
          stroke="url(#mnRim)"
          strokeWidth={1}
        />
      </Svg>

      <Animated.View
        pointerEvents="none"
        style={[
          styles.bead,
          {
            width: box.D,
            height: box.D,
            borderRadius: box.D / 2,
            marginLeft: -box.D / 2,
            marginTop: -box.D / 2,
            opacity: box.W > 0 ? 1 : 0,
            transform: [
              { translateX: beadX },
              { scaleX: beadScaleX },
              { scaleY: beadScaleY },
            ],
          },
        ]}
      >
        <LinearGradient
          colors={[rgbCss(mixRgb(hexRgb(glow), [255, 255, 255], 0.24)), glow]}
          start={{ x: 0.34, y: 0 }}
          end={{ x: 0.66, y: 1 }}
          style={[StyleSheet.absoluteFill, { borderRadius: box.D / 2 }]}
        />
      </Animated.View>

      <View
        accessibilityRole="tablist"
        accessibilityLabel={accessibilityLabel}
        style={[styles.tabs, { paddingHorizontal: box.pad }]}
      >
        {items.map((item, index) => {
          const selected = index === current;
          const lift = progress[index].interpolate({
            inputRange: [0, 1],
            outputRange: [0, -rise],
          });
          const fade = progress[index].interpolate({
            inputRange: [0, 1],
            outputRange: [7, 0],
          });

          return (
            <Pressable
              key={item.label}
              accessibilityRole="tab"
              accessibilityState={{ selected }}
              accessibilityLabel={item.label}
              onPress={() => {
                if (Date.now() < suppress.current) return;
                select(index);
              }}
              style={styles.tab}
            >
              <Animated.View style={{ transform: [{ translateY: lift }] }}>
                <View style={styles.icon}>
                  <Animated.View
                    style={[
                      StyleSheet.absoluteFill,
                      {
                        opacity: progress[index].interpolate({
                          inputRange: [0, 1],
                          outputRange: [1, 0],
                        }),
                      },
                    ]}
                  >
                    <Svg
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={pal.iconOff}
                      strokeWidth={1.8}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {item.icon}
                    </Svg>
                  </Animated.View>
                  <Animated.View style={[StyleSheet.absoluteFill, { opacity: progress[index] }]}>
                    <Svg
                      width={24}
                      height={24}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke={pal.iconOn}
                      strokeWidth={1.8}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      {item.icon}
                    </Svg>
                  </Animated.View>
                </View>
              </Animated.View>
              <Animated.Text
                numberOfLines={1}
                style={[
                  styles.label,
                  {
                    color: theme === 'dark' ? item.accent : pal.iconOn,
                    opacity: selected || dragging ? progress[index] : 0,
                    transform: [{ translateY: fade }],
                  },
                ]}
              >
                {item.label}
              </Animated.Text>
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bead: {
    position: 'absolute',
    left: 0,
    top: 0,
    shadowColor: '#000000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 14,
    elevation: 8,
  },
  tabs: {
    ...StyleSheet.absoluteFillObject,
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    width: 24,
    height: 24,
  },
  tab: {
    flex: 1,
    height: '100%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  label: {
    position: 'absolute',
    bottom: '14%',
    fontSize: 11,
    fontWeight: '600',
    letterSpacing: 0.66,
    textAlign: 'center',
  },
});
`;

export const MENISCUS_TAB_BAR_KT = `package com.uihub.mobile

import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.Spring
import androidx.compose.animation.core.asState
import androidx.compose.animation.core.spring
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.gestures.detectHorizontalDragGestures
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.fillMaxHeight
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.fillMaxWidth
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.selection.selectable
import androidx.compose.material3.Text
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.State
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableFloatStateOf
import androidx.compose.runtime.mutableStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.rememberCoroutineScope
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.StrokeCap
import androidx.compose.ui.graphics.StrokeJoin
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.graphics.drawscope.scale
import androidx.compose.ui.graphics.graphicsLayer
import androidx.compose.ui.graphics.lerp
import androidx.compose.ui.graphics.vector.PathParser
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.layout.onSizeChanged
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp
import androidx.compose.ui.unit.sp
import kotlinx.coroutines.launch
import kotlin.math.PI
import kotlin.math.abs
import kotlin.math.atan2
import kotlin.math.max
import kotlin.math.min
import kotlin.math.roundToInt
import kotlin.math.sqrt

/**
 * Meniscus - Liquid Bottom Tab Bar (Jetpack Compose parity).
 *
 * The selected tab is a bead and the bar's top edge dips beneath it through one
 * parametric socket: a convex shoulder, a concave bowl that wraps the bead, and
 * a shoulder back up. Two independent shoulder radii are what make it read as a
 * liquid surface. One critically damped spring drives the bead, so it arrives
 * without overshoot. Drag the bead to scrub tabs.
 *
 * Every animated value is read inside a draw or layer lambda, so the composable
 * renders once per tab change instead of once per frame.
 */
data class MeniscusItem(
    val label: String,
    val accent: Color,
    /** 24x24 SVG path data, stroked with the tab icon colour. */
    val iconPath: String,
)

enum class MeniscusTheme { Light, Dark }

private data class MeniscusPalette(
    val plateHi: Color,
    val plateLo: Color,
    val rim: Color,
    val rimHi: Float,
    val rimLo: Float,
    val iconOff: Color,
    val iconOn: Color,
    val cast: Color,
)

object MeniscusDefaults {
    val Home: MeniscusItem = MeniscusItem(
        label = "Home",
        accent = Color(0xFFC9F24A),
        iconPath = "M3.5 10.6 12 3.9l8.5 6.7 " +
            "M5.7 9.2v9.1a1.6 1.6 0 0 0 1.6 1.6h9.4a1.6 1.6 0 0 0 1.6-1.6V9.2 " +
            "M9.9 19.9v-4.8a1.2 1.2 0 0 1 1.2-1.2h1.8a1.2 1.2 0 0 1 1.2 1.2v4.8",
    )
    val Profile: MeniscusItem = MeniscusItem(
        label = "Profile",
        accent = Color(0xFFFFD23F),
        iconPath = "M12 4.8a3.7 3.7 0 1 0 0 7.4 3.7 3.7 0 0 0 0-7.4Z " +
            "M4.9 20.1a7.35 7.35 0 0 1 14.2 0",
    )
    val Messages: MeniscusItem = MeniscusItem(
        label = "Messages",
        accent = Color(0xFFFFA02E),
        iconPath = "M20.3 11.9a7.7 7.7 0 0 1-11.1 6.9l-5 1.4 1.4-4.7A7.7 7.7 0 1 1 20.3 11.9Z",
    )
    val Camera: MeniscusItem = MeniscusItem(
        label = "Camera",
        accent = Color(0xFFFF6A45),
        iconPath = "M4.7 8.5h2.8l1.4-2.3h6.2l1.4 2.3h2.8a1.7 1.7 0 0 1 1.7 1.7v7.5a1.7 1.7 0 0 1-1.7 1.7H4.7A1.7 1.7 0 0 1 3 18.2v-7.5a1.7 1.7 0 0 1 1.7-1.7Z " +
            "M15.3 13.9a3.3 3.3 0 1 1-6.6 0 3.3 3.3 0 0 1 6.6 0Z",
    )
    val Settings: MeniscusItem = MeniscusItem(
        label = "Settings",
        accent = Color(0xFFFF4D7D),
        iconPath = "M3.6 7.9h4.1M12.4 7.9h8 M12.4 7.9a2.3 2.3 0 1 1-4.6 0 2.3 2.3 0 0 1 4.6 0Z " +
            "M3.6 16.1h7.5M15.4 16.1h5 M15.5 16.1a2.3 2.3 0 1 1-4.6 0 2.3 2.3 0 0 1 4.6 0Z",
    )

    val items: List<MeniscusItem> = listOf(Home, Profile, Messages, Camera, Settings)

    fun palette(theme: MeniscusTheme): MeniscusPalette = when (theme) {
        MeniscusTheme.Dark -> MeniscusPalette(
            plateHi = Color(0xFF1B1529),
            plateLo = Color(0xFF0C0814),
            rim = Color.White,
            rimHi = 0.6f,
            rimLo = 0.06f,
            iconOff = Color(0xFFA79EB8),
            iconOn = Color(0xFF1A1420),
            cast = Color.Black,
        )
        MeniscusTheme.Light -> MeniscusPalette(
            plateHi = Color.White,
            plateLo = Color(0xFFF1EDF6),
            rim = Color.White,
            rimHi = 1f,
            rimLo = 0.4f,
            iconOff = Color(0xFF6B6478),
            iconOn = Color(0xFF1A1420),
            cast = Color(0xFF28183C),
        )
    }
}

/* Every dimension is derived from the measured bar, so the same code works on a
   phone, a foldable, and a tablet without a fixed pixel width. */
private class MeniscusGeometry(val width: Float, val height: Float, count: Int) {
    val radius: Float = (height * 0.2f).coerceIn(13f, 20f)
    val pad: Float = (width * 0.105f).coerceIn(26f, 54f)
    private val usable: Float = (width - pad * 2f).coerceAtLeast(count * 8f)
    private val step: Float = usable / count.coerceAtLeast(1)
    val slots: FloatArray = FloatArray(count) { pad + step * (it + 0.5f) }
    val span: Float = if (count > 1) slots[1] - slots[0] else width
    val bead: Float
    val bowlRadius: Float
    val shoulder: Float

    init {
        var diameter = min(height * 0.68f, span * 0.78f)
        val room = max(slots.first() - radius - 6f, 10f)
        repeat(3) {
            val halfWidth = reach(diameter * 0.22f, diameter / 2f + 6f)
            if (halfWidth > room) diameter *= room / halfWidth
        }
        bead = max(diameter, 30f)
        bowlRadius = bead / 2f + 6f
        shoulder = bead * 0.22f
    }

    fun slotOf(index: Int): Float = slots[index.coerceIn(0, slots.size - 1)]

    fun nearest(x: Float): Int {
        var best = 0
        var distance = Float.MAX_VALUE
        slots.forEachIndexed { index, slot ->
            val delta = abs(x - slot)
            if (delta < distance) {
                distance = delta
                best = index
            }
        }
        return best
    }
}

private const val DEGREE = (PI / 180.0).toFloat()

/** Half-width of a socket built from a shoulder of radius s tangent to the top
 *  edge and a bowl of radius rb centred at (_, by): external tangency. */
private fun reach(s: Float, rb: Float, by: Float = 0f): Float =
    sqrt(max((s + rb) * (s + rb) - (s - by) * (s - by), 1f))

private fun format(value: Float): String = String.format(java.util.Locale.US, "%.2f", value)

/**
 * One closed path. Along the top edge the flat run is interrupted by a socket of
 * three tangent arcs: a convex shoulder down, a concave bowl that wraps the bead,
 * and a shoulder back up. The two shoulder radii are independent; that is where
 * the liquid lives.
 */
private fun socketPath(
    width: Float,
    height: Float,
    radius: Float,
    beadX: Float,
    bowlRadius: Float,
    leftShoulder: Float,
    rightShoulder: Float,
): String {
    fun reachX(s: Float, side: Float): Float = beadX + side * reach(s, bowlRadius)
    fun tangentX(s: Float, side: Float): Float {
        val length = s + bowlRadius
        val sx = reachX(s, side)
        return sx + ((beadX - sx) / length) * s
    }
    fun tangentY(s: Float): Float {
        val length = s + bowlRadius
        return s + ((0f - s) / length) * s
    }

    val leftSx = reachX(leftShoulder, -1f)
    val leftTx = tangentX(leftShoulder, -1f)
    val leftTy = tangentY(leftShoulder)
    val rightSx = reachX(rightShoulder, 1f)
    val rightTx = tangentX(rightShoulder, 1f)
    val rightTy = tangentY(rightShoulder)

    val startAngle = atan2(leftTy, leftTx - beadX)
    val endAngle = atan2(rightTy, rightTx - beadX)
    var sweep = (startAngle - endAngle) / DEGREE
    while (sweep < 0f) sweep += 360f
    val largeArc = if (sweep > 180f) 1 else 0
    val inner = radius
    val outer = max(radius, width - radius)

    val builder = StringBuilder()
    builder.append("M0 ").append(format(radius))
    builder.append("A").append(format(radius)).append(" ").append(format(radius))
        .append(" 0 0 1 ").append(format(radius)).append(" 0")
    builder.append("L").append(format(leftSx.coerceIn(inner, outer))).append(" 0")
    builder.append("A").append(format(leftShoulder)).append(" ").append(format(leftShoulder))
        .append(" 0 0 1 ").append(format(leftTx)).append(" ").append(format(leftTy))
    builder.append("A").append(format(bowlRadius)).append(" ").append(format(bowlRadius))
        .append(" 0 ").append(largeArc).append(" 0 ").append(format(rightTx)).append(" ")
        .append(format(rightTy))
    builder.append("A").append(format(rightShoulder)).append(" ").append(format(rightShoulder))
        .append(" 0 0 1 ").append(format(rightSx.coerceIn(inner, outer))).append(" 0")
    builder.append("L").append(format(width - radius)).append(" 0")
    builder.append("A").append(format(radius)).append(" ").append(format(radius))
        .append(" 0 0 1 ").append(format(width)).append(" ").append(format(radius))
    builder.append("L").append(format(width)).append(" ").append(format(height - radius))
    builder.append("A").append(format(radius)).append(" ").append(format(radius))
        .append(" 0 0 1 ").append(format(width - radius)).append(" ").append(format(height))
    builder.append("L").append(format(radius)).append(" ").append(format(height))
    builder.append("A").append(format(radius)).append(" ").append(format(radius))
        .append(" 0 0 1 0 ").append(format(height - radius))
    builder.append("Z")
    return builder.toString()
}

private fun smooth(t: Float): Float = t * t * (3f - 2f * t)

/** How far a tab has risen into the bead, 0..1, from the bead position. */
private fun riseAt(beadX: Float, slot: Float, span: Float): Float =
    smooth((1f - abs(beadX - slot) / (span * 0.55f)).coerceIn(0f, 1f))

@Composable
fun MeniscusTabBar(
    modifier: Modifier = Modifier,
    items: List<MeniscusItem> = MeniscusDefaults.items,
    selectedIndex: Int = 0,
    onSelected: (Int) -> Unit = {},
    theme: MeniscusTheme = MeniscusTheme.Light,
    stiffness: Float = 1400f,
    liquid: Float = 1f,
    height: Dp = 78.dp,
    tabListDescription: String = "Sections",
) {
    if (items.isEmpty()) return
    val palette = MeniscusDefaults.palette(theme)
    val density = LocalDensity.current
    val scope = rememberCoroutineScope()
    val heightPx = with(density) { height.toPx() }
    var widthPx by remember { mutableFloatStateOf(0f) }
    val count = items.size
    val geometry = remember(widthPx, heightPx, count) { MeniscusGeometry(widthPx, heightPx, count) }
    val beadX = remember { Animatable(0f) }
    var target by remember { mutableFloatStateOf(0f) }
    var dragging by remember { mutableStateOf(false) }

    LaunchedEffect(geometry) {
        val slot = geometry.slotOf(selectedIndex)
        beadX.snapTo(slot)
        target = slot
    }

    LaunchedEffect(selectedIndex) {
        if (widthPx > 0f) target = geometry.slotOf(selectedIndex)
    }

    LaunchedEffect(target) {
        beadX.animateTo(
            targetValue = target,
            animationSpec = spring(
                // No bounce: same feel as the web build's critically damped spring.
                dampingRatio = Spring.DampingRatioNoBouncy,
                stiffness = stiffness,
            ),
        )
    }

    val position: State<Float> = beadX.asState()
    val minSlot = geometry.slots.first()
    val maxSlot = geometry.slots.last()

    Box(
        modifier = modifier
            .fillMaxWidth()
            .height(height)
            .onSizeChanged { widthPx = it.width.toFloat() }
            .semantics { contentDescription = tabListDescription }
            .pointerInput(geometry) {
                detectHorizontalDragGestures(
                    onDragStart = { dragging = true },
                    onDragEnd = {
                        dragging = false
                        val nearest = geometry.nearest(beadX.value)
                        target = geometry.slotOf(nearest)
                        onSelected(nearest)
                    },
                    onDragCancel = {
                        dragging = false
                        target = geometry.slotOf(geometry.nearest(beadX.value))
                    },
                ) { change, dragAmount ->
                    change.consume()
                    val next = (beadX.value + dragAmount).coerceIn(minSlot, maxSlot)
                    scope.launch { beadX.snapTo(next) }
                }
            },
    ) {
        Canvas(Modifier.fillMaxSize()) {
            if (widthPx <= 0f || size.width <= 0f || size.height <= 0f) return@Canvas
            val bx = position.value
            val bead = geometry.bead

            // q = signed speed, -1..1. The trailing shoulder draws out long, the
            // leading one tightens, so the socket smears behind the weight in it.
            val q = (beadX.velocity / 1100f).coerceIn(-1f, 1f) *
                (if (dragging) 0.5f else 1f) * liquid
            val magnitude = abs(q)
            val leftShoulder = (geometry.shoulder * (1f + 0.06f * magnitude + 0.4f * q))
                .coerceIn(geometry.shoulder * 0.55f, geometry.shoulder * 2.1f)
            val rightShoulder = (geometry.shoulder * (1f + 0.06f * magnitude - 0.4f * q))
                .coerceIn(geometry.shoulder * 0.55f, geometry.shoulder * 2.1f)

            // Cast shadow under the bar, kept to the lower half so the socket
            // never shows it.
            drawOval(
                brush = Brush.radialGradient(
                    colors = listOf(palette.cast.copy(alpha = 0.42f), Color.Transparent),
                    center = Offset(size.width / 2f, size.height),
                    radius = size.width * 0.62f,
                ),
                topLeft = Offset(size.width * 0.06f, size.height * 0.5f),
                size = Size(size.width * 0.88f, size.height * 0.86f),
            )

            val socket = socketPath(
                width = size.width,
                height = size.height,
                radius = geometry.radius,
                beadX = bx,
                bowlRadius = geometry.bowlRadius,
                leftShoulder = leftShoulder,
                rightShoulder = rightShoulder,
            )
            val plate = PathParser().parsePathString(socket).toPath()
            drawPath(
                path = plate,
                brush = Brush.verticalGradient(listOf(palette.plateHi, palette.plateLo)),
            )
            drawPath(
                path = plate,
                brush = Brush.verticalGradient(
                    listOf(
                        palette.rim.copy(alpha = palette.rimHi),
                        palette.rim.copy(alpha = palette.rimLo),
                    ),
                ),
                style = Stroke(width = 1f),
            )

            // Bead. Volume-preserving squash along the travel.
            val near = geometry.nearest(bx)
            val next = (if (bx >= geometry.slots[near]) near + 1 else near - 1)
                .coerceIn(0, count - 1)
            val blend = if (next == near) {
                0f
            } else {
                (abs(bx - geometry.slots[near]) / geometry.span).coerceIn(0f, 1f)
            }
            val accent = lerp(items[near].accent, items[next].accent, blend)
            val squash = 1f + 0.06f * (abs(beadX.velocity) / 1100f).coerceIn(0f, 1f)
            val shadowY = 8.dp.toPx()

            drawCircle(
                color = Color.Black.copy(alpha = 0.34f),
                radius = bead * 0.53f,
                center = Offset(bx, shadowY),
            )
            scale(scaleX = squash, scaleY = 1f / squash, pivot = Offset(bx, 0f)) {
                drawCircle(
                    brush = Brush.linearGradient(
                        colors = listOf(lerp(accent, Color.White, 0.24f), accent),
                        start = Offset(bx - bead * 0.36f, -bead * 0.5f),
                        end = Offset(bx + bead * 0.36f, bead * 0.5f),
                    ),
                    radius = bead * 0.5f,
                    center = Offset(bx, 0f),
                )
                drawCircle(
                    color = Color.White.copy(alpha = 0.42f),
                    radius = bead * 0.5f - 0.5f,
                    center = Offset(bx, 0f),
                    style = Stroke(width = 1f),
                )
            }
        }

        Row(
            modifier = Modifier
                .fillMaxSize()
                .padding(horizontal = with(density) { geometry.pad.toDp() }),
            verticalAlignment = Alignment.CenterVertically,
        ) {
            items.forEachIndexed { index, item ->
                val slot = geometry.slots[index]
                val selected = index == selectedIndex
                Box(
                    modifier = Modifier
                        .weight(1f)
                        .fillMaxHeight()
                        .semantics { contentDescription = item.label }
                        .selectable(
                            selected = selected,
                            role = Role.Tab,
                            onClick = { onSelected(index) },
                        ),
                    contentAlignment = Alignment.Center,
                ) {
                    MeniscusIcon(
                        pathData = item.iconPath,
                        position = position,
                        slot = slot,
                        span = geometry.span,
                        iconOff = palette.iconOff,
                        iconOn = palette.iconOn,
                        rise = heightPx / 2f,
                    )
                    Text(
                        text = item.label,
                        color = if (theme == MeniscusTheme.Dark) item.accent else palette.iconOn,
                        fontSize = 11.sp,
                        fontWeight = FontWeight.SemiBold,
                        letterSpacing = 0.66.sp,
                        maxLines = 1,
                        modifier = Modifier
                            .align(Alignment.BottomCenter)
                            .padding(bottom = 8.dp)
                            .graphicsLayer {
                                alpha = if (selected || dragging) {
                                    riseAt(position.value, slot, geometry.span)
                                } else {
                                    0f
                                }
                            },
                    )
                }
            }
        }
    }
}

@Composable
private fun MeniscusIcon(
    pathData: String,
    position: State<Float>,
    slot: Float,
    span: Float,
    iconOff: Color,
    iconOn: Color,
    rise: Float,
) {
    val glyph: Path = remember(pathData) { PathParser().parsePathString(pathData).toPath() }
    Canvas(
        modifier = Modifier
            .size(24.dp)
            .graphicsLayer {
                translationY = -riseAt(position.value, slot, span) * rise
            },
    ) {
        val factor = size.width / 24f
        val progress = riseAt(position.value, slot, span)
        // Scale the 24-unit artwork to the measured box so the stroke widens with it.
        scale(factor, factor, pivot = Offset.Zero) {
            drawPath(
                path = glyph,
                color = lerp(iconOff, iconOn, progress),
                style = Stroke(
                    width = 1.8f,
                    cap = StrokeCap.Round,
                    join = StrokeJoin.Round,
                ),
            )
        }
    }
}
`;

export const MENISCUS_TAB_BAR_USAGE = `import React, { useState } from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import MeniscusTabBar, { DEFAULT_ITEMS } from './MeniscusTabBar';

export default function App() {
  const [tab, setTab] = useState(0);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.screen} edges={['top', 'left', 'right']}>
        <View style={styles.content}>{/* render the screen for the active tab */}</View>
        <View style={styles.dock}>
          <MeniscusTabBar
            items={DEFAULT_ITEMS}
            value={tab}
            onChange={setTab}
            theme="dark"
            height={68}
            accessibilityLabel="App sections"
          />
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#0B0713' },
  content: { flex: 1 },
  // The bead rises half its height above the bar, so leave room above the dock.
  dock: { paddingHorizontal: 16, paddingTop: 32, paddingBottom: 12 },
});
`;

export const APPLE_LIQUID_GLASS_TAB_BAR_RN = `/**
 * Apple Liquid Glass Tab Bar - Expo React Native port of the UI HUB web stage.
 *
 * Three tabs sit on a black pill; one glass lens springs between them and the
 * tab row re-balances around it, so the lens always lands under the label it
 * belongs to. Geometry is the web stage ratio: plate 4.34:1, lens 0.387 of the
 * plate width and 1.4 plate heights tall, tab centres at 0.164 / 0.511 / 0.848.
 *
 * Motion is one damped spring (damping ratio 0.53 -> ~14% overshoot) on an
 * Animated.Value; reduce-motion snaps instead of springing.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  Animated,
  Pressable,
  StyleSheet,
  View,
  type LayoutChangeEvent,
  type StyleProp,
  type ViewStyle,
} from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import Svg, { Circle, Path, Rect } from 'react-native-svg';

export type GlassTab = {
  label: string;
  /** 24pt icon built from react-native-svg primitives. */
  icon: React.ReactNode;
};

export const GLASS_TABS: GlassTab[] = [
  {
    label: 'Home',
    icon: (
      <Path
        fill="currentColor"
        stroke="currentColor"
        strokeWidth={10}
        strokeLinejoin="round"
        d="M34 6 63 29V67H50V58a11 11 0 0 0-11-11H29a11 11 0 0 0-11 11v9H5V29Z"
      />
    ),
  },
  {
    label: 'Analytics',
    icon: (
      <>
        <Rect
          x={6}
          y={11}
          width={58}
          height={58}
          rx={20}
          fill="none"
          stroke="currentColor"
          strokeWidth={8}
        />
        <Path
          d="M20 47 31 36 40 44 54 30"
          fill="none"
          stroke="currentColor"
          strokeWidth={6}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <Circle cx={61} cy={11} r={8} fill="currentColor" />
      </>
    ),
  },
  {
    label: 'Account',
    icon: (
      <>
        <Circle cx={30} cy={20} r={16} fill="currentColor" />
        <Rect x={5} y={47} width={52} height={23} rx={11.5} fill="currentColor" />
        <Path
          d="M55 8a13 13 0 1 1 0 26"
          fill="none"
          stroke="currentColor"
          strokeWidth={7}
          strokeLinecap="round"
        />
        <Path
          d="M57 47h6a10 10 0 0 1 10 10v13"
          fill="none"
          stroke="currentColor"
          strokeWidth={7}
          strokeLinecap="round"
        />
      </>
    ),
  },
];

export type AppleLiquidGlassTabBarProps = {
  tabs?: GlassTab[];
  /** Controlled selected index. Leave out to let the bar manage it. */
  value?: number;
  defaultValue?: number;
  onChange?: (index: number) => void;
  /** Plate height in points. Width follows at 4.34:1, capped by the container. */
  height?: number;
  style?: StyleProp<ViewStyle>;
};

/** Tab centres and lens centre as a fraction of the plate, per active index. */
const SLOTS: number[][] = [
  [0.164, 0.511, 0.848],
  [0.128, 0.497, 0.869],
  [0.138, 0.47, 0.838],
];
const LENS = [0.15, 0.496, 0.844];
const TAB_W = 56;

export default function AppleLiquidGlassTabBar({
  tabs = GLASS_TABS,
  value,
  defaultValue = 0,
  onChange,
  height = 74,
  style,
}: AppleLiquidGlassTabBarProps) {
  const count = tabs.length;
  const clamped = useCallback(
    (n: number) => Math.max(0, Math.min(count - 1, n)),
    [count],
  );

  const [inner, setInner] = useState(() => clamped(defaultValue));
  const index = clamped(value === undefined ? inner : value);

  const [containerW, setContainerW] = useState(320);
  const plateW = Math.min(Math.max(200, containerW - 32), height * 4.34);
  const lensW = plateW * 0.387;
  const lensH = height * 1.405;

  const slot = useRef(new Animated.Value(index)).current;
  const reduce = useRef(false);

  useEffect(() => {
    let alive = true;
    AccessibilityInfo.isReduceMotionEnabled().then((on) => {
      if (alive) reduce.current = on;
    });
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', (on) => {
      reduce.current = on;
    });
    return () => {
      alive = false;
      sub.remove();
    };
  }, []);

  useEffect(() => {
    if (reduce.current) {
      slot.setValue(index);
      return;
    }
    Animated.spring(slot, {
      toValue: index,
      stiffness: 140,
      damping: 12.5,
      mass: 1,
      restDisplacementThreshold: 0.001,
      restSpeedThreshold: 0.001,
      useNativeDriver: false,
    }).start();
  }, [index, slot]);

  const select = useCallback(
    (n: number) => {
      const next = clamped(n);
      if (value === undefined) setInner(next);
      onChange?.(next);
    },
    [clamped, onChange, value],
  );

  const onLayout = useCallback((event: LayoutChangeEvent) => {
    setContainerW(event.nativeEvent.layout.width);
  }, []);

  const lensX = useMemo(
    () =>
      slot.interpolate({
        inputRange: [0, 1, 2],
        outputRange: LENS.map((f) => f * plateW - lensW / 2),
        extrapolate: 'clamp',
      }),
    [slot, plateW, lensW],
  );

  const tabX = useMemo(
    () =>
      tabs.map((_, i) =>
        slot.interpolate({
          inputRange: [0, 1, 2],
          outputRange: SLOTS.map((row) => row[i % 3] * plateW - TAB_W / 2),
          extrapolate: 'clamp',
        }),
      ),
    [slot, plateW, tabs],
  );

  const lift = useMemo(
    () =>
      tabs.map((_, i) =>
        slot.interpolate({
          inputRange: [0, 1, 2],
          outputRange: [0, 1, 2].map((active) => (active === i ? -9 : 0)),
          extrapolate: 'clamp',
        }),
      ),
    [slot, tabs],
  );

  const labelOpacity = useMemo(
    () =>
      tabs.map((_, i) =>
        slot.interpolate({
          inputRange: [0, 1, 2],
          outputRange: [0, 1, 2].map((active) => (active === i ? 1 : 0)),
          extrapolate: 'clamp',
        }),
      ),
    [slot, tabs],
  );

  return (
    <View style={[styles.stage, style]} onLayout={onLayout}>
      <LinearGradient
        colors={['#c1cacc', '#99a1a5', '#71787f']}
        locations={[0.333, 0.5, 0.667]}
        start={{ x: 0.08, y: 0 }}
        end={{ x: 0.92, y: 1 }}
        style={StyleSheet.absoluteFill}
      />
      <View pointerEvents="none" style={[styles.gridV, { left: '34%' }]} />
      <View pointerEvents="none" style={[styles.gridH, { top: '46%' }]} />

      <View style={[styles.barBox, { width: plateW, height }]}>
        <View style={[styles.plateShadow, { borderRadius: height / 2 }]} />
        <View style={[styles.plate, { borderRadius: height / 2 }]} />

        <Animated.View
          pointerEvents="none"
          style={[
            styles.lens,
            {
              width: lensW,
              height: lensH,
              borderRadius: lensH / 2,
              top: (height - lensH) / 2,
              transform: [{ translateX: lensX }],
            },
          ]}
        >
          <LinearGradient
            colors={['rgba(255,255,255,0.5)', 'rgba(255,255,255,0.14)', 'rgba(255,255,255,0.34)']}
            start={{ x: 0.2, y: 0 }}
            end={{ x: 0.8, y: 1 }}
            style={StyleSheet.absoluteFill}
          />
          <View style={styles.lensFresnelLeft} />
          <View style={styles.lensFresnelRight} />
          <View style={[styles.lensRim, { borderRadius: lensH / 2 }]} />
        </Animated.View>

        {tabs.map((tab, i) => (
          <Animated.View
            key={tab.label}
            style={[
              styles.tabSlot,
              { width: TAB_W, height, transform: [{ translateX: tabX[i] }, { translateY: lift[i] }] },
            ]}
          >
            <Pressable
              accessibilityRole="tab"
              accessibilityLabel={tab.label}
              accessibilityState={{ selected: i === index }}
              onPress={() => select(i)}
              style={styles.tabButton}
              hitSlop={8}
            >
              <Svg
                width={24}
                height={24}
                viewBox="0 0 72 72"
                style={{ color: i === index ? '#FFFFFF' : '#4F4F4F' }}
              >
                {tab.icon}
              </Svg>
              <Animated.Text
                numberOfLines={1}
                style={[styles.tabLabel, { opacity: labelOpacity[i] }]}
              >
                {tab.label}
              </Animated.Text>
            </Pressable>
          </Animated.View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  stage: {
    width: '100%',
    height: 122,
    alignItems: 'center',
    justifyContent: 'center',
  },
  gridV: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 2,
    backgroundColor: 'rgba(28,36,44,0.05)',
  },
  gridH: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 2,
    backgroundColor: 'rgba(28,36,44,0.05)',
  },
  barBox: {
    position: 'relative',
    justifyContent: 'center',
  },
  plateShadow: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#0A0A0A',
    shadowColor: '#141A22',
    shadowOpacity: 0.4,
    shadowRadius: 28,
    shadowOffset: { width: 0, height: 18 },
    elevation: 12,
  },
  plate: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: '#0A0A0A',
  },
  lens: {
    position: 'absolute',
    left: 0,
    overflow: 'hidden',
    shadowColor: '#0A0E14',
    shadowOpacity: 0.35,
    shadowRadius: 18,
    shadowOffset: { width: 0, height: 10 },
    elevation: 8,
  },
  lensFresnelLeft: {
    position: 'absolute',
    top: 8,
    bottom: 8,
    left: 5,
    width: 2.5,
    borderRadius: 2,
    backgroundColor: 'rgba(70,120,255,0.45)',
  },
  lensFresnelRight: {
    position: 'absolute',
    top: 8,
    bottom: 8,
    right: 5,
    width: 2.5,
    borderRadius: 2,
    backgroundColor: 'rgba(70,120,255,0.45)',
  },
  lensRim: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    borderWidth: 1.5,
    borderColor: 'rgba(236,240,242,0.62)',
  },
  tabSlot: {
    position: 'absolute',
    left: 0,
    top: 0,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabButton: {
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 4,
  },
  tabLabel: {
    marginTop: 3,
    fontSize: 8,
    fontWeight: '500',
    letterSpacing: 0.4,
    color: '#FFFFFF',
    width: TAB_W,
    textAlign: 'center',
  },
});
`;

export const APPLE_LIQUID_GLASS_TAB_BAR_KT = `package com.uihub.mobile

import androidx.compose.animation.core.Animatable
import androidx.compose.animation.core.spring
import androidx.compose.foundation.Canvas
import androidx.compose.foundation.background
import androidx.compose.foundation.gestures.detectTapGestures
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.BoxWithConstraints
import androidx.compose.foundation.layout.fillMaxSize
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.runtime.Composable
import androidx.compose.runtime.LaunchedEffect
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.draw.shadow
import androidx.compose.ui.geometry.CornerRadius
import androidx.compose.ui.geometry.Offset
import androidx.compose.ui.geometry.Size
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Path
import androidx.compose.ui.graphics.drawscope.Stroke
import androidx.compose.ui.input.pointer.pointerInput
import androidx.compose.ui.platform.LocalDensity
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.contentDescription
import androidx.compose.ui.semantics.role
import androidx.compose.ui.semantics.selected
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp

/**
 * Apple Liquid Glass Tab Bar - Jetpack Compose port of the UI HUB web stage.
 *
 * Three tabs on a black pill with one glass lens that springs between them.
 * Geometry keeps the web ratio (plate 4.34:1, lens 0.387 of the plate width and
 * 1.4 plate heights tall) and the spring keeps the same ~14% overshoot.
 */
private val TAB_LABELS = listOf("Home", "Analytics", "Account")
private val SLOTS = listOf(
    listOf(0.164f, 0.511f, 0.848f),
    listOf(0.128f, 0.497f, 0.869f),
    listOf(0.138f, 0.470f, 0.838f),
)
private val LENS = listOf(0.150f, 0.496f, 0.844f)

private val WashTop = Color(0xFFC1CACC)
private val WashMid = Color(0xFF99A1A5)
private val WashBottom = Color(0xFF71787F)
private val PlateColor = Color(0xFF0A0A0A)
private val IconOff = Color(0xFF4F4F4F)
private val IconOn = Color.White

@Composable
fun AppleLiquidGlassTabBar(
    modifier: Modifier = Modifier,
    defaultIndex: Int = 0,
    onChange: ((Int) -> Unit)? = null,
    plateHeight: Dp = 74.dp,
) {
    var index by remember { mutableIntStateOf(defaultIndex.coerceIn(0, 2)) }
    val slot = remember { Animatable(defaultIndex.toFloat()) }

    LaunchedEffect(index) {
        slot.animateTo(
            targetValue = index.toFloat(),
            animationSpec = spring(dampingRatio = 0.53f, stiffness = 140f),
        )
    }

    BoxWithConstraints(
        modifier = modifier
            .fillMaxSize()
            .background(Brush.linearGradient(listOf(WashTop, WashMid, WashBottom)))
    ) {
        val plateW = minOf(maxWidth - 32.dp, plateHeight * 4.34f)
        val lensW = plateW * 0.387f
        val lensH = plateHeight * 1.405f
        val density = LocalDensity.current
        val t = slot.value.coerceIn(0f, 2f)

        Canvas(modifier = Modifier.fillMaxSize()) {
            drawRect(
                color = Color(0x0D1C242C),
                topLeft = Offset(size.width * 0.34f, 0f),
                size = Size(2f, size.height),
            )
            drawRect(
                color = Color(0x0D1C242C),
                topLeft = Offset(0f, size.height * 0.46f),
                size = Size(size.width, 2f),
            )
        }

        Box(
            modifier = Modifier
                .align(Alignment.Center)
                .width(plateW)
                .height(plateHeight)
                .shadow(elevation = 22.dp, shape = RoundedCornerShape(plateHeight / 2), clip = false)
                .clip(RoundedCornerShape(plateHeight / 2))
                .background(PlateColor)
        ) {
            // Blend the three measured lens centres, so a mid-flight tap and the
            // spring itself resolve to the same position.
            val lensFraction = LENS[0] +
                (LENS[1] - LENS[0]) * t.coerceIn(0f, 1f) +
                (LENS[2] - LENS[1]) * (t - 1f).coerceIn(0f, 1f)
            val lensLeft = lensFraction * plateW.toPx() - lensW.toPx() / 2f
            Box(
                modifier = Modifier
                    .offset(x = with(density) { lensLeft.toDp() }, y = -(lensH - plateHeight) / 2)
                    .width(lensW)
                    .height(lensH)
                    .clip(RoundedCornerShape(lensH / 2))
                    .background(
                        Brush.verticalGradient(
                            listOf(
                                Color.White.copy(alpha = 0.50f),
                                Color.White.copy(alpha = 0.14f),
                                Color.White.copy(alpha = 0.34f),
                            )
                        )
                    )
            ) {
                Canvas(modifier = Modifier.fillMaxSize()) {
                    drawRoundRect(
                        brush = Brush.horizontalGradient(
                            0f to Color.Transparent,
                            0.12f to Color(0x734678FF),
                            0.88f to Color(0x734678FF),
                            1f to Color.Transparent,
                        ),
                        size = size,
                        cornerRadius = CornerRadius(size.height / 2f),
                        style = Stroke(width = 3f),
                    )
                }
            }

            repeat(3) { i ->
                val row = SLOTS.map { it[i] }
                val centre = row[0] +
                    (row[1] - row[0]) * t.coerceIn(0f, 1f) +
                    (row[2] - row[1]) * (t - 1f).coerceIn(0f, 1f)
                Box(
                    modifier = Modifier
                        .offset(
                            x = with(density) { (centre * plateW.toPx() - 28.dp.toPx()).toDp() },
                            y = if (i == index) -(plateHeight * 0.12f) else 0.dp,
                        )
                        .width(56.dp)
                        .height(plateHeight)
                        .semantics {
                            role = Role.Tab
                            selected = i == index
                            contentDescription = TAB_LABELS[i]
                        }
                        .pointerInput(i) {
                            detectTapGestures {
                                index = i
                                onChange?.invoke(i)
                            }
                        },
                    contentAlignment = Alignment.Center,
                ) {
                    TabGlyph(index = i, tint = if (i == index) IconOn else IconOff)
                }
            }
        }
    }
}

@Composable
private fun TabGlyph(index: Int, tint: Color) {
    Canvas(modifier = Modifier.size(22.dp)) {
        val w = size.width
        val h = size.height
        when (index) {
            0 -> {
                val house = Path().apply {
                    moveTo(w * 0.50f, h * 0.06f)
                    lineTo(w * 0.93f, h * 0.40f)
                    lineTo(w * 0.93f, h * 0.94f)
                    lineTo(w * 0.73f, h * 0.94f)
                    lineTo(w * 0.73f, h * 0.79f)
                    lineTo(w * 0.27f, h * 0.79f)
                    lineTo(w * 0.27f, h * 0.94f)
                    lineTo(w * 0.07f, h * 0.94f)
                    lineTo(w * 0.07f, h * 0.40f)
                    close()
                }
                drawPath(house, color = tint)
            }
            1 -> {
                drawRoundRect(
                    color = tint,
                    topLeft = Offset(w * 0.08f, h * 0.15f),
                    size = Size(w * 0.80f, h * 0.80f),
                    cornerRadius = CornerRadius(w * 0.28f),
                    style = Stroke(width = h * 0.10f),
                )
                val chart = Path().apply {
                    moveTo(w * 0.27f, h * 0.65f)
                    lineTo(w * 0.42f, h * 0.50f)
                    lineTo(w * 0.55f, h * 0.61f)
                    lineTo(w * 0.75f, h * 0.41f)
                }
                drawPath(chart, color = tint, style = Stroke(width = h * 0.08f))
                drawCircle(color = tint, radius = w * 0.10f, center = Offset(w * 0.86f, h * 0.14f))
            }
            else -> {
                drawCircle(color = tint, radius = w * 0.22f, center = Offset(w * 0.42f, h * 0.28f))
                drawRoundRect(
                    color = tint,
                    topLeft = Offset(w * 0.06f, h * 0.65f),
                    size = Size(w * 0.72f, h * 0.32f),
                    cornerRadius = CornerRadius(w * 0.16f),
                )
                drawCircle(
                    color = tint,
                    radius = w * 0.17f,
                    center = Offset(w * 0.78f, h * 0.26f),
                    style = Stroke(width = h * 0.09f),
                )
            }
        }
    }
}
`;

export const EVERYDAY_DOCK_RN = `/**
 * Everyday Dock - Expo React Native port.
 *
 * A five-slot graphite dock: one white hairline slides under the selected
 * slot while a soft white bloom lifts above each icon and dims with distance
 * from the selection. The web component is the visual contract; this port
 * keeps the same geometry (48pt targets, 16pt gap, 8pt side padding, 2pt
 * hairline, 96pt bloom) and the same 400ms slide.
 *
 * Icons are drawn with react-native-svg so the bar has no icon-font or
 * vector-icons dependency. Reduce-motion snaps the hairline and the blooms.
 */
import React, { useEffect, useRef, useState } from 'react';
import {
  AccessibilityInfo,
  Animated,
  Easing,
  Pressable,
  StyleProp,
  StyleSheet,
  View,
  ViewStyle,
} from 'react-native';
import Svg, { Defs, LinearGradient, Path, Rect, Stop } from 'react-native-svg';

export interface EverydayItem {
  label: string;
  glyph: 'home' | 'bookmark' | 'add' | 'user' | 'settings';
}

export const EVERYDAY_ITEMS: EverydayItem[] = [
  { label: 'Home', glyph: 'home' },
  { label: 'Saved', glyph: 'bookmark' },
  { label: 'Create', glyph: 'add' },
  { label: 'You', glyph: 'user' },
  { label: 'Settings', glyph: 'settings' },
];

const GLYPHS: Record<EverydayItem['glyph'], string> = {
  home: 'M3 10.5 12 3l9 7.5V21a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z',
  bookmark: 'M6 3h12a1 1 0 0 1 1 1v17l-7-4.5L5 21V4a1 1 0 0 1 1-1z',
  add: 'M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM12 8v8M8 12h8',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 3.6-6 8-6s8 2 8 6',
  settings:
    'M12 15.5a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM12 2v3M12 19v3M4.2 4.2l2.1 2.1M17.7 17.7l2.1 2.1M2 12h3M19 12h3M4.2 19.8l2.1-2.1M17.7 6.3l2.1-2.1',
};

interface GlyphProps {
  glyph: EverydayItem['glyph'];
  color: string;
  weight: number;
  size: number;
}

const Glyph = ({ glyph, color, weight, size }: GlyphProps) => (
  <Svg width={size} height={size} viewBox="0 0 24 24" fill="none">
    <Path
      d={GLYPHS[glyph]}
      stroke={color}
      strokeWidth={weight}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

export interface EverydayDockProps {
  items?: EverydayItem[];
  value?: number;
  defaultValue?: number;
  onChange?: (index: number) => void;
  itemSize?: number;
  gap?: number;
  style?: StyleProp<ViewStyle>;
}

export default function EverydayDock({
  items = EVERYDAY_ITEMS,
  value,
  defaultValue = 0,
  onChange,
  itemSize = 48,
  gap = 16,
  style,
}: EverydayDockProps) {
  const [internal, setInternal] = useState(defaultValue);
  const selected = value ?? internal;
  const last = Math.max(0, items.length - 1);
  const index = Math.max(0, Math.min(selected, last));

  const slide = useRef(new Animated.Value(index)).current;
  const blooms = useRef(items.map(() => new Animated.Value(0))).current;
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    let mounted = true;
    AccessibilityInfo.isReduceMotionEnabled().then((enabled) => {
      if (mounted) setReduceMotion(enabled);
    });
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged', setReduceMotion);
    return () => {
      mounted = false;
      sub.remove();
    };
  }, []);

  useEffect(() => {
    const pitch = itemSize + gap;
    const animations = [
      Animated.timing(slide, {
        toValue: index * pitch + gap,
        duration: reduceMotion ? 0 : 400,
        easing: Easing.bezier(0.4, 0, 0.2, 1),
        useNativeDriver: false,
      }),
      ...blooms.map((bloom, slot) =>
        Animated.timing(bloom, {
          toValue: slot === index ? 1 : Math.max(0, 1 - Math.abs(index - slot) * 0.6),
          duration: reduceMotion ? 0 : 400,
          delay: slot === index && !reduceMotion ? 100 : 0,
          easing: Easing.bezier(0.4, 0, 0.2, 1),
          useNativeDriver: true,
        })
      ),
    ];
    Animated.parallel(animations).start();
  }, [index, itemSize, gap, reduceMotion, slide, blooms]);

  const select = (next: number) => {
    if (value === undefined) setInternal(next);
    onChange?.(next);
  };

  return (
    <View style={[styles.plate, style]}>
      <Animated.View
        pointerEvents="none"
        style={[styles.indicator, { width: itemSize, left: slide }]}
      />
      <View style={styles.row} accessibilityRole="tablist">
        {items.map((item, slot) => {
          const active = slot === index;
          return (
            <Pressable
              key={item.label}
              accessibilityRole="tab"
              accessibilityLabel={item.label}
              accessibilityState={{ selected: active }}
              onPress={() => select(slot)}
              style={{
                width: itemSize,
                height: itemSize,
                marginHorizontal: gap / 2,
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Animated.View
                pointerEvents="none"
                style={[
                  styles.bloom,
                  {
                    width: itemSize,
                    height: itemSize * 2,
                    marginTop: -itemSize,
                    marginLeft: -itemSize / 2,
                    opacity: blooms[slot],
                  },
                ]}
              >
                <Svg width="100%" height="100%">
                  <Defs>
                    <LinearGradient id={'bloom-' + slot} x1="0" y1="0" x2="0" y2="1">
                      <Stop offset="0" stopColor="#FFFFFF" stopOpacity="0.4" />
                      <Stop offset="1" stopColor="#FFFFFF" stopOpacity="0" />
                    </LinearGradient>
                  </Defs>
                  <Rect
                    x="0"
                    y="0"
                    width="100%"
                    height="100%"
                    rx={itemSize / 2}
                    fill={'url(#bloom-' + slot + ')'}
                  />
                </Svg>
              </Animated.View>
              <Glyph
                glyph={item.glyph}
                size={24}
                weight={active ? 2.5 : 2}
                color={active ? '#FFFFFF' : '#6B7280'}
              />
            </Pressable>
          );
        })}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  plate: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'center',
    paddingHorizontal: 8,
    paddingVertical: 12,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    backgroundColor: 'rgba(0,0,0,0.9)',
    shadowColor: '#000',
    shadowOpacity: 0.35,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 8,
    overflow: 'visible',
  },
  row: { flexDirection: 'row', alignItems: 'center' },
  indicator: {
    position: 'absolute',
    top: -1,
    height: 2,
    backgroundColor: '#FFFFFF',
  },
  bloom: {
    position: 'absolute',
    top: 0,
    left: '50%',
  },
});
`;

export const EVERYDAY_DOCK_KT = `package com.uihub.mobile

import android.provider.Settings

/**
 * Everyday Dock - Jetpack Compose port.
 *
 * Same contract as the web component: five 48.dp targets with a 16.dp gap,
 * a 2.dp white hairline that slides under the selected slot, and a soft white
 * bloom above each icon whose alpha falls by 40% per slot of distance from the
 * selection. The hairline and the blooms animate with one 400ms tween, and
 * reduce-motion (ANIMATOR_DURATION_SCALE = 0) snaps them.
 */
import androidx.compose.animation.core.animateDpAsState
import androidx.compose.animation.core.animateFloatAsState
import androidx.compose.animation.core.tween
import androidx.compose.foundation.background
import androidx.compose.foundation.border
import androidx.compose.foundation.clickable
import androidx.compose.foundation.interaction.MutableInteractionSource
import androidx.compose.foundation.layout.Arrangement
import androidx.compose.foundation.layout.Box
import androidx.compose.foundation.layout.Row
import androidx.compose.foundation.layout.height
import androidx.compose.foundation.layout.offset
import androidx.compose.foundation.layout.padding
import androidx.compose.foundation.layout.size
import androidx.compose.foundation.layout.width
import androidx.compose.foundation.shape.RoundedCornerShape
import androidx.compose.material.icons.Icons
import androidx.compose.material.icons.filled.AddCircle
import androidx.compose.material.icons.filled.Bookmark
import androidx.compose.material.icons.filled.Home
import androidx.compose.material.icons.filled.Person
import androidx.compose.material.icons.filled.Settings
import androidx.compose.material3.Icon
import androidx.compose.runtime.Composable
import androidx.compose.runtime.getValue
import androidx.compose.runtime.mutableIntStateOf
import androidx.compose.runtime.remember
import androidx.compose.runtime.setValue
import androidx.compose.ui.Alignment
import androidx.compose.ui.Modifier
import androidx.compose.ui.draw.clip
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.vector.ImageVector
import androidx.compose.ui.platform.LocalContext
import androidx.compose.ui.semantics.Role
import androidx.compose.ui.semantics.role
import androidx.compose.ui.semantics.semantics
import androidx.compose.ui.unit.Dp
import androidx.compose.ui.unit.dp

data class EverydayItem(val label: String, val icon: ImageVector)

val EverydayItems = listOf(
    EverydayItem("Home", Icons.Filled.Home),
    EverydayItem("Saved", Icons.Filled.Bookmark),
    EverydayItem("Create", Icons.Filled.AddCircle),
    EverydayItem("You", Icons.Filled.Person),
    EverydayItem("Settings", Icons.Filled.Settings),
)

@Composable
fun EverydayDock(
    items: List<EverydayItem> = EverydayItems,
    value: Int? = null,
    defaultValue: Int = 0,
    onChange: ((Int) -> Unit)? = null,
    itemSize: Dp = 48.dp,
    gap: Dp = 16.dp,
    modifier: Modifier = Modifier,
) {
    var internal by remember { mutableIntStateOf(defaultValue) }
    val selected = value ?: internal
    val index = selected.coerceIn(0, (items.size - 1).coerceAtLeast(0))
    val context = LocalContext.current
    val reduceMotion = remember {
        Settings.Global.getFloat(
            context.contentResolver,
            Settings.Global.ANIMATOR_DURATION_SCALE,
            1f,
        ) == 0f
    }

    val pitch = itemSize + gap
    val indicatorLeft by animateDpAsState(
        targetValue = pitch * index + gap,
        animationSpec = tween(durationMillis = if (reduceMotion) 0 else 400),
        label = "indicator",
    )

    Box(
        modifier = modifier
            .clip(RoundedCornerShape(6.dp))
            .background(Color(0xE6000000))
            .border(1.dp, Color(0x1AFFFFFF), RoundedCornerShape(6.dp))
            .padding(horizontal = 8.dp, vertical = 12.dp)
    ) {
        Box(
            modifier = Modifier
                .offset(x = indicatorLeft, y = (-1).dp)
                .width(itemSize)
                .height(2.dp)
                .background(Color.White)
        )

        Row(
            horizontalArrangement = Arrangement.Center,
            verticalAlignment = Alignment.CenterVertically,
            modifier = Modifier.semantics { role = Role.Tab }
        ) {
            items.forEachIndexed { slot, item ->
                val active = slot == index
                val distance = kotlin.math.abs(index - slot)
                val bloomTarget = if (active) 1f else (1f - distance * 0.6f).coerceAtLeast(0f)
                val bloom by animateFloatAsState(
                    targetValue = bloomTarget,
                    animationSpec = tween(durationMillis = if (reduceMotion) 0 else 400),
                    label = "bloom",
                )

                Box(
                    contentAlignment = Alignment.Center,
                    modifier = Modifier
                        .padding(horizontal = gap / 2)
                        .size(itemSize)
                        .clickable(
                            interactionSource = remember { MutableInteractionSource() },
                            indication = null,
                            onClick = {
                                if (value == null) internal = slot
                                onChange?.invoke(slot)
                            }
                        )
                ) {
                    Box(
                        modifier = Modifier
                            .offset(y = (-itemSize).div(2))
                            .size(itemSize, itemSize * 2)
                            .background(
                                brush = Brush.verticalGradient(
                                    listOf(Color(0x66FFFFFF), Color.Transparent)
                                ),
                                shape = RoundedCornerShape(percent = 50)
                            )
                            .then(Modifier)
                    ) {}
                    Icon(
                        imageVector = item.icon,
                        contentDescription = item.label,
                        tint = if (active) Color.White else Color(0xFF6B7280),
                        modifier = Modifier.size(24.dp)
                    )
                }
            }
        }
    }
}
`;

export const EVERYDAY_DOCK_USAGE = `import React, { useState } from 'react';
import { SafeAreaView } from 'react-native';
import EverydayDock, { EVERYDAY_ITEMS } from './EverydayDock';

export default function App() {
  const [tab, setTab] = useState(0);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#0B0B0C', justifyContent: 'flex-end' }}>
      <EverydayDock
        items={EVERYDAY_ITEMS}
        value={tab}
        onChange={setTab}
        itemSize={48}
        gap={16}
        style={{ marginHorizontal: 12, marginBottom: 16 }}
      />
    </SafeAreaView>
  );
}
`;

export const APPLE_LIQUID_GLASS_TAB_BAR_USAGE = `import React, { useState } from 'react';
import { SafeAreaView } from 'react-native';
import AppleLiquidGlassTabBar, { GLASS_TABS } from './AppleLiquidGlassTabBar';

export default function App() {
  const [tab, setTab] = useState(0);

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: '#99A1A5' }}>
      <AppleLiquidGlassTabBar
        tabs={GLASS_TABS}
        value={tab}
        onChange={setTab}
        height={74}
      />
    </SafeAreaView>
  );
}
`;
