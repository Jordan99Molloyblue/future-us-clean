import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import HomeScreen from "../screens/HomeScreen";
import ForecastScreen from "../screens/ForecastScreen";
import ChatScreen from "../screens/ChatScreen";
import MatchesScreen from "../screens/MatchesScreen";
import ProfileScreen from "../screens/ProfileScreen";
import MoreScreen from "../screens/MoreScreen";
import Ionicons from "@expo/vector-icons/Ionicons";
import { palette } from "../theme/palette";

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: palette.pink,
        tabBarInactiveTintColor: "#9FB3D1",
        tabBarStyle: {
          backgroundColor: "#0A0F1F",
          borderTopColor: "#111826",
          height: 64,
          paddingBottom: 10,
          paddingTop: 8
        },
        tabBarIcon: ({ color, size }) => {
          const icon =
            route.name === "Home" ? "home" :
            route.name === "Matches" ? "heart" :
            route.name === "Forecast" ? "sparkles" :
            route.name === "Chat" ? "chatbubble-ellipses" :
            route.name === "Profile" ? "person" : "ellipsis-horizontal";
          return <Ionicons name={icon as any} size={size} color={color} />;
        }
      })}
    >
      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Matches" component={MatchesScreen} />
      <Tab.Screen name="Forecast" component={ForecastScreen} />
      <Tab.Screen name="Chat" component={ChatScreen} />
      <Tab.Screen name="Profile" component={ProfileScreen} />
      <Tab.Screen name="More" component={MoreScreen} />
    </Tab.Navigator>
  );
}
