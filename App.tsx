import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import React from 'react';

// 引入你的畫面
import ChatDetailScreen from './screens/ChatDetailScreen';
import ChatListScreen from './screens/ChatListScreen';
import ProfileScreen from './screens/ProfileScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// 聊天室的層級關係：列表 -> 內容
function ChatStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="ChatList" component={ChatListScreen} options={{ title: '聊天' }} />
      <Stack.Screen 
        name="ChatDetail" 
        component={ChatDetailScreen} 
        options={({ route }: any) => ({ title: route.params.contact.name })} 
      />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator screenOptions={{ headerShown: false }}>
        <Tab.Screen name="ChatsTab" component={ChatStack} options={{ tabBarLabel: '訊息' }} />
        <Tab.Screen name="Profile" component={ProfileScreen} options={{ tabBarLabel: '設定', headerShown: true, title: '個人設定' }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}