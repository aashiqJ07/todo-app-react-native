import { api } from '@/convex/_generated/api';
import { createHomeStyles } from '@/assets/styles/home.styles';
import useTheme from '@/hooks/useTheme';
import { useQuery } from 'convex/react';
import React, { Component } from 'react'
import { Text, View } from 'react-native'
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';


const Header = () =>{
    const { colors } = useTheme();

    const homeStyles = createHomeStyles(colors); // Call the function and assign to styles

    const todos = useQuery(api.todos.getTodos);

    const completedCount = todos? todos.filter((todo) =>todo.isCompleted).length : 0;
    const totalCount = todos? todos.length : 0;
    const ProgressPercentage = totalCount > 0 ? (completedCount / totalCount) * 100 : 0;
    return(
        <view style={homeStyles.header}>
            <view style={homeStyles.titleContainer}>
            <LinearGradient colors={colors.gradients.primary} style={homeStyles.iconContainer}>
                <Ionicons name='flash-outline' size={28} color="#ffffff"/>
            </LinearGradient>
            <View style={homeStyles.titleTextContainer}>
                <text style={homeStyles.title}>Todos&apos;s Tasks👀</text>
                <text style={homeStyles.subtitle}>{completedCount} of {totalCount} completed</text>
                </View>
            </view>

            { true && (
                <view style={homeStyles.progressContainer}>
                    <view style={homeStyles.progressBarContainer}>
                      <view style={homeStyles.progressBar} />
                      <LinearGradient
                      colors={colors.gradients.success}
                      style={[homeStyles.progressFill, { width: `${ProgressPercentage}%` }]}
                      />
                      </view>
                      <text style={homeStyles.progressText}>{Math.round(ProgressPercentage)}%</text>
                      </view>
            )}

            
        </view>
    )
}

export default Header
