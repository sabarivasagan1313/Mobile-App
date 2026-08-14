import React from "react";
import {
  NavigationContainer,
  DarkTheme,
  DefaultTheme,
} from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { RootStackParamList } from "@/types";
import { useAppTheme } from "@/theme/ThemeContext";
import MainTabs from "./MainTabs";
import ChatScreen from "@/screens/ChatScreen";
import ContactsScreen from "@/screens/ContactsScreen";
import ArchivedChatsScreen from "@/screens/ArchivedChatsScreen";
import ChatInfoScreen from "@/screens/ChatInfoScreen";
import MediaViewerScreen from "@/screens/MediaViewerScreen";
import ForwardScreen from "@/screens/ForwardScreen";
import StarredMessagesScreen from "@/screens/StarredMessagesScreen";
import ChatSearchScreen from "@/screens/ChatSearchScreen";
import CallScreen from "@/screens/CallScreen";
import CallHistoryScreen from "@/screens/CallHistoryScreen";
import NotificationSettingsScreen from "@/screens/NotificationSettingsScreen";
import StorageScreen from "@/screens/StorageScreen";
import SettingsScreen from "@/screens/SettingsScreen";
import CapstoneDashboardScreen from "@/screens/CapstoneDashboardScreen";
import DevicesScreen from "@/screens/DevicesScreen";
import CollaborationScreen from "@/screens/CollaborationScreen";
import AIWorkspaceScreen from "@/screens/AIWorkspaceScreen";
import AdminDashboardScreen from "@/screens/AdminDashboardScreen";
import AdvancedSearchScreen from "@/screens/AdvancedSearchScreen";
import FileManagementScreen from "@/screens/FileManagementScreen";
import SecurityComplianceScreen from "@/screens/SecurityComplianceScreen";
import AccessibilityScreen from "@/screens/AccessibilityScreen";
import AnalyticsDashboardScreen from "@/screens/AnalyticsDashboardScreen";
import EnterpriseProfileScreen from "@/screens/EnterpriseProfileScreen";
import EnterpriseGroupsScreen from "@/screens/EnterpriseGroupsScreen";
import EnterprisePrivacyScreen from "@/screens/EnterprisePrivacyScreen";
import BackupSyncScreen from "@/screens/BackupSyncScreen";
import CoreFeaturesScreen from "@/screens/CoreFeaturesScreen";
import StatusScreen from "@/features/status/screens/StatusScreen";
import CreateStatusScreen from "@/features/status/screens/CreateStatusScreen";
import StatusViewerScreen from "@/features/status/screens/StatusViewerScreen";
import StatusPrivacyScreen from "@/features/status/screens/StatusPrivacyScreen";
import UpdatesHubScreen from "@/features/updates/screens/UpdatesHubScreen";
import ChannelScreen from "@/features/updates/screens/ChannelScreen";
import ChannelInfoScreen from "@/features/updates/screens/ChannelInfoScreen";
import CreateChannelScreen from "@/features/updates/screens/CreateChannelScreen";
import ChannelAdminScreen from "@/features/updates/screens/ChannelAdminScreen";
import BroadcastListScreen from "@/features/updates/screens/BroadcastListScreen";
import ChannelSearchScreen from "@/features/updates/screens/ChannelSearchScreen";
import GlobalSearchScreen from "@/features/search/screens/GlobalSearchScreen";
import MessageSearchScreen from "@/features/search/screens/MessageSearchScreen";
import MediaSearchScreen from "@/features/search/screens/MediaSearchScreen";
import SearchResultsScreen from "@/features/search/screens/SearchResultsScreen";
import MessageManagementScreen from "@/features/search/screens/MessageManagementScreen";



const Stack = createNativeStackNavigator<RootStackParamList>();

