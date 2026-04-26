import { View, Text, TextInput, StyleSheet, Alert, TouchableOpacity } from "react-native"
import { useState } from "react"

export default function Contact() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")

  const handleSubmit = () => {
    if (!name || !email || !message) {
      Alert.alert("Error", "Please fill out all fields")
      return
    }

    Alert.alert("Success", "Message sent!")
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Contact</Text>

      <TextInput
        placeholder="Name"
        placeholderTextColor="#a89b93"
        style={styles.input}
        onChangeText={setName}
        value={name}
      />

      <TextInput
        placeholder="Email"
        placeholderTextColor="#a89b93"
        style={styles.input}
        onChangeText={setEmail}
        value={email}
      />

      <TextInput
        placeholder="Message"
        placeholderTextColor="#a89b93"
        style={[styles.input, styles.messageInput]}
        multiline
        onChangeText={setMessage}
        value={message}
      />

      <TouchableOpacity style={styles.button} onPress={handleSubmit}>
        <Text style={styles.buttonText}>Send Message</Text>
      </TouchableOpacity>

      <Text style={styles.footer}>
        Instagram: @beneciastephen {"\n"}
        LinkedIn: linkedin.com/in/beneciastephen {"\n"}
        Email: benecia.stephen@gmail.com
      </Text>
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
    marginBottom: 20
  },

  input: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#e6dcd2",
    padding: 14,
    borderRadius: 12,
    marginBottom: 12,
    color: "#3b2f2f"
  },

  messageInput: {
    height: 120,
    textAlignVertical: "top"
  },

  button: {
    backgroundColor: "#8fbcd4",
    padding: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 5
  },

  buttonText: {
    color: "#ffffff",
    fontWeight: "600"
  },

  footer: {
    marginTop: 25,
    fontSize: 13,
    color: "#5a4a42",
    lineHeight: 20
  }
})