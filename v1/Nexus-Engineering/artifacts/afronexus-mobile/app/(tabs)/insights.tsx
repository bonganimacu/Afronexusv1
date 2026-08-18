import { Ionicons } from '@expo/vector-icons';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Header, Pill, Screen, SectionHeader, sharedStyles } from '@/components/ui';
import colors from '@/constants/colors';

const palette = colors.light;

const categories = [
  { label: 'Essentials', value: 'R 8,420', percent: 68, color: palette.tint },
  { label: 'Family', value: 'R 4,560', percent: 42, color: palette.accent },
  { label: 'Lifestyle', value: 'R 2,890', percent: 27, color: palette.purple },
  { label: 'Transport', value: 'R 1,920', percent: 18, color: palette.red },
];

export default function InsightsScreen() {
  return (
    <Screen>
      <Header eyebrow="MAKE MONEY FEEL CLEARER" title="Insights" rightIcon="calendar-outline" />
      <View style={styles.hero}>
        <View style={styles.heroOrb}><Ionicons name="sparkles-outline" size={21} color={palette.accent} /></View>
        <View style={{ flex: 1 }}><Text style={styles.heroEyebrow}>AI FINANCIAL GUIDE</Text><Text style={styles.heroTitle}>Your money has a pattern</Text><Text style={styles.heroBody}>You’re building steadier habits than last month.</Text></View>
        <Pill label="+ 12.4%" color={palette.tint} />
      </View>
      <SectionHeader title="Where your money went" action="This month" />
      <View style={styles.chartCard}>
        <View style={styles.chartHeader}><Text style={styles.chartAmount}>R 17,790</Text><Text style={styles.chartMeta}>total outgoing</Text></View>
        <View style={styles.bars}>
          {[42, 56, 48, 66, 58, 77, 70, 88, 76, 95, 83, 100].map((height, index) => <View key={index} style={styles.barColumn}><View style={[styles.bar, { height: height * 0.9, backgroundColor: index > 8 ? palette.tint : `${palette.tint}55` }]} /><Text style={styles.barLabel}>{index + 1}</Text></View>)}
        </View>
      </View>
      <SectionHeader title="Spending breakdown" />
      <View style={styles.breakdownCard}>
        {categories.map((category) => (
          <View key={category.label} style={styles.categoryRow} testID={`row-insight-${category.label}`}>
            <View style={styles.categoryCopy}><View style={[styles.categoryDot, { backgroundColor: category.color }]} /><Text style={styles.categoryLabel}>{category.label}</Text></View>
            <View style={styles.categoryMetric}><Text style={styles.categoryValue}>{category.value}</Text><Text style={styles.categoryPercent}>{category.percent}%</Text></View>
            <View style={styles.categoryTrack}><View style={[styles.categoryFill, { width: `${category.percent}%`, backgroundColor: category.color }]} /></View>
          </View>
        ))}
      </View>
      <View style={styles.nudgeCard}>
        <Ionicons name="bulb-outline" size={21} color={palette.accent} />
        <View style={{ flex: 1 }}><Text style={styles.nudgeTitle}>The next good move</Text><Text style={styles.nudgeBody}>Move R 1,200 into your Goals space before month-end and keep your buffer growing.</Text></View>
        <Pressable testID="button-open-goals" style={({ pressed }) => [styles.nudgeButton, pressed && sharedStyles.pressed]}><Ionicons name="arrow-forward" size={16} color={palette.ink} /></Pressable>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: '#1a1d27', borderWidth: 1, borderColor: '#363447', padding: 15, borderRadius: 18 },
  heroOrb: { width: 42, height: 42, borderRadius: 15, backgroundColor: `${palette.purple}25`, alignItems: 'center', justifyContent: 'center' },
  heroEyebrow: { fontFamily: 'Inter_600SemiBold', fontSize: 9, letterSpacing: 1.3, color: palette.purple },
  heroTitle: { fontFamily: 'Inter_700Bold', fontSize: 15, color: palette.foreground, marginTop: 4 },
  heroBody: { fontFamily: 'Inter_400Regular', fontSize: 10, color: palette.mutedForeground, marginTop: 3 },
  chartCard: { backgroundColor: palette.card, borderWidth: 1, borderColor: palette.border, borderRadius: 18, padding: 16 },
  chartHeader: { flexDirection: 'row', alignItems: 'baseline', gap: 8 },
  chartAmount: { fontFamily: 'Inter_700Bold', fontSize: 25, color: palette.foreground },
  chartMeta: { fontFamily: 'Inter_400Regular', fontSize: 10, color: palette.mutedForeground },
  bars: { height: 140, flexDirection: 'row', alignItems: 'flex-end', justifyContent: 'space-between', paddingTop: 20 },
  barColumn: { alignItems: 'center', gap: 7 },
  bar: { width: 10, borderRadius: 5, minHeight: 12 },
  barLabel: { fontFamily: 'Inter_500Medium', fontSize: 8, color: palette.mutedForeground },
  breakdownCard: { backgroundColor: palette.card, borderWidth: 1, borderColor: palette.border, borderRadius: 18, padding: 14, gap: 19 },
  categoryRow: { gap: 8 },
  categoryCopy: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  categoryDot: { width: 8, height: 8, borderRadius: 4 },
  categoryLabel: { fontFamily: 'Inter_600SemiBold', fontSize: 12, color: palette.foreground },
  categoryMetric: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: -3 },
  categoryValue: { fontFamily: 'Inter_700Bold', fontSize: 12, color: palette.foreground },
  categoryPercent: { fontFamily: 'Inter_600SemiBold', fontSize: 10, color: palette.mutedForeground },
  categoryTrack: { height: 6, borderRadius: 4, backgroundColor: palette.muted, overflow: 'hidden' },
  categoryFill: { height: '100%', borderRadius: 4 },
  nudgeCard: { flexDirection: 'row', alignItems: 'center', gap: 11, padding: 15, backgroundColor: '#201d14', borderRadius: 18, borderWidth: 1, borderColor: '#4a3e20' },
  nudgeTitle: { fontFamily: 'Inter_700Bold', fontSize: 13, color: palette.foreground },
  nudgeBody: { fontFamily: 'Inter_400Regular', fontSize: 11, lineHeight: 17, color: '#c6bc9c', marginTop: 4 },
  nudgeButton: { width: 34, height: 34, borderRadius: 12, alignItems: 'center', justifyContent: 'center', backgroundColor: palette.accent },
});