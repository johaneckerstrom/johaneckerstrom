import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from "react-native";
import { EXERCISES } from "./config";
import { saveSession } from "./storage";

interface Props {
  onDone: () => void;
}

export default function ChecklistScreen({ onDone }: Props) {
  const [checked, setChecked] = useState<Set<string>>(new Set());

  function toggle(id: string) {
    setChecked((prev) => {
      const next = new Set(prev);
      next.has(id) ? next.delete(id) : next.add(id);
      return next;
    });
  }

  async function handleSubmit() {
    const allDone = checked.size === EXERCISES.length;

    if (!allDone) {
      Alert.alert(
        "Not all exercises checked",
        "Are you sure you want to submit without completing all exercises?",
        [
          { text: "Go back", style: "cancel" },
          {
            text: "Submit anyway",
            style: "destructive",
            onPress: () => commit(),
          },
        ]
      );
    } else {
      await commit();
    }
  }

  async function commit() {
    await saveSession(Array.from(checked));
    onDone();
  }

  const allDone = checked.size === EXERCISES.length;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Rehab Exercises</Text>
      <Text style={styles.subtitle}>Check off each exercise as you do it.</Text>

      <ScrollView style={styles.list} contentContainerStyle={styles.listContent}>
        {EXERCISES.map((ex) => {
          const done = checked.has(ex.id);
          return (
            <TouchableOpacity
              key={ex.id}
              style={[styles.item, done && styles.itemDone]}
              onPress={() => toggle(ex.id)}
              activeOpacity={0.7}
            >
              <View style={[styles.checkbox, done && styles.checkboxDone]}>
                {done && <Text style={styles.checkmark}>✓</Text>}
              </View>
              <View style={styles.itemText}>
                <Text style={[styles.exerciseName, done && styles.textDone]}>
                  {ex.name}
                </Text>
                <Text style={styles.reps}>{ex.reps}</Text>
                {ex.notes ? (
                  <Text style={styles.notes}>{ex.notes}</Text>
                ) : null}
              </View>
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <View style={styles.footer}>
        <Text style={styles.progress}>
          {checked.size} / {EXERCISES.length} completed
        </Text>
        <TouchableOpacity
          style={[styles.submitBtn, allDone && styles.submitBtnReady]}
          onPress={handleSubmit}
        >
          <Text style={styles.submitText}>
            {allDone ? "All done! Submit ✓" : "Submit"}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const TEAL = "#00897B";
const TEAL_LIGHT = "#E0F2F1";
const GREY = "#9E9E9E";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FAFAFA",
    paddingTop: 60,
  },
  title: {
    fontSize: 26,
    fontWeight: "700",
    textAlign: "center",
    color: "#212121",
  },
  subtitle: {
    fontSize: 14,
    color: GREY,
    textAlign: "center",
    marginTop: 4,
    marginBottom: 20,
  },
  list: { flex: 1 },
  listContent: { paddingHorizontal: 20, paddingBottom: 20 },
  item: {
    flexDirection: "row",
    alignItems: "flex-start",
    backgroundColor: "#FFFFFF",
    borderRadius: 12,
    padding: 16,
    marginBottom: 12,
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 4,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  itemDone: {
    backgroundColor: TEAL_LIGHT,
  },
  checkbox: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: GREY,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 14,
    marginTop: 2,
  },
  checkboxDone: {
    borderColor: TEAL,
    backgroundColor: TEAL,
  },
  checkmark: {
    color: "#FFF",
    fontWeight: "700",
    fontSize: 16,
  },
  itemText: { flex: 1 },
  exerciseName: {
    fontSize: 17,
    fontWeight: "600",
    color: "#212121",
  },
  textDone: { color: TEAL },
  reps: {
    fontSize: 14,
    color: GREY,
    marginTop: 2,
  },
  notes: {
    fontSize: 13,
    color: "#757575",
    marginTop: 4,
    fontStyle: "italic",
  },
  footer: {
    paddingHorizontal: 20,
    paddingBottom: 40,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#EEEEEE",
    backgroundColor: "#FAFAFA",
  },
  progress: {
    textAlign: "center",
    color: GREY,
    fontSize: 14,
    marginBottom: 12,
  },
  submitBtn: {
    backgroundColor: GREY,
    borderRadius: 14,
    paddingVertical: 16,
    alignItems: "center",
  },
  submitBtnReady: {
    backgroundColor: TEAL,
  },
  submitText: {
    color: "#FFF",
    fontSize: 17,
    fontWeight: "700",
  },
});
