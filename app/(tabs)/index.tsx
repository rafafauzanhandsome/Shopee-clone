import { FontAwesome5, Ionicons, MaterialIcons } from "@expo/vector-icons";
import { router } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type productsType = {
  id: number;
  image: string;
  price: number;
  category: string;
  description: string;
};

const bannerData = [
  { id: "1", image: require("../../assets/images/iklan shoopee.png") },
  { id: "2", image: require("../../assets/images/shopejaki.png") },
  { id: "3", image: require("../../assets/images/shopee3.png") },
  { id: "4", image: require("../../assets/images/iklanshoopee2.png") },
];

const menuData = [
  {
    title: "Gratis Ongkir",
    icon: <MaterialIcons name="local-shipping" size={22} color="#ee4d2d" />,
  },
  {
    title: "Flash Sale",
    icon: <Ionicons name="flash" size={22} color="#ee4d2d" />,
  },
  {
    title: "ShopeeFood",
    icon: <Ionicons name="fast-food" size={22} color="#ee4d2d" />,
  },
  {
    title: "Shopee Mall",
    icon: <FontAwesome5 name="store" size={20} color="#ee4d2d" />,
  },
  {
    title: "Pulsa",
    icon: <MaterialIcons name="phone-android" size={22} color="#ee4d2d" />,
  },
  {
    title: "Elektronik",
    icon: <MaterialIcons name="devices" size={22} color="#ee4d2d" />,
  },
  {
    title: "Fashion",
    icon: <Ionicons name="shirt" size={22} color="#ee4d2d" />,
  },
  {
    title: "Voucher",
    icon: <Ionicons name="ticket" size={22} color="#ee4d2d" />,
  },
];

export default function Index() {
  const [allData, setAllData] = useState<productsType[]>([]);
  const [data, setData] = useState<productsType[]>([]);
  const [search, setSearch] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const bannerRef = useRef<FlatList>(null);
  const { width } = Dimensions.get("window");

  // FETCH PRODUCT
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((res) => {
        setAllData(res);
        setData(res);
      });
  }, []);

  // SEARCH
  const handleSearch = (text: string) => {
    setSearch(text);

    if (text === "") {
      setData(allData);
      return;
    }

    const filtered = allData.filter((item) =>
      item.description.toLowerCase().includes(text.toLowerCase()),
    );

    setData(filtered);
  };

  // AUTO SLIDE BANNER
  useEffect(() => {
    const interval = setInterval(() => {
      let next = activeIndex + 1;
      if (next >= bannerData.length) next = 0;

      bannerRef.current?.scrollToIndex({ index: next, animated: true });
      setActiveIndex(next);
    }, 3000);

    return () => clearInterval(interval);
  }, [activeIndex]);

  const renderProduct = ({ item }: { item: productsType }) => (
    <Pressable
      style={styles.card}
      onPress={() =>
        router.push({
          pathname: "/Detailproduct",
          params: { product: JSON.stringify(item) },
        })
      }
    >
      <Image source={{ uri: item.image }} style={styles.productImage} />

      <Text numberOfLines={2} style={styles.desc}>
        {item.description}
      </Text>

      <View style={styles.bottomRow}>
        <Text style={styles.price}>Rp {item.price * 15000}</Text>

        <TouchableOpacity style={styles.cartBtn}>
          <Ionicons name="cart" size={16} color="#fff" />
        </TouchableOpacity>
      </View>
    </Pressable>
  );

  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: "#f5f5f5" }}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View style={styles.header}>
          <View style={styles.searchRow}>
            <TextInput
              placeholder="Cari di Shopee"
              placeholderTextColor="#9ca3af"
              style={styles.search}
              value={search}
              onChangeText={handleSearch}
            />
            <Ionicons
              name="chatbubble-ellipses-outline"
              size={24}
              color="#fff"
            />
            <Ionicons name="cart-outline" size={24} color="#fff" />
          </View>
        </View>

        {/* MENU */}
        <View style={styles.menuContainer}>
          {menuData.map((item) => (
            <View key={item.title} style={styles.menuItem}>
              <View style={styles.menuIcon}>{item.icon}</View>
              <Text style={styles.menuText}>{item.title}</Text>
            </View>
          ))}
        </View>

        {/* BANNER */}
        <FlatList
          ref={bannerRef}
          data={bannerData}
          horizontal
          pagingEnabled
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <Image source={item.image} style={[styles.banner, { width }]} />
          )}
        />

        {/* PRODUCT */}
        <FlatList
          data={data}
          keyExtractor={(item) => item.id.toString()}
          renderItem={renderProduct}
          numColumns={2}
          scrollEnabled={false}
          columnWrapperStyle={{ gap: 12 }}
          contentContainerStyle={{ padding: 12 }}
        />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  header: { backgroundColor: "#ee4d2d", padding: 14 },
  searchRow: { flexDirection: "row", alignItems: "center", gap: 12 },
  search: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 8,
    paddingHorizontal: 12,
    height: 40,
  },

  banner: {
    height: 200,
    resizeMode: "cover",
    marginVertical: 10,
    borderRadius: 20,
  },

  menuContainer: {
    flexDirection: "row",
    flexWrap: "wrap",
    backgroundColor: "#fff",
    paddingVertical: 16,
  },
  menuItem: { width: "25%", alignItems: "center", marginBottom: 16 },
  menuIcon: {
    width: 46,
    height: 46,
    borderRadius: 14,
    backgroundColor: "#fff",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 6,
    elevation: 2,
  },
  menuText: { fontSize: 11, color: "#374151" },

  card: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 10,
    marginBottom: 12,
    elevation: 3,
  },
  productImage: { width: "100%", height: 120, resizeMode: "contain" },
  desc: { fontSize: 12, color: "#111827", marginVertical: 6 },
  bottomRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  price: { fontSize: 13, fontWeight: "700", color: "#ee4d2d" },
  cartBtn: {
    backgroundColor: "#ee4d2d",
    width: 34,
    height: 34,
    borderRadius: 17,
    justifyContent: "center",
    alignItems: "center",
  },
});
