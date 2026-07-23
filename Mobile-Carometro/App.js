import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import LoginScreen from "./src/screens/loginScreen";
import RegisterScreen from "./src/screens/registerScreen";
import HomeScreen from "./src/screens/homeScreen";
import MenuScreen from "./src/screens/menuScreen";
import UserScreen from "./src/screens/usersScreen";
import RegisterCourse from "./src/screens/registerCourse";
import AssignUsersCourse from "./src/screens/assignUsersCourse";
import ClassScreen from "./src/screens/classScreen";
import CourseScreen from "./src/screens/courseScreen";
import RegisterClass from "./src/screens/registerClass";
import StudentsScreen from "./src/screens/studentsScreen";
import RegisterStudent from "./src/screens/registerStudent";
import IncidentsScreen from "./src/screens/incidentsScreen";
import RegisterIncident from "./src/screens/registerIncident";
import AllIncidentsScreen from "./src/screens/allIncidentsScreen";
import LogsScreen from "./src/screens/logsScreen";

export default function App() {

  const Stack = createNativeStackNavigator();

  return (
   <NavigationContainer>
    <Stack.Navigator>
      <Stack.Screen name="Home" component={HomeScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="RegisterCourse" component={RegisterCourse} options={{ headerShown: false }}/>
      <Stack.Screen name="Register" component={RegisterScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="Login" component={LoginScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="Menu" component={MenuScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="User" component={UserScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="AssignUsersCourse" component={AssignUsersCourse} options={{ headerShown: false }}/>
      <Stack.Screen name="ClassScreen" component={ClassScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="CourseScreen" component={CourseScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="RegisterClass" component={RegisterClass} options={{ headerShown: false }}/>
      <Stack.Screen name="StudentsScreen" component={StudentsScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="RegisterStudent" component={RegisterStudent} options={{ headerShown: false }}/>
      <Stack.Screen name="IncidentsScreen" component={IncidentsScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="RegisterIncident" component={RegisterIncident} options={{ headerShown: false }}/>
      <Stack.Screen name="AllIncidentsScreen" component={AllIncidentsScreen} options={{ headerShown: false }}/>
      <Stack.Screen name="LogsScreen" component={LogsScreen} options={{ headerShown: false }}/>
    </Stack.Navigator>
   </NavigationContainer>
  );
}