import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import HomePage from "./src/Components/Screens/HomePage";
import MediclePage from "./src/Components/Screens/MediclePage";
import TaskEntrys from "./src/Components/Screens/TaskEntrys";
import Timer from "./src/Components/Screens/Timer";
import AchievmentsScreen from "./src/Components/Screens/AchievementsScreens/AchievementsScreen";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { LoginScreen } from "./src/Components/LogIn";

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
        name="Appoinmnets"
        component={AppointmentScreen}
        options={{ headerShown: false }}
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
      <Drawer.Screen name="Achievements" component={AchievmentsScreen} />
    </Drawer.Navigator>
  );
}

function MyTabs() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarActiveTintColor: "#3498db", // Color of the tab when active
        tabBarInactiveTintColor: "gray", // Color of the tab when inactive
        tabBarStyle: {
          backgroundColor: "#FFFFFF", // Background color of the tab bar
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
        name="Achievments"
        component={AchievmentsScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="trophy-outline" color={"#3498db"} size={size} />
          ),
        }}
      />
    </Tab.Navigator>
  );
}
