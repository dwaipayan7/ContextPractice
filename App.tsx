import { StyleSheet, View, Text } from 'react-native';
import UserContextProvider from './src/context/UserContextProvider';
import Login from './src/components/Login';
import Profile from './src/components/Profile';

function App() {
  // const isDarkMode = useColorScheme() === 'dark';

  return (
    <UserContextProvider>
      <View style={styles.container}>
        <Login />
        <Profile/>

        {/* <Text style={styles.title}>Good Morning Dwaipayan !!</Text> */}
      </View>
    </UserContextProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: 'white',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#000',
  },
});

export default App;
