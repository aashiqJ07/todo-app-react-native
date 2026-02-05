import { Tabs } from 'expo-router'
import React, { Component } from 'react'
import { Text, View } from 'react-native'
import{ Ionicons} from '@expo/vector-icons'
import useTheme from '@/hooks/useTheme';

const TabLayout = () => {
  const {colors} = useTheme();
  return (
   <Tabs
   screenOptions={{
    tabBarActiveTintColor: colors.primary,
    tabBarInactiveTintColor: colors.textMuted,
    tabBarStyle: {
      backgroundColor: colors.surface,
      height: 90,
      paddingBottom: 30,
      borderTopColor: colors.border,
      paddingTop: 10,
    },
    tabBarLabelStyle: {
      fontSize: 12,
      fontWeight: '600',
    },
    headerShown: false,
   }}
   >
      <Tabs.Screen
        name = "index"
        options={{
            title:"Todos",
            tabBarIcon: ({ color,size }) => (
              <Ionicons name='flash-outline' size={size} color={color}/>
            )
        }}
      />

        <Tabs.Screen
        name = "settings"
        options={{
            title:"settings",
            tabBarIcon: ({ color,size }) => (
              <Ionicons name='flash-outline' size={size} color={color}/>
            )
        }}
      />

   </Tabs>
  )
}

export default TabLayout
