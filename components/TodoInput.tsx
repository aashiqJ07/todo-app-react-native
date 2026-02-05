import React, { Component } from 'react'
import { Alert, Text, Touchable, View } from 'react-native'
import { useState } from 'react';
import { useMutation } from 'convex/react';
import {api} from '../convex/_generated/api';
import useTheme from '@/hooks/useTheme';
import { createHomeStyles } from '@/assets/styles/home.styles'; // Adjust the path as needed
import {TextInput} from 'react-native'; // Adjust the path as needed
import { LinearGradient } from 'expo-linear-gradient';
import { TouchableOpacity } from 'react-native-gesture-handler'; // Adjust the path as needed

const TodoInput = () => {
    const { colors } = useTheme();
    const homeStyles = createHomeStyles(colors); // Call the function and assign to styles

    const [newTodo, setNewTodo] = useState('');
    const addTodo = useMutation(api.todos.addTodo);


    const handleAddTodo = async () => {
        if(newTodo.trim()){
            try {
                await addTodo({text:newTodo.trim()})
                setNewTodo("")
            } catch (error) {
                console.log("Error adding todo:", error);
                Alert.alert("Error", "Failed to add todo. Please try again.");
            }
        }
    }
    return(
        <view style={homeStyles.inputSection}>
        <view style={homeStyles.inputWrapper}>
            <TextInput
            style={homeStyles.input}
            placeholder="Whats need to be done?"
            value={newTodo}
            onChangeText={setNewTodo}
            onSubmitEditing={handleAddTodo}
            multiline={true}
            placeholderTextColor={colors.textMuted}
            />
        <TouchableOpacity>
            <LinearGradient
                colors={newTodo.trim() ? colors.gradients.primary : colors.gradients.muted}
                style={[homeStyles.addButton, !newTodo.trim() && homeStyles.addButtonDisabled]}>
            </LinearGradient>
        </TouchableOpacity>
           
        </view>
        </view>
    )
}


export default TodoInput
