import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "$/screen/HomeScreen";
const Stack = createNativeStackNavigator<{
  Home:undefined
}>();
export default function Screens() {
  return <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Group screenOptions={{presentation:"modal"}}>
        <Stack.Screen name="Home" component={HomeScreen} />
        {/* <Stack.Screen name="Details" component={DetailsScreen} /> */}
        </Stack.Group>
      </Stack.Navigator>
    </NavigationContainer>;
}