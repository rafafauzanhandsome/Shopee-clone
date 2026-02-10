import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import React, { useEffect, useState } from "react";
import {
  FlatList,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

type ProductsType = {
  id: number;
  image: string;
  price: number;
  category: string;
  description: string;
};

export default function Detailproduct() {
  const params = useLocalSearchParams();
  const product: ProductsType = JSON.parse(params.product as string);

  const [recommended, setRecommended] = useState<ProductsType[]>([]);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((res) => {
        const filtered = res.filter(
          (item: ProductsType) => item.id !== product.id,
        );
        setRecommended(filtered);
      });
  }, []);

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* IMAGE */}
        <View style={styles.imageWrapper}>
          <TouchableOpacity
            style={styles.backBtn}
            onPress={() => router.back()}
          >
            <Ionicons name="chevron-back" size={26} color="#111" />
          </TouchableOpacity>

          <Image source={{ uri: product.image }} style={styles.image} />
        </View>

        {/* CONTENT */}
        <View style={styles.content}>
          <View style={styles.priceRow}>
            <Text style={styles.price}>Rp {product.price * 15000}</Text>

            <TouchableOpacity onPress={() => setLiked(!liked)}>
              <Ionicons
                name={liked ? "heart" : "heart-outline"}
                size={26}
                color={liked ? "#ee4d2d" : "#374151"}
              />
            </TouchableOpacity>
          </View>

          <Text style={styles.productName}>{product.category}</Text>

          <View style={styles.row}>
            <View style={styles.starRow}>
              <Ionicons name="star" size={14} color="#facc15" />
              <Text style={styles.rating}>4.8</Text>
            </View>
            <Text style={styles.sold}>Terjual 2,3RB+</Text>
          </View>

          <Text style={styles.descTitle}>Deskripsi Produk</Text>
          <Text style={styles.desc}>{product.description}</Text>
        </View>

        {/* RECOMMENDED */}
        <Text style={styles.sectionTitle}>Rekomendasi untuk kamu</Text>

        <FlatList
          data={recommended}
          horizontal
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{ paddingHorizontal: 16 }}
          renderItem={({ item }) => (
            <TouchableOpacity
              style={styles.recoCard}
              onPress={() =>
                router.push({
                  pathname: "/Detailproduct",
                  params: { product: JSON.stringify(item) },
                })
              }
            >
              <Image source={{ uri: item.image }} style={styles.recoImage} />

              <Text numberOfLines={1} style={styles.recoName}>
                {item.category}
              </Text>

              <View style={styles.starRowSmall}>
                <Ionicons name="star" size={12} color="#facc15" />
                <Text style={styles.smallRating}>4.7</Text>
              </View>

              <Text numberOfLines={2} style={styles.recoDesc}>
                {item.description}
              </Text>

              <View style={styles.recoBottom}>
                <Text style={styles.recoPrice}>Rp {item.price * 15000}</Text>

                <TouchableOpacity style={styles.addBtn}>
                  <Ionicons name="cart" size={14} color="#fff" />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          )}
        />

        {/* GRID */}
        <View style={styles.gridWrapper}>
          {recommended.map((item) => (
            <TouchableOpacity
              key={item.id}
              style={styles.gridCard}
              onPress={() =>
                router.push({
                  pathname: "/Detailproduct",
                  params: { product: JSON.stringify(item) },
                })
              }
            >
              <Image source={{ uri: item.image }} style={styles.gridImage} />

              <Text numberOfLines={1} style={styles.gridName}>
                {item.category}
              </Text>

              <View style={styles.starRowSmall}>
                <Ionicons name="star" size={12} color="#facc15" />
                <Text style={styles.smallRating}>4.6</Text>
              </View>

              <Text numberOfLines={2} style={styles.gridDesc}>
                {item.description}
              </Text>

              <View style={styles.gridBottom}>
                <Text style={styles.gridPrice}>Rp {item.price * 15000}</Text>

                <TouchableOpacity style={styles.addBtn}>
                  <Ionicons name="cart" size={14} color="#fff" />
                </TouchableOpacity>
              </View>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: "#f5f5f5" },

  imageWrapper: {
    backgroundColor: "#fff",
    paddingTop: 20,
    alignItems: "center",
  },

  backBtn: {
    position: "absolute",
    top: 16,
    left: 16,
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 4,
    elevation: 4,
  },

  image: {
    width: "90%",
    height: 260,
    resizeMode: "contain",
  },

  content: {
    backgroundColor: "#fff",
    padding: 16,
    marginTop: 8,
  },

  priceRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  price: {
    fontSize: 22,
    fontWeight: "800",
    color: "#ee4d2d",
  },

  productName: {
    fontSize: 15,
    fontWeight: "700",
    marginVertical: 6,
    color: "#111827",
  },

  row: {
    flexDirection: "row",
    gap: 12,
    marginBottom: 12,
  },

  starRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },

  rating: { fontSize: 13, fontWeight: "600" },

  sold: { fontSize: 13, color: "#6b7280" },

  descTitle: {
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 6,
  },

  desc: {
    fontSize: 13,
    lineHeight: 20,
    color: "#374151",
  },

  sectionTitle: {
    fontSize: 14,
    fontWeight: "700",
    margin: 16,
  },

  recoCard: {
    width: 160,
    backgroundColor: "#fff",
    borderRadius: 12,
    marginRight: 12,
    paddingBottom: 8,
  },

  recoImage: {
    width: "100%",
    height: 120,
    resizeMode: "contain",
  },

  recoName: {
    fontSize: 12,
    fontWeight: "600",
    paddingHorizontal: 8,
    marginTop: 4,
  },

  starRowSmall: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    paddingHorizontal: 8,
    marginTop: 2,
  },

  smallRating: {
    fontSize: 11,
    fontWeight: "600",
  },

  recoDesc: {
    fontSize: 11,
    color: "#6b7280",
    paddingHorizontal: 8,
    marginTop: 2,
  },

  recoBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 8,
    marginTop: 6,
  },

  recoPrice: {
    fontSize: 12,
    fontWeight: "700",
    color: "#ee4d2d",
  },

  addBtn: {
    backgroundColor: "#ee4d2d",
    width: 26,
    height: 26,
    borderRadius: 13,
    justifyContent: "center",
    alignItems: "center",
  },

  gridWrapper: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    padding: 16,
  },

  gridCard: {
    width: "48%",
    backgroundColor: "#fff",
    borderRadius: 12,
    marginBottom: 12,
  },

  gridImage: {
    width: "100%",
    height: 140,
    resizeMode: "contain",
  },

  gridName: {
    fontSize: 12,
    fontWeight: "600",
    paddingHorizontal: 8,
    marginTop: 4,
  },

  gridDesc: {
    fontSize: 11,
    color: "#6b7280",
    paddingHorizontal: 8,
    marginTop: 2,
  },

  gridBottom: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    padding: 8,
  },

  gridPrice: {
    fontSize: 13,
    fontWeight: "700",
    color: "#ee4d2d",
  },
});
