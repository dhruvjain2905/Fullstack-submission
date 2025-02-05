import React, { useState } from 'react';
import { View, Text, TextInput, Button, Alert, StyleSheet } from 'react-native';
import { AuthService} from '../../lib/services/auth-service';
const authService = new AuthService();
const SignUp: React.FC = () => {
    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleSubmit = async () => {
        if (password !== confirmPassword) {
            Alert.alert('Error', 'Passwords do not match');
            return;
        } else if (password.length < 12) {
            Alert.alert('Error', 'Password must be at least 12 characters');
            return;
        }
        try {
            const data = await authService.signUp(email, password);
            Alert.alert('Success', 'Account created successfully');
        } catch (error) {
            if (error instanceof Error) {
                Alert.alert('Error', error.message);
            } else {
                Alert.alert('Error', 'An unknown error occurred');
            }
        }
        
        console.log('First Name:', firstName);
        console.log('Last Name:', lastName);
        console.log('Email:', email);
        console.log('Password:', password);
    };

    return (
        <View className="container bg-">
            <Text className="title">Let's Get Started</Text>
            <View className="inputContainer">
            <Text>First Name:</Text>
            <TextInput
                className="input"
                value={firstName}
                onChangeText={setFirstName}
            />
            </View>
            <View className="inputContainer">
            <Text>Last Name:</Text>
            <TextInput
                className="input"
                value={lastName}
                onChangeText={setLastName}
            />
            </View>
            <View className="inputContainer">
            <Text>Email:</Text>
            <TextInput
                className="input"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoCapitalize="none"
            />
            </View>
            <View className="inputContainer">
            <Text>Password:</Text>
            <TextInput
                className="input"
                value={password}
                onChangeText={setPassword}
                secureTextEntry
            />
            </View>
            <View className="inputContainer">
            <Text>Confirm Password:</Text>
            <TextInput
                className="input"
                value={confirmPassword}
                onChangeText={setConfirmPassword}
                secureTextEntry
            />
            </View>
            <Button title="Sign Up" onPress={handleSubmit}/>
        </View>
    );
};

export default SignUp;