import React, { useState } from "react";
import { StyleSheet, Text, View, TouchableOpacity } from "react-native";

export default function App() {
  const [page, setPage] = useState("home");

  return (
    <View style={styles.container}>
      {/* Navigation */}
      <View style={styles.nav}>
        <TouchableOpacity onPress={() => setPage("home")}>
          <Text style={styles.navLink}>Home</Text>
        </TouchableOpacity>
        <TouchableOpacity onPress={() => setPage("books")}>
          <Text style={styles.navLink}>Books</Text>
        </TouchableOpacity>
      </View>

      {/* Home Page */}
      {page === "home" && (
        <View style={styles.content}>
          <Text style={styles.heading}>BookWave</Text>
          <Text style={styles.subheading}>Explore and Discover</Text>
          <Text style={styles.text}>
            Welcome BookWave! This app is very simple with minimal styling.
          </Text>
        </View>
      )}

      {/* Books Page */}
      {page === "books" && (
        <View style={styles.content}>
          <Text style={styles.heading}>Books Page</Text>
          <Text style={styles.text}>Page is coming.</Text>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f4f9",
    alignItems: "center",
    justifyContent: "flex-start",
    paddingTop: 55,
  },
  nav: {
    flexDirection: "row",
    marginBottom: 20,
  },
  navLink: {
    marginHorizontal: 15,
    fontSize: 20,
    fontWeight: "bold",
    color: "#00ff6eff",
  },
  content: {
    alignItems: "center",
    padding: 18,
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },
  subheading: {
    fontSize: 20,
    color: "black",
    marginBottom: 10,
  },
  text: {
    fontSize: 15,
    textAlign: "center",
  },
});