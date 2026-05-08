import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  RefreshControl,
} from "react-native";
import { getAllSessions, getTodaySessions, Session } from "./storage";
import { EXERCISES, SCHEDULE } from "./config";

interface Props {
  onStart: () => void;
  refreshToken: number; // increment to trigger a data reload
}

export default function HomeScreen({ onStart, refreshToken }: Props) {
  const [todaySessions, setTodaySessions] = useState<Session[]>([]);
  const [history, setHistory] = useState<Session[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  async function load() {
    const [today, all] = await Promise.all([
      getTodaySessions(),
      getAllSessions(),
    ]);
    setTodaySessions(today);
    setHistory(all.slice(0, 10));
  }

  useEffect(() => {
    load();
  }, [refreshToken]);

  async function onRefresh() {
    setRefreshing(true);
    await load();
    setRefreshing(false);
  }

  const scheduleDesc =
    SCHEDULE.intervalHours !== null
      ? `Every ${SCHEDULE.intervalHours}h (${SCHEDULE.intervalStart}–${SCHEDULE.intervalEnd})`
      : SCHEDULE.fixedTimes.join("  ·  ");

  return (
    <ScrollView
      style={styles.scroll}
      contentContainerStyle={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    >
      <Text style={styles.title}>Rehab Reminder</Text>
      <Text style={styles.scheduleLabel}>Scheduled: {scheduleDesc}</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>Today</Text>
        {todaySessions.length === 0 ? (
          <Text style={styles.cardEmpty}>No sessions completed yet.</Text>
        ) : (
          todaySessions.map((s, i) => (
            <View key={i} style={styles.sessionRow}>
              <Text style={styles.sessionTime}>
                {new Date(s.time).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </Text>
              <Text style={styles.sessionDetail}>
                {s.completedIds.length}/{EXERCISES.length} exercises
              </Text>
            </View>
          ))
        )}
      </View>

      <TouchableOpacity style={styles.startBtn} onPress={onStart}>
        <Text style={styles.startText}>Start Session Now</Text>
      </TouchableOpacity>

      {history.length > 0 && (
        <View style={styles.card}>
          <Text style={styles.cardTitle}>Recent History</Text>
          {history.map((s, i) => (
            <View key={i} style={styles.sessionRow}>
              <Text style={styles.sessionTime}>{s.date}</Text>
              <Text style={styles.sessionTime}>
                {new Date(s.time).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </Text>
              <Text style={styles.sessionDetail}>
                {s.completedIds.length}/{EXERCISES.length}
              </Text>
            </View>
          ))}
        </View>
      )}
    </ScrollView>
  );
}

const TEAL = "#00897B";

const styles = StyleSheet.create({
  scroll: { flex: 1, backgroundColor: "#FAFAFA" },
  container: { paddingTop: 70, paddingHorizontal: 20, paddingBottom: 40 },
  title: { fontSize: 30, fontWeight: "800", color: "#212121", marginBottom: 4 },
  scheduleLabel: { fontSize: 13, color: "#9E9E9E", marginBottom: 28 },
  card: {
    backgroundColor: "#FFF",
    borderRadius: 16,
    padding: 20,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 6,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  cardTitle: { fontSize: 16, fontWeight: "700", color: "#424242", marginBottom: 12 },
  cardEmpty: { fontSize: 14, color: "#9E9E9E" },
  sessionRow: {
    flexDirection: "row",
    gap: 12,
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: "#F5F5F5",
  },
  sessionTime: { fontSize: 14, color: "#616161", minWidth: 80 },
  sessionDetail: { fontSize: 14, color: TEAL, fontWeight: "600" },
  startBtn: {
    backgroundColor: TEAL,
    borderRadius: 14,
    paddingVertical: 18,
    alignItems: "center",
    marginBottom: 24,
  },
  startText: { color: "#FFF", fontSize: 17, fontWeight: "700" },
});
