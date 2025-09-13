import { StyleSheet, Text, View } from "react-native";
import React from "react";
import { Link } from "expo-router";
import DateTimePicker from '@react-native-community/datetimepicker';
import { TextInput } from "react-native";
import { Button } from "react-native";
import Icon from "react-native-vector-icons/MaterialCommunityIcons";
import { TouchableOpacity } from "react-native";

const index = () => {
  // Define states and hooks
  const [date, setDate] = React.useState(new Date());
  const [showPicker, setShowPicker] = React.useState(false);
  const [age, setAge] = React.useState("");

  // Function for handling date selection
  const onDateSelection = (event, selectedDate) => {
    setShowPicker(false);
    if (selectedDate) {
      setDate(selectedDate); 
      calculateAge(selectedDate);
    }
  }
  
  // Function to calculate age
  const calculateAge = (birthDate) => {
    if (!birthDate) return;
    if (isNaN(birthDate.getTime())) {
      setAge("Invalid date");
      return;
    }
    const today = new Date();
    setAge(today.getFullYear() - birthDate.getFullYear());    // Get year difference
  }

  return (
    <View style={styles.container}>
      <View style={styles.box}>
            <Icon name="weather-sunny" size={32} color="darkgoldenrod" marginBottom={30} />
            <Text style={styles.title}>Age Calculator</Text>
            <Text style={styles.subtitle}>How many trips have you made around the sun?</Text>
            <Text style={styles.label}>Select your date of birth</Text>
            <View style={styles.inputContainer}>
            <TouchableOpacity onPress={() => setShowPicker(true)} style={styles.calendar}>
              <Icon name="calendar" size={30} color="darkolivegreen" />
            </TouchableOpacity>
            {showPicker && (
              <DateTimePicker
                style={styles.datePicker}
                value={date}    
                mode="date"
                display="default"
                onChange={onDateSelection}
              />
            )}
            </View>
              {age !== "" && 
                <Text style={styles.output}>Your age is: {age}</Text>
              }
      </View>
    </View>
  );
};

export default index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    margin: "5%",
    backgroundColor: "darkolivegreen",
  },
  box: {
    width: "95%",
    height: "75%",
    borderWidth: 3,
    borderColor: "darkgoldenrod",
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "floralwhite",
  },
  title: {
    fontSize: 25,
    fontFamily: "Courier",
    fontWeight: "bold",
    color: "darkolivegreen",
  },
  subtitle: {
    fontSize: 15,
    fontFamily: "Courier",
    fontWeight: "bold",
    color: "darkgoldenrod",
    marginTop: 10,
    textAlign: "center",
  },
  label: {
    fontSize: 15,
    fontFamily: "Courier",
    fontWeight: "bold",
    color: "darkgoldenrod",
    marginTop: 50,
  },
  output: {
    fontSize: 18,
    fontFamily: "Courier",
    fontWeight: "bold",
    color: "darkolivegreen",
    marginTop: 50,
    textAlign: "center",
  }, 
  inputContainer: {
    borderColor: "darkgoldenrod",
    borderWidth: 2,
    borderRadius: 5,
    height: 40,
    width: "50%",
    marginTop: 10,
    marginBottom: 20,
  }, 
  calendar: {
    position: "absolute",
    top: 0,
    bottom: 0,
    left: 0,
    right: 0,
    alignItems: "center",
    justifyContent: "center",
  },
  datePicker: {
    position: "absolute",
    left: 10,
    top: 60,
    zIndex: 1,
    backgroundColor: "floralwhite",
  },  
});
