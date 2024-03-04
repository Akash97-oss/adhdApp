import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import HomePage from "./src/Components/Screens/HomePage";
import MediclePage from "./src/Components/Screens/MediclePage";
import TaskEntrys from "./src/Components/Screens/TaskEntrys";

import Ionicons from "react-native-vector-icons/Ionicons";
import { TaskProvider } from "./src/Components/API/TaskContext";

const Tab = createBottomTabNavigator();
const HomeStack = createStackNavigator();

function HomeStackScreen() {
  return (
    <HomeStack.Navigator>
      <HomeStack.Screen
        name="HomePage"
        component={HomePage}
        options={{ headerShown: false }}
      />
      <HomeStack.Screen
        name="Tasks"
        component={TaskEntrys}
        options={{ headerShown: false }}
      />
    </HomeStack.Navigator>
  );
}

export default function App() {
  return (
    <TaskProvider>
      <NavigationContainer>
        <Tab.Navigator>
          <Tab.Screen
            name="Home"
            component={HomeStackScreen}
            options={{
              tabBarIcon: ({ color, size }) => (
                <Ionicons name="home-outline" color={color} size={size} />
              ),
            }}
          />
          <Tab.Screen
            name="Medical Page"
            component={MediclePage}
            options={{
              tabBarIcon: ({ color, size }) => (
                <Ionicons name="medkit-outline" color={color} size={size} />
              ),
            }}
          />
        </Tab.Navigator>
      </NavigationContainer>
    </TaskProvider>
  );
}
