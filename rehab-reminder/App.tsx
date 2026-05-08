import React, { useEffect, useRef, useState } from "react";
import { SafeAreaView, StatusBar, StyleSheet, Text } from "react-native";
import * as Notifications from "expo-notifications";
import { requestPermissions, scheduleNotifications } from "./src/notifications";
import HomeScreen from "./src/HomeScreen";
import ChecklistScreen from "./src/ChecklistScreen";

type Screen = "home" | "checklist";

export default function App() {
  const [screen, setScreen] = useState<Screen>("home");
  const [permissionGranted, setPermissionGranted] = useState<boolean | null>(null);
  const [homeRefreshToken, setHomeRefreshToken] = useState(0);
  const notifListener = useRef<Notifications.EventSubscription | null>(null);
  const responseListener = useRef<Notifications.EventSubscription | null>(null);

  useEffect(() => {
    (async () => {
      const granted = await requestPermissions();
      setPermissionGranted(granted);
      if (granted) {
        await scheduleNotifications();
      }
    })();

    // Foreground notification received — go straight to checklist
    notifListener.current = Notifications.addNotificationReceivedListener(() => {
      setScreen("checklist");
    });

    // Notification tapped from background / killed state
    responseListener.current = Notifications.addNotificationResponseReceivedListener(() => {
      setScreen("checklist");
    });

    return () => {
      notifListener.current?.remove();
      responseListener.current?.remove();
    };
  }, []);

  // Handle launch from a notification tap while the app was killed
  useEffect(() => {
    Notifications.getLastNotificationResponseAsync().then((response) => {
      if (response) setScreen("checklist");
    });
  }, []);

  function handleChecklistDone() {
    setHomeRefreshToken((t) => t + 1);
    setScreen("home");
  }

  if (permissionGranted === false) {
    return (
      <SafeAreaView style={styles.center}>
        <Text style={styles.permissionText}>
          Notifications are disabled. Please enable them in Settings → Rehab
          Reminder so you receive exercise reminders.
        </Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.root}>
      <StatusBar barStyle="dark-content" backgroundColor="#FAFAFA" />
      {screen === "home" ? (
        <HomeScreen
          onStart={() => setScreen("checklist")}
          refreshToken={homeRefreshToken}
        />
      ) : (
        <ChecklistScreen onDone={handleChecklistDone} />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: "#FAFAFA" },
  center: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 32,
    backgroundColor: "#FAFAFA",
  },
  permissionText: {
    fontSize: 16,
    color: "#616161",
    textAlign: "center",
    lineHeight: 24,
  },
});
