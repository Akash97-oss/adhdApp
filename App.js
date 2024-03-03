// App.js
import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createStackNavigator } from "@react-navigation/stack";
import HomePage from "./src/Components/Screens/HomePage";
import TaskEntry from "./src/Components/Screens/TaskEntrys";
import Ionicons from "react-native-vector-icons/Ionicons";
import MedicalPage from "./src/Components/Screens/MediclePage";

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
        component={TaskEntry}
        options={{ headerShown: false }}
      />
    </HomeStack.Navigator>
  );
}

export default function App() {
  return (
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
          component={MedicalPage}
          options={{
            tabBarIcon: ({ color, size }) => (
              <Ionicons name="medkit-outline" color={color} size={size} />
            ),
          }}
        />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
