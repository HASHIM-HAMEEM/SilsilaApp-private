// Fallback for using MaterialIcons on Android and web.

import MaterialIcons from "@expo/vector-icons/MaterialIcons";
import { SymbolWeight, SymbolViewProps } from "expo-symbols";
import { ComponentProps } from "react";
import { OpaqueColorValue, type StyleProp, type TextStyle } from "react-native";

type IconMapping = Record<SymbolViewProps["name"], ComponentProps<typeof MaterialIcons>["name"]>;
type IconSymbolName = keyof typeof MAPPING;

/**
 * SF Symbols to Material Icons mappings.
 */
const MAPPING = {
  // Navigation
  "house.fill": "home",
  "calendar": "calendar-today",
  "plus.circle.fill": "add-circle",
  "doc.fill": "description",
  "person.fill": "person",
  // Actions
  "paperplane.fill": "send",
  "chevron.right": "chevron-right",
  "chevron.left": "chevron-left",
  "chevron.left.forwardslash.chevron.right": "code",
  "xmark": "close",
  "xmark.circle.fill": "cancel",
  "checkmark": "check",
  "checkmark.circle.fill": "check-circle",
  "pencil": "edit",
  "trash": "delete",
  "plus": "add",
  "minus": "remove",
  "arrow.right": "arrow-forward",
  "arrow.left": "arrow-back",
  "arrow.up.right": "open-in-new",
  "square.and.arrow.up": "share",
  "square.and.arrow.down": "download",
  // Content
  "bell.fill": "notifications",
  "bell": "notifications-none",
  "bell.badge.fill": "notifications-active",
  "gear": "settings",
  "info.circle": "info",
  "info.circle.fill": "info",
  "questionmark.circle": "help-outline",
  "lock.fill": "lock",
  "eye": "visibility",
  "eye.slash": "visibility-off",
  "magnifyingglass": "search",
  "slider.horizontal.3": "tune",
  "line.3.horizontal": "menu",
  "ellipsis": "more-horiz",
  "ellipsis.circle": "more-horiz",
  // Profile & User
  "person.circle.fill": "account-circle",
  "person.badge.plus": "person-add",
  "person.2.fill": "group",
  "at": "alternate-email",
  // Communication
  "phone.fill": "phone",
  "envelope.fill": "email",
  "message.fill": "chat",
  "map.fill": "map",
  "location.fill": "location-on",
  "globe": "language",
  "link": "link",
  // Status
  "clock.fill": "schedule",
  "clock": "access-time",
  "calendar.badge.plus": "event",
  "calendar.badge.clock": "event-available",
  "checkmark.seal.fill": "verified",
  "exclamationmark.triangle.fill": "warning",
  "exclamationmark.circle.fill": "error",
  "wifi.slash": "wifi-off",
  // Documents
  "doc.text.fill": "article",
  "doc.text": "article",
  "folder.fill": "folder",
  "arrow.down.doc.fill": "file-download",
  // Misc
  "star.fill": "star",
  "heart.fill": "favorite",
  "bookmark.fill": "bookmark",
  "tag.fill": "label",
  "sun.max.fill": "wb-sunny",
  "moon.fill": "nightlight-round",
  "photo": "image",
  "camera.fill": "camera-alt",
  "sparkles": "auto-awesome",
  "building.2.fill": "business",
  "briefcase.fill": "work",
  "graduationcap.fill": "school",
} as IconMapping;

/**
 * An icon component that uses native SF Symbols on iOS, and Material Icons on Android and web.
 */
export function IconSymbol({
  name,
  size = 24,
  color,
  style,
}: {
  name: IconSymbolName;
  size?: number;
  color: string | OpaqueColorValue;
  style?: StyleProp<TextStyle>;
  weight?: SymbolWeight;
}) {
  return <MaterialIcons color={color} size={size} name={MAPPING[name]} style={style} />;
}

export type { IconSymbolName };
