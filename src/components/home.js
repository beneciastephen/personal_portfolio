import { View, Text, StyleSheet } from "react-native"
import { useEffect, useState } from "react"

export default function Home({ navigation }) {
  const fullText = "Hi, I'm Benecia Stephen"
  const [typedText, setTypedText] = useState("")

  useEffect(() => {
    let i = 0

    const interval = setInterval(() => {
      setTypedText(fullText.slice(0, i))
      i++

      if (i > fullText.length) clearInterval(interval)
    }, 70)

    return () => clearInterval(interval)
  }, [])

  return (
    <View style={styles.container}>
      <Text style={styles.title}>{typedText}</Text>

      <Text style={styles.subtitle}>Welcome to My Portfolio!</Text>

      <Text style={styles.body}>
        Digital Media Student at the University of Central Florida | UX/UI Designer
      </Text>

      <View style={styles.buttons}>
        <Text style={styles.link} onPress={() => navigation.navigate("About")}>About</Text>
        <Text style={styles.link} onPress={() => navigation.navigate("Projects")}>Projects</Text>
        <Text style={styles.link} onPress={() => navigation.navigate("Contact")}>Contact</Text>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 25,
    backgroundColor: "#f7f5f2"
  },

  title: {
    fontSize: 30,
    fontWeight: "700",
    color: "#3b2f2f",
    textAlign: "center",
    marginBottom: 10
  },

  subtitle: {
    fontSize: 18,
    color: "#8fbcd4",
    fontStyle: "italic",
    marginBottom: 10
  },

  body: {
    fontSize: 14,
    color: "#5a4a42",
    textAlign: "center",
    marginBottom: 30
  },

  buttons: {
    flexDirection: "row",
    gap: 20
  },

  link: {
    color: "#8fbcd4",
    fontWeight: "600"
  }
})