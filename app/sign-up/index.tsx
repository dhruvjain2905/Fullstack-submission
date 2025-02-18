import React, { useState } from 'react';
import { Text} from '@/components/ui/text';
import { TextInput, Alert } from 'react-native';
import { AuthService} from '../../lib/services/auth-service';
import { useRouter } from "expo-router";
import { Button, ButtonText } from '@/components/ui/button';
import { Box } from '@/components/ui/box';
const authService = new AuthService();
const SignUp: React.FC = () => {
    const router = useRouter();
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
        const regex = /(?=.*[A-Z])(?=.*[a-z])(?=.*[0-9])/;
        if (!regex.test(password)) {
            Alert.alert("password must contain at least one uppercase letter, one lowercase letter, and one digit");
            return;
        }
        try {
            const data = await authService.signUp(email, password, firstName, lastName);
            Alert.alert('Success', 'Account created successfully');
            router.replace("/inside");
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
        <Box className="container bg-">
            <Text className="title">Let's Get Started</Text>
            <Box>
                <Box className="inputContainer">
                    <Text>First Name:</Text>
                    <TextInput
                        className="input text-white"
                        value={firstName}
                        onChangeText={setFirstName}
                    />
                </Box>
                <Box className="inputContainer">
                    <Text>Last Name:</Text>
                    <TextInput
                        className="input text-white"
                        value={lastName}
                        onChangeText={setLastName}
                    />
                </Box>
            </Box>

            <Box className="inputContainer">
                <Text>Email:</Text>
                <TextInput
                    className="input bg-white"
                    value={email}
                    onChangeText={setEmail}
                    keyboardType="email-address"
                    autoCapitalize="none"
                />
            </Box>
            <Box className="inputContainer">
                <Text>Password:</Text>
                <TextInput
                    className="input text-white"
                    value={password}
                    onChangeText={setPassword}
                    secureTextEntry
                />
            </Box>
            <Box className="inputContainer">
                <Text>Confirm Password:</Text>
                <TextInput
                    className="input text-white"
                    value={confirmPassword}
                    onChangeText={setConfirmPassword}
                    secureTextEntry
                />
            </Box>
            <Button onPress={handleSubmit}><ButtonText>Sign Up</ButtonText></Button>
        </Box>
    );
};

export default SignUp;