import { View, Text, StyleSheet } from "react-native"
import { useEffect, useState } from "react"

export default function About() {
  const fullText =
    "I am a senior at the University of Central Florida majoring in Digital Media on the Web and Interactive Media track, minoring in Computer Science. I'm a proud first-generation American with a passion for designing meaningful digital experiences. As I work toward my degree, I’m pursuing a career in UX/UI design where I can combine creativity, empathy, and problem-solving to make technology feel intuitive and accessible for everyone. I’m also a proud member of Delta Sigma Theta Sorority, Incorporated, which has shaped my commitment to service, leadership, and excellence. Whether I’m prototyping user flows or exploring new design tools, I’m driven by the belief that great design can make a real impact."

  const [typedText, setTypedText] = useState("")

  useEffect(() => {
    let i = 0

    const interval = setInterval(() => {
      setTypedText(fullText.slice(0, i))
      i++

      if (i > fullText.length) clearInterval(interval)
    }, 15)

    return () => clearInterval(interval)
  }, [])

  return (
    <View style={styles.container}>
      <Text style={styles.title}>About Me</Text>

      <Text style={styles.text}>{typedText}</Text>

      <Text style={styles.subtitle}>Skills</Text>
      <Text style={styles.item}>HTML & CSS</Text>
      <Text style={styles.item}>JavaScript</Text>
      <Text style={styles.item}>React</Text>
      <Text style={styles.item}>UX/UI Design</Text>

      <Text style={styles.subtitle}>Interests</Text>
      <Text style={styles.item}>User Experience Design</Text>
      <Text style={styles.item}>Web Design</Text>
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 25,
    backgroundColor: "#f7f5f2"
  },

  title: {
    fontSize: 28,
    fontWeight: "700",
    color: "#3b2f2f",
    marginBottom: 15
  },

  text: {
    fontSize: 15,
    color: "#5a4a42",
    lineHeight: 22,
    marginBottom: 20
  },

  subtitle: {
    fontSize: 18,
    color: "#8fbcd4",
    fontWeight: "600",
    marginTop: 15,
    marginBottom: 8
  },

  item: {
    fontSize: 14,
    color: "#3b2f2f",
    marginBottom: 4
  }
})