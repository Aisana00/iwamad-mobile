import { StyleSheet, Text } from 'react-native';
import { useHolidays } from '../hooks/useHolidays';

type Props = {
  date: string;
};

export default function HolidayNote({ date }: Props) {
  const year = Number(date.slice(0, 4));
  const { data, isPending, isError } = useHolidays(year);

  if (isPending) {
    return <Text style={styles.muted}>Checking holidays</Text>;
  }

  if (isError) {
    return <Text style={styles.error}>Holidays unavailable</Text>;
  }

  const holiday = data.find((h) => h.date === date);

  if (holiday) {
    return <Text style={styles.holiday}>Public holiday: {holiday.name}</Text>;
  }

  return <Text style={styles.muted}>Not a public holiday</Text>;
}

const styles = StyleSheet.create({
  muted: { fontSize: 14, color: '#777' },
  error: { fontSize: 14, color: '#b91c1c' },
  holiday: { fontSize: 14, color: '#15803d', fontWeight: '600' },
});