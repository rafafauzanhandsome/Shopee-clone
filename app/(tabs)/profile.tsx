import { Ionicons } from "@expo/vector-icons";
import React, { useEffect, useState } from "react";
import {
    Image,
    ScrollView,
    StyleSheet,
    Text,
    TouchableOpacity,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type Product = {
  id: number;
  image: string;
  title: string;
  description: string;
  price: number;
};

export default function Profile() {
  const [products, setProducts] = useState<Product[]>([]);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then(setProducts);
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={36} color="#ee4d2d" />
            </View>

            <View>
              <Text style={styles.username}>rafarizkitullah</Text>
              <Text style={styles.level}>Silver Member</Text>
            </View>
          </View>

          {/* BALANCE */}
          <View style={styles.balanceRow}>
            <BalanceItem title="ShopeePay" value="Rp0" />
            <BalanceItem title="Koin" value="25RB" />
            <BalanceItem title="Voucher" value="50+" />
          </View>
        </View>

        {/* PESANAN */}
        <Section title="Pesanan Saya" right="Lihat Riwayat">
          <View style={styles.orderRow}>
            <Order icon="wallet-outline" label="Belum Bayar" />
            <Order icon="cube-outline" label="Dikemas" />
            <Order icon="car-outline" label="Dikirim" />
            <Order icon="star-outline" label="Beri Nilai" />
          </View>
        </Section>

        {/* KEUANGAN */}
        <Section title="Keuangan">
          <View style={styles.financeGrid}>
            <FinanceCard
              icon="card-outline"
              title="SPayLater"
              desc="Bayar nanti"
            />
            <FinanceCard
              icon="cash-outline"
              title="SPinjam"
              desc="Pinjaman cepat"
            />
            <FinanceCard
              icon="business-outline"
              title="SeaBank"
              desc="Gratis transfer"
            />
            <FinanceCard
              icon="shield-checkmark-outline"
              title="Asuransi"
              desc="Proteksi belanja"
            />
          </View>
        </Section>

        {/* AKTIVITAS */}
        <Section title="Aktivitas Saya">
          <View style={styles.activityGrid}>
            <Activity icon="heart-outline" label="Favorit Saya" />
            <Activity icon="time-outline" label="Terakhir Dilihat" />
            <Activity icon="bag-handle-outline" label="Beli Lagi" />
            <Activity icon="game-controller-outline" label="Shopee Games" />
          </View>
        </Section>

        {/* RECOMMENDED */}
        <Text style={styles.recoTitle}>Kamu Mungkin Juga Suka</Text>

        <View style={styles.recoWrapper}>
          {products.map((item) => (
            <View key={item.id} style={styles.recoCard}>
              <Image source={{ uri: item.image }} style={styles.recoImage} />

              <Text numberOfLines={1} style={styles.recoName}>
                {item.title}
              </Text>

              <Text numberOfLines={2} style={styles.recoDesc}>
                {item.description}
              </Text>

              <View style={styles.recoRating}>
                <Ionicons name="star" size={14} color="#facc15" />
                <Text style={styles.ratingText}>4.8</Text>
              </View>

              <Text style={styles.recoPrice}>
                Rp {Math.floor(item.price * 15000)}
              </Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

/* COMPONENTS */
const BalanceItem = ({ title, value }: any) => (
  <View style={styles.balanceItem}>
    <Text style={styles.balanceValue}>{value}</Text>
    <Text style={styles.balanceLabel}>{title}</Text>
  </View>
);

const Order = ({ icon, label }: any) => (
  <TouchableOpacity style={styles.orderItem}>
    <Ionicons name={icon} size={24} color="#ee4d2d" />
    <Text style={styles.orderText}>{label}</Text>
  </TouchableOpacity>
);

const FinanceCard = ({ icon, title, desc }: any) => (
  <View style={styles.financeCard}>
    <Ionicons name={icon} size={24} color="#ee4d2d" />
    <Text style={styles.financeTitle}>{title}</Text>
    <Text style={styles.financeDesc}>{desc}</Text>
  </View>
);

const Activity = ({ icon, label }: any) => (
  <View style={styles.activityCard}>
    <Ionicons name={icon} size={24} color="#ee4d2d" />
    <Text style={styles.activityText}>{label}</Text>
  </View>
);

const Section = ({ title, right, children }: any) => (
  <View style={styles.section}>
    <View style={styles.sectionHeader}>
      <Text style={styles.sectionTitle}>{title}</Text>
      {right && <Text style={styles.seeAll}>{right}</Text>}
    </View>
    {children}
  </View>
);

/* STYLES */
const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },

  header: { backgroundColor: "#ee4d2d", padding: 16 },
  headerTop: { flexDirection: "row", alignItems: "center", gap: 12 },

  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
  },
  username: { color: "#fff", fontSize: 16, fontWeight: "700" },
  level: { color: "#fde68a", fontSize: 12 },

  balanceRow: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 12,
    marginTop: 16,
    paddingVertical: 12,
  },
  balanceItem: { flex: 1, alignItems: "center" },
  balanceValue: { fontWeight: "700" },
  balanceLabel: { fontSize: 12, color: "#6b7280" },

  section: { backgroundColor: "#fff", marginTop: 8, padding: 16 },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 12,
  },
  sectionTitle: { fontSize: 14, fontWeight: "700" },
  seeAll: { fontSize: 12, color: "#ee4d2d" },

  orderRow: { flexDirection: "row", justifyContent: "space-between" },
  orderItem: { alignItems: "center", gap: 6 },
  orderText: { fontSize: 11 },

  financeGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  financeCard: {
    width: "48%",
    backgroundColor: "#f9fafb",
    padding: 12,
    borderRadius: 10,
    marginBottom: 12,
  },
  financeTitle: { fontWeight: "700", marginTop: 6 },
  financeDesc: { fontSize: 12, color: "#6b7280" },

  activityGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
  },
  activityCard: {
    width: "48%",
    padding: 12,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#f3f4f6",
    marginBottom: 12,
  },
  activityText: { marginTop: 6, fontSize: 12 },

  recoTitle: { fontSize: 14, fontWeight: "700", margin: 16 },

  recoWrapper: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    padding: 16,
  },
  recoCard: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 10,
    marginBottom: 12,
  },
  recoImage: { width: "100%", height: 120, resizeMode: "contain" },
  recoName: { fontSize: 12, fontWeight: "700", marginTop: 6 },
  recoDesc: { fontSize: 11, color: "#6b7280", marginTop: 2 },
  recoRating: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    marginTop: 4,
  },
  ratingText: { fontSize: 12 },
  recoPrice: {
    fontSize: 13,
    fontWeight: "700",
    color: "#ee4d2d",
    marginTop: 4,
  },
});