const RootNavigator: React.FC = () => {
  const { colors, isDark } = useAppTheme();

  const navTheme = {
    ...(isDark ? DarkTheme : DefaultTheme),
    colors: {
      ...(isDark ? DarkTheme.colors : DefaultTheme.colors),
      background: colors.bg,
      card: colors.bgElevated,
      text: colors.text,
      border: colors.divider,
      primary: colors.primary,
    },
  };

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="MainTabs" component={MainTabs} />
        <Stack.Screen name="Chat" component={ChatScreen} />
        <Stack.Screen
          name="Contacts"
          component={ContactsScreen}
          options={{ presentation: "modal" }}
        />
        <Stack.Screen name="Archived" component={ArchivedChatsScreen} />
        <Stack.Screen name="ChatInfo" component={ChatInfoScreen} />
        <Stack.Screen name="MediaViewer" component={MediaViewerScreen} options={{presentation:"modal"}} />
        <Stack.Screen name="Forward" component={ForwardScreen} />
        <Stack.Screen name="StarredMessages" component={StarredMessagesScreen} />
        <Stack.Screen name="ChatSearch" component={ChatSearchScreen} />
        <Stack.Screen name="Call" component={CallScreen} />
        <Stack.Screen name="CallHistory" component={CallHistoryScreen} />
        <Stack.Screen name="NotificationSettings" component={NotificationSettingsScreen} />
        <Stack.Screen name="Storage" component={StorageScreen} />
        <Stack.Screen name="Settings" component={SettingsScreen} />
        <Stack.Screen name="CapstoneDashboard" component={CapstoneDashboardScreen} />
        <Stack.Screen name="Devices" component={DevicesScreen} />
        <Stack.Screen name="Collaboration" component={CollaborationScreen} />
        <Stack.Screen name="AIWorkspace" component={AIWorkspaceScreen} />
        <Stack.Screen name="AdminDashboard" component={AdminDashboardScreen} />
        <Stack.Screen name="AdvancedSearch" component={AdvancedSearchScreen} />
        <Stack.Screen name="FileManagement" component={FileManagementScreen} />
        <Stack.Screen name="SecurityCompliance" component={SecurityComplianceScreen} />
        <Stack.Screen name="Accessibility" component={AccessibilityScreen} />
        <Stack.Screen name="AnalyticsDashboard" component={AnalyticsDashboardScreen} />
        <Stack.Screen name="EnterpriseProfile" component={EnterpriseProfileScreen} />
        <Stack.Screen name="EnterpriseGroups" component={EnterpriseGroupsScreen} />
        <Stack.Screen name="EnterprisePrivacy" component={EnterprisePrivacyScreen} />
        <Stack.Screen name="BackupSync" component={BackupSyncScreen} />
        <Stack.Screen name="CoreFeatures" component={CoreFeaturesScreen} />
        <Stack.Screen name="Status" component={StatusScreen} />
        <Stack.Screen name="CreateStatus" component={CreateStatusScreen} />
        <Stack.Screen name="StatusViewer" component={StatusViewerScreen} options={{ presentation: "fullScreenModal" }} />
        <Stack.Screen name="StatusPrivacy" component={StatusPrivacyScreen} />
        <Stack.Screen name="Channel" component={ChannelScreen} />
        <Stack.Screen name="ChannelInfo" component={ChannelInfoScreen} />
        <Stack.Screen name="CreateChannel" component={CreateChannelScreen} />
        <Stack.Screen name="ChannelAdmin" component={ChannelAdminScreen} />
        <Stack.Screen name="BroadcastList" component={BroadcastListScreen} />
        <Stack.Screen name="ChannelSearch" component={ChannelSearchScreen} />
        <Stack.Screen name="GlobalSearch" component={GlobalSearchScreen} />
        <Stack.Screen name="MessageSearch" component={MessageSearchScreen} />
        <Stack.Screen name="MediaSearch" component={MediaSearchScreen} />
        <Stack.Screen name="SearchResults" component={SearchResultsScreen} />
        <Stack.Screen name="MessageManagement" component={MessageManagementScreen} />


      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;
