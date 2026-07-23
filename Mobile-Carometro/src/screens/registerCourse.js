import {
  ImageBackground,
  TouchableOpacity,
  View,
  Text,
  TextInput,
  Alert,
  StyleSheet,
} from "react-native";
import { useFonts, ChakraPetch_400Regular, ChakraPetch_600SemiBold,
  ChakraPetch_700Bold } from "@expo-google-fonts/chakra-petch";
import { useState, useEffect } from "react";
import api from "../services/api";
import ImageHeader from "../components/header/imageHeader";
import ModalCustom from "../components/modal/modal";
import colors from "../theme/colors";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function RegisterCourse({navigation}) {

    const [course, setCourse] = useState({ course_name: "" });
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
        openModal({ ...modal, visible: false });
        if(modal.type === "success") {
            navigation.navigate("AssignUsersCourse")
        }
    };

    function onChange(name, value) {
        setCourse({ ...course, [name]: value });
    }

    async function registerCourse(){
        try {
            const response = await api.postCourse(course);

            const courseId = response.data?.data.course_id

            AsyncStorage.setItem("@courseId", String(courseId))
            
            openModal({
                visible: true,
                type: "success",
                message: response.data.message
            })

        } catch (error) {
            openModal({
                visible: true,
                type: "error",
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
                firstIcon="🖼"
                iconError="❌"
                messageButton="OK"
                onClose={() => closeModal()}
            />

            <ImageHeader/>

            <Text style={styles.text}>Cadastro</Text>
            <Text style={styles.textSecondSize}>CURSOS</Text>

            <TextInput
                style={styles.input}
                placeholder="Nome do Curso" 
                placeholderTextColor={colors.gray}
                value={course.course_name}
                onChangeText={(value) => onChange("course_name", value)}
            />

            <TouchableOpacity style={styles.button} onPress={registerCourse}>
                <Text style={styles.buttonText}>Cadastrar CURSO</Text>
            </TouchableOpacity>
            <Text style={{color:colors.white, marginTop:10, fontWeight:"bold"}} onPress={() => navigation.goBack()}>
                Voltar
            </Text>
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
        marginTop: -30,
        color: colors.white,
        fontFamily:"ChakraPetch_400Regular"
    },

    textSecondSize: {
        fontSize: 20,
        marginTop: 3,
        color: colors.white,
        fontFamily:"ChakraPetch_400Regular"
    },
    input: {
        width: '80%',
        borderBottomWidth: 1,
        marginTop: '10%',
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
    pickerContainer: {
        width: "80%",
        backgroundColor: colors.white,
        borderRadius: 15,
        marginTop: 30,
        justifyContent: "center",
        height: 55,
        overflow: "hidden"
    },

    picker: {
        width: "100%",
    },

    button: {
        width: '80%',
        height:45,

        marginTop: "90%",
        paddingHorizontal: 10,
        justifyContent:"center",
        backgroundColor: colors.primaryBlue,
        borderRadius:15,
    },
    buttonText: {
        color:colors.white,
        fontWeight:"bold",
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
        color: colors.white,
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
})