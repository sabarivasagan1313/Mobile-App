import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { MainTabParamList } from "@/types";
import BottomNavigation from "@/components/BottomNavigation";
import ChatListScreen from "@/screens/ChatListScreen";
import UpdatesScreen from "@/features/updates/screens/UpdatesHubScreen";
import CommunitiesScreen from "@/screens/CommunitiesScreen";
import CallsScreen from "@/screens/CallsScreen";

const Tab = createBottomTabNavigator<MainTabParamList>();

const MainTabs: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={{ headerShown: false }}
      tabBar={(props) => <BottomNavigation {...props} />}
    >
      <Tab.Screen name="Chats" component={ChatListScreen} />
      <Tab.Screen name="Updates" component={UpdatesScreen} />
      <Tab.Screen name="Communities" component={CommunitiesScreen} />
      <Tab.Screen name="Calls" component={CallsScreen} />
    </Tab.Navigator>
  );
};

export default MainTabs;
