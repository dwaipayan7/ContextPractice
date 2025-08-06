import { StyleSheet, Text, View, TextInput, Button } from 'react-native';
import React, { useContext, useState } from 'react';
import UserContext from '../context/UserContext';

const Login = () => {

  const[userName, setUserName]  = useState('')
  const [password, setPassword] = useState('')

  const {setUser} = useContext(UserContext)

  const handleSubmit = () => {
        setUser({userName, password})
  }

  return (
    <View style={styles.container}>
      <Text style={styles.text}>Login</Text>
      <TextInput
        style={styles.textInput}
        placeholder="username"
        placeholderTextColor="gray"
        value={userName}
        // onChangeText={() => setUserName()}
        onChange={(e) => setUserName(e.nativeEvent.text)}
      />
      <TextInput
        style={styles.textInput}
        placeholder="password"
        placeholderTextColor="gray"
        value={password}
        // onChangeText={() => setPassword()}
        onChange={(e) => setPassword(e.nativeEvent.text)}
        secureTextEntry
      />
      <View style={styles.buttonWrapper}>
        <Button title="Login" onPress={() => handleSubmit()} />
      </View>
    </View>
  );
};

export default Login;

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
    padding: 20,
    width: '100%',
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
    color: 'black',
    paddingBottom: 15,
  },
  textInput: {
    height: 40,
    borderColor: 'black',
    borderWidth: 1,
    borderRadius: 30,
    width: '100%',
    marginBottom: 10,
    color: 'black'
  },
  buttonWrapper: {
    paddingTop: 15,
    width: '100%',
  },
});
