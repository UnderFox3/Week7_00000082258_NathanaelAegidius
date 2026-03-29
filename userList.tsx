import { ScrollView, TouchableOpacity, View } from "react-native";
import { Avatar, Card, Text } from "react-native-paper";
import { Link } from "expo-router";
import styles from "./AppStyles";
import userData from "../data.json";
import Animated, { FadeInUp } from "react-native-reanimated";

export default function userList() {
    return(
        <ScrollView contentContainerStyle={styles.container}>
            {userData.map((users, index) => (
                <Animated.View key={users.name} entering={FadeInUp.delay(index * 200)}>
                    <Card key={index} style={styles.card}>
                        <Link key={users.name} href={{ 
                            pathname: "/profile",
                            params: { 
                                userName: users.name,
                                email: users.email,
                                avatar: users.photo_url }
                        }} push asChild>
                            <TouchableOpacity style={styles.card}>
                                <Card.Content style={styles.cardContent}>
                                    <Avatar.Image size={70} source={{ uri: users.photo_url }} />
                                    <View style={styles.textContainer}>
                                        <Text variant="titleMedium">
                                            {users.name}
                                        </Text>
                                        <Text variant="bodyMedium">
                                            {users.email}
                                        </Text>
                                    </View>
                                </Card.Content>
                            </TouchableOpacity>
                        </Link>
                    </Card>
                </Animated.View>
            ))}
        </ScrollView>
    );
}