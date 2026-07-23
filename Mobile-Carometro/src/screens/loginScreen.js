//Imports Bibliotecas
import {
  ImageBackground,
  TouchableOpacity,
  View,
  Text,
  TextInput,
  Alert,
  StyleSheet,
  Platform,
} from "react-native";
import { useFonts, ChakraPetch_400Regular, ChakraPetch_600SemiBold,
  ChakraPetch_700Bold } from "@expo-google-fonts/chakra-petch";
import { useState } from "react";
import ModalCustom from "../components/modal/modal";

//Imports do projeto
import api from "../services/api";
import colors from "../theme/colors";
import ImageHeader from "../components/header/imageHeader";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Login({navigation}) {

    const [user, setUser] = useState({ user_email: "", user_password: "" });

    const[modal, openModal] = useState({
        visible: false,
        type: "",
        message: ""
    })
    
    const [fontsLoaded] = useFonts({
        ChakraPetch_400Regular,
        ChakraPetch_600SemiBold,
        ChakraPetch_700Bold
    });

    if (!fontsLoaded) {
        return null;
    }

    const closeModal = () => {
        openModal({...modal, visible:false});

        {modal.type === "success" && 
            setTimeout(() => {
                navigation.navigate("Menu")
            }, 1500);
        }
    }

    function onChange(name, value) {
        setUser({ ...user, [name]: value });
    }

    async function login(){
        try {
            const response = await api.postLogin(user);

            const token = response.data.data.token
            
            AsyncStorage.setItem("@token", token);
            AsyncStorage.setItem("@loggedUser", JSON.stringify(response.data.data.user));


            openModal({
                visible:true,
                type:"success",
                message: response.data.message
            })

        } catch (error) {
            
            openModal({
                visible: true,
                type:"error",
                message: error.response.data.message
            })

            console.log(error.response.data.message);
        }
    }
    return(
        <ImageBackground source={require("../../assets/images/background.png")} resizeMode="cover" style={styles.background}>
            <View style={styles.overlay}>
                
            <ModalCustom
                modal={modal}
                firstIcon = "🔒"
                messageButton={"Entrar no sistema"}
                onClose={() => closeModal()}
            />

            <ImageHeader/>
            
            <View>
                <TouchableOpacity onPress={() => {navigation.navigate("Home")}}>
                    <Text style={styles.arrowBack}>⤎</Text>
                </TouchableOpacity>

                <Text style={styles.text}>Login</Text>
            </View>

            <TextInput
                style={styles.input}
                placeholder="Email"
                autoCapitalize="none"
                placeholderTextColor={colors.gray}
                value={user.email}
                onChangeText={(value) => onChange("user_email", value)}
            />

            <TextInput
                style={styles.inputpass}
                autoCapitalize="none"
                placeholder="Senha"
                placeholderTextColor={colors.gray}
                value={user.password}
                onChangeText={(value) => onChange("user_password", value)}
            />
            
            <TouchableOpacity style={styles.button} onPress={login}>
                <Text style={styles.buttonText}>Entrar</Text>
            </TouchableOpacity>

            </View>
        </ImageBackground>
    );
}

const styles = StyleSheet.create({
    background: {
        flex:1,
    },
    overlay: {
        flex: 1,
        backgroundColor: colors.opacityOverlay, // controla o quão escuro fica
        alignItems: "center",
    },
    text: {
        fontSize: 60,
        color: colors.white,
        fontFamily:"ChakraPetch_400Regular"
    },
    input: {
        width: '80%',
        borderBottomWidth: 1,
        marginTop: 30,
        paddingHorizontal: 10,
        paddingVertical: 18,
        backgroundColor: colors.white,
        borderRadius:15,
    },
    inputpass: {
        width: '80%',
        borderBottomWidth: 1,
        marginTop: 30,
        paddingHorizontal: 10,
        paddingVertical: 18,
        backgroundColor: colors.white,
        borderRadius:15,
    },
     button: {
        width: '80%',
        height:45,

        marginTop: 30,
        paddingHorizontal: 10,
        justifyContent:"center",
        backgroundColor: colors.primaryBlue,
        borderRadius:15,
    },
    buttonText: {
        color:colors.white,
        alignSelf:"center",
        fontWeight: 'bold',
    },
    mensagem: {
        marginTop: 10,
        fontSize: 16,
        textAlign: "center",
    },

    boxMensagem: {
    width: "80%",
    padding: 12,
    borderRadius: 12,
    marginTop: 20,
    alignItems: "center",
    },

    textMensagem: {
        color: "white",
        fontSize: 14,
        textAlign: "center",
        fontWeight: "600",
    },

    erroBox: {
        backgroundColor: colors.error,
    },

    sucessoBox: {
        backgroundColor: colors.success,
    },
    arrowBack: {
        fontSize:50,
        color:colors.white,
        top:80,
        ...(Platform.OS === "ios" &&  {
            top:70,
        }),
        right:100,
    },  
    viewControlPage:{
        display: "flex",
        flexDirection:"column"
    }
})