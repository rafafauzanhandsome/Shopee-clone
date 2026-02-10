import { Ionicons } from "@expo/vector-icons";
import { ResizeMode, Video } from "expo-av";
import React, { useRef, useState } from "react";
import {
  Dimensions,
  FlatList,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const { height: SCREEN_HEIGHT } = Dimensions.get("window");

const liveVideos = [
  {
    id: "1",
    uri: "https://www.w3schools.com/html/mov_bbb.mp4",
    shop: "Beruang Store",
    desc: "Diskon besar hari ini ✨",
  },
  {
    id: "2",
    uri: "https://www.w3schools.com/html/movie.mp4",
    shop: "Rush Fashion",
    desc: "Baju viral, stok terbatas 🔥",
  },
  {
    id: "3",
    uri: "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4",
    shop: "Warung Cantik",
    desc: "Skincare best seller 💄",
  },
  {
    id: "4",
    uri: "https://media.w3.org/2010/05/sintel/trailer.mp4",
    shop: "Raps film",
    desc: "Harga live paling murah ⚡",
  },
  {
    id: "5",
    uri: "https://media.w3.org/2010/05/bunny/trailer.mp4",
    shop: "Botak Store",
    desc: "Checkout sekarang 🛒",
  },
];

export default function Live() {
  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={liveVideos}
        keyExtractor={(item) => item.id}
        pagingEnabled
        snapToInterval={SCREEN_HEIGHT}
        decelerationRate="fast"
        showsVerticalScrollIndicator={false}
        getItemLayout={(_, index) => ({
          length: SCREEN_HEIGHT,
          offset: SCREEN_HEIGHT * index,
          index,
        })}
        renderItem={({ item }) => <LiveItem item={item} />}
      />
    </SafeAreaView>
  );
}

function LiveItem({ item }: any) {
  const videoRef = useRef<Video>(null);
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(128);

  const handleLike = () => {
    setLiked(!liked);
    setLikeCount((prev) => (liked ? prev - 1 : prev + 1));
  };

  return (
    <View style={styles.itemContainer}>
      {/* VIDEO */}
      <Video
        ref={videoRef}
        source={{ uri: item.uri }}
        style={styles.video}
        resizeMode={ResizeMode.CONTAIN}
        shouldPlay
        isLooping
      />

      {/* OVERLAY */}
      <View style={styles.overlay}>
        {/* RIGHT ACTION */}
        <View style={styles.rightActions}>
          <TouchableOpacity onPress={handleLike} style={styles.actionBtn}>
            <Ionicons
              name={liked ? "heart" : "heart-outline"}
              size={30}
              color={liked ? "#ee4d2d" : "#fff"}
            />
            <Text style={styles.actionText}>{likeCount}</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtn}>
            <Ionicons name="chatbubble-outline" size={28} color="#fff" />
            <Text style={styles.actionText}>Komentar</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.actionBtn}>
            <Ionicons name="arrow-redo-outline" size={28} color="#fff" />
            <Text style={styles.actionText}>Teruskan</Text>
          </TouchableOpacity>
        </View>

        {/* BOTTOM LEFT */}
        <View style={styles.bottomLeft}>
          <Text style={styles.shopName}>{item.shop}</Text>
          <Text style={styles.desc}>{item.desc}</Text>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#000",
  },

  itemContainer: {
    height: SCREEN_HEIGHT,
    width: "100%",
    backgroundColor: "#000",
  },

  video: {
    ...StyleSheet.absoluteFillObject,
  },

  overlay: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: "space-between",
  },

  rightActions: {
    position: "absolute",
    right: 14,
    bottom: 140,
    alignItems: "center",
    gap: 18,
  },

  actionBtn: {
    alignItems: "center",
  },

  actionText: {
    color: "#fff",
    fontSize: 12,
    marginTop: 4,
  },

  bottomLeft: {
    position: "absolute",
    left: 16,
    bottom: 30,
    width: "70%",
  },

  shopName: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },

  desc: {
    color: "#e5e7eb",
    fontSize: 13,
    marginTop: 4,
    marginBottom: 80,
  },
});
