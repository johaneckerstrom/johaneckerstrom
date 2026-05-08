import * as Notifications from "expo-notifications";
import * as Device from "expo-device";
import { Platform } from "react-native";
import { SCHEDULE } from "./config";

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

export async function requestPermissions(): Promise<boolean> {
  if (!Device.isDevice) {
    // Simulator — skip hard permission check but allow testing
    return true;
  }

  const { status: existing } = await Notifications.getPermissionsAsync();
  if (existing === "granted") return true;

  const { status } = await Notifications.requestPermissionsAsync();
  if (status !== "granted") return false;

  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync("rehab", {
      name: "Rehab Reminders",
      importance: Notifications.AndroidImportance.HIGH,
      sound: "default",
    });
  }

  return true;
}

// Cancel all existing rehab notifications then reschedule from config.
export async function scheduleNotifications(): Promise<void> {
  await Notifications.cancelAllScheduledNotificationsAsync();

  const triggers = buildTriggers();
  for (const trigger of triggers) {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "Time for your rehab exercises 💪",
        body: "Tap to open and check off your exercises.",
        sound: "default",
        data: { screen: "checklist" },
      },
      trigger,
    });
  }
}

function buildTriggers(): Notifications.NotificationTriggerInput[] {
  if (SCHEDULE.intervalHours !== null) {
    return buildIntervalTriggers();
  }
  return buildFixedTimeTriggers();
}

function buildFixedTimeTriggers(): Notifications.NotificationTriggerInput[] {
  return SCHEDULE.fixedTimes.map((time) => {
    const [hour, minute] = time.split(":").map(Number);
    return {
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour,
      minute,
    } as Notifications.DailyTriggerInput;
  });
}

function buildIntervalTriggers(): Notifications.NotificationTriggerInput[] {
  const intervalHours = SCHEDULE.intervalHours!;
  const [startH] = SCHEDULE.intervalStart.split(":").map(Number);
  const [endH] = SCHEDULE.intervalEnd.split(":").map(Number);

  const triggers: Notifications.NotificationTriggerInput[] = [];

  for (let h = startH; h <= endH; h += intervalHours) {
    triggers.push({
      type: Notifications.SchedulableTriggerInputTypes.DAILY,
      hour: h,
      minute: 0,
    } as Notifications.DailyTriggerInput);
  }

  return triggers;
}
