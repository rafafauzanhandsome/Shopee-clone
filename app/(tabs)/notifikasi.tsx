import { Ionicons } from "@expo/vector-icons";
import React from "react";
import {
  FlatList,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

/* =======================
   DATA
======================= */

type IconName = keyof typeof Ionicons.glyphMap;

const notifCategories: Array<{
  id: string;
  title: string;
  subtitle: string;
  icon: IconName;
  count: number;
}> = [
  {
    id: "promo",
    title: "Promo Shopee",
    subtitle: "Voucher & diskon spesial",
    icon: "pricetag-outline",
    count: 15,
  },
  {
    id: "live",
    title: "Live, Video & Hadiah",
    subtitle: "Voucher & event live",
    icon: "videocam-outline",
    count: 9,
  },
  {
    id: "finance",
    title: "Keuangan",
    subtitle: "Saldo & proteksi",
    icon: "wallet-outline",
    count: 1,
  },
  {
    id: "info",
    title: "Info Shopee",
    subtitle: "Info & kebijakan",
    icon: "information-circle-outline",
    count: 3,
  },
];

const notifications: Array<{
  id: string;
  title: string;
  message: string;
  time: string;
  icon: IconName;
  unread: boolean;
}> = [
  {
    id: "1",
    title: "Pesanan Dikirim",
    message: "Pesanan kamu sedang dalam perjalanan 🚚",
    time: "1 jam lalu",
    icon: "cube-outline",
    unread: true,
  },
  {
    id: "2",
    title: "Promo Spesial!",
    message: "Diskon sampai 50% khusus hari ini 🔥",
    time: "3 jam lalu",
    icon: "pricetag-outline",
    unread: true,
  },
  {
    id: "3",
    title: "Live Shopee",
    message: "Toko Rafa Official sedang live sekarang 🎥",
    time: "Kemarin",
    icon: "videocam-outline",
    unread: false,
  },
];

const orderNotifications = [
  {
    id: "o1",
    title: "Pesanan Diserahkan ke Jasa Kirim",
    desc: "Cek rincian dan lacak pesanan",
    extra: "2602098TWVJ5G8",
    time: "09-02-2026 20:54",
  },
  {
    id: "o2",
    title: "Pesanan Selesai",
    desc: "Nilai pesanan sebelum",
    extra: "09-06-2026 • +25 Koin",
    time: "09-02-2026 12:43",
  },
];

/* =======================
   COMPONENT
======================= */

export default function Notifikasi() {
  return (
    <SafeAreaView style={styles.container}>
      {/* HEADER */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>Notifikasi</Text>
      </View>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* KATEGORI ATAS */}
        <View style={styles.section}>
          {notifCategories.map((item) => (
            <TouchableOpacity key={item.id} style={styles.categoryItem}>
              <View style={styles.iconBox}>
                <Ionicons name={item.icon} size={22} color="#ee4d2d" />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.message}>{item.subtitle}</Text>
              </View>

              <View style={styles.badge}>
                <Text style={styles.badgeText}>{item.count}</Text>
              </View>

              <Ionicons name="chevron-forward" size={18} color="#9ca3af" />
            </TouchableOpacity>
          ))}
        </View>

        {/* STATUS PESANAN */}
        <View style={styles.statusHeader}>
          <Text style={styles.statusTitle}>Status Pesanan</Text>
          <Text style={styles.readAll}>Tandai Sudah Dibaca</Text>
        </View>

        {orderNotifications.map((item) => (
          <View key={item.id} style={styles.orderItem}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.message}>
              {item.desc} <Text style={{ color: "#10b981" }}>{item.extra}</Text>
            </Text>
            <Text style={styles.time}>{item.time}</Text>
          </View>
        ))}

        {/* NOTIFIKASI BIASA */}
        <FlatList
          data={notifications}
          keyExtractor={(item) => item.id}
          scrollEnabled={false}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={[styles.item, item.unread && styles.unreadItem]}
            >
              <View style={styles.iconBox}>
                <Ionicons name={item.icon} size={22} color="#ee4d2d" />
              </View>

              <View style={{ flex: 1 }}>
                <Text style={styles.title}>{item.title}</Text>
                <Text style={styles.message} numberOfLines={2}>
                  {item.message}
                </Text>
                <Text style={styles.time}>{item.time}</Text>
              </View>

              {item.unread && <View style={styles.dot} />}
            </TouchableOpacity>
          )}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

/* =======================
   STYLES
======================= */

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },

  header: {
    backgroundColor: "#fff",
    padding: 16,
    borderBottomWidth: 1,
    borderColor: "#e5e7eb",
  },

  headerTitle: {
    fontSize: 18,
    fontWeight: "700",
    color: "#111",
  },

  section: {
    backgroundColor: "#fff",
    marginBottom: 8,
  },

  categoryItem: {
    flexDirection: "row",
    alignItems: "center",
    padding: 14,
    borderBottomWidth: 1,
    borderColor: "#f0f0f0",
  },

  iconBox: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: "#fff0eb",
    justifyContent: "center",
    alignItems: "center",
    marginRight: 12,
  },

  badge: {
    backgroundColor: "#ee4d2d",
    borderRadius: 12,
    paddingHorizontal: 8,
    paddingVertical: 2,
    marginRight: 6,
  },

  badgeText: {
    color: "#fff",
    fontSize: 12,
    fontWeight: "700",
  },

  statusHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    padding: 14,
    backgroundColor: "#fff",
    marginTop: 8,
  },

  statusTitle: {
    fontWeight: "700",
    color: "#111",
  },

  readAll: {
    color: "#ee4d2d",
    fontSize: 12,
  },

  orderItem: {
    backgroundColor: "#fff",
    padding: 14,
    borderBottomWidth: 1,
    borderColor: "#f0f0f0",
  },

  item: {
    flexDirection: "row",
    backgroundColor: "#fff",
    padding: 14,
    borderBottomWidth: 1,
    borderColor: "#f0f0f0",
    alignItems: "center",
  },

  unreadItem: {
    backgroundColor: "#fff7f4",
  },

  title: {
    fontSize: 14,
    fontWeight: "700",
    color: "#111",
  },

  message: {
    fontSize: 13,
    color: "#4b5563",
    marginTop: 2,
  },

  time: {
    fontSize: 11,
    color: "#9ca3af",
    marginTop: 6,
  },

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#ee4d2d",
    marginLeft: 8,
  },
});
