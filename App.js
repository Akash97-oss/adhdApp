import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import HomePage from "./src/Components/Screens/HomePage";
import MediclePage from "./src/Components/Screens/MediclePage";
import TaskEntrys from "./src/Components/Screens/TaskEntrys";
import Timer from "./src/Components/Screens/Timer";
import AchievementsScreen from "./src/Components/Screens/AchievementsScreen";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { LoginScreen } from "./src/Components/LogIn";
import DiagnosesScreen from "./src/Components/Screens/DiagnosesScreen";
import PrescriptionScreen from "./src/Components/Screens/PrescriptionScreen";

import Ionicons from "react-native-vector-icons/Ionicons";
import { TaskProvider } from "./src/Components/API/TaskContext";
import AppointmentScreen from "./src/Components/Screens/AppointmentScreen";

const Tab = createBottomTabNavigator();
const HomeStack = createStackNavigator();
const Drawer = createDrawerNavigator();

function HomeStackScreen() {
  return (
    <HomeStack.Navigator>
      <HomeStack.Screen
        name="HomePage"
        component={HomePage}
        options={{ headerShown: true, headerTitle: "Home" }}
      />
      <HomeStack.Screen
        name="Tasks"
        component={TaskEntrys}
        options={{ headerShown: false }}
      />
      <HomeStack.Screen
        name="AppointmentScreen"
        component={AppointmentScreen}
        options={{ headerShown: true }}
      />
      <HomeStack.Screen
        name="DiagnosesScreen"
        component={DiagnosesScreen}
        options={{ headerShown: true }}
      />
      <HomeStack.Screen
        name="PrescriptionScreen"
        component={PrescriptionScreen}
        options={{ headerShown: true }}
      />
      <HomeStack.Screen
        name="LogIn"
        component={LoginScreen}
        options={{ headerShown: true }}
      />
    </HomeStack.Navigator>
  );
}

export default function App() {
  return (
    <TaskProvider>
      <NavigationContainer>
        <MyDrawer />
      </NavigationContainer>
    </TaskProvider>
  );
}

function MyDrawer() {
  return (
    <Drawer.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Drawer.Screen name="Tabs" component={MyTabs} />

      <Drawer.Screen
        name="HomeTabs"
        component={MyTabs}
        options={{ drawerLabel: "Home" }}
      />
      <Drawer.Screen
        name="Login"
        component={LoginScreen}
        options={{ drawerLabel: "Login" }}
      />
      <Drawer.Screen name="Achievements" component={AchievementsScreen} />
    </Drawer.Navigator>
  );
}

function MyTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: "#3498db",
        tabBarInactiveTintColor: "gray",
        tabBarStyle: {
          backgroundColor: "#FFFFFF",
        },
      }}
    >
      <Tab.Screen
        name="Home"
        component={HomeStackScreen}
        options={{
          headerShown: false,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" color={"#3498db"} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Medical Page"
        component={MediclePage}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="medkit-outline" color={"#3498db"} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Timer"
        component={Timer}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="timer-outline" color={"#3498db"} size={size} />
          ),
        }}
      />
      <Tab.Screen
        name="Achievements"
        component={AchievementsScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="trophy-outline" color={"#3498db"} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
