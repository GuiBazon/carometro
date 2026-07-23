import {
  TouchableOpacity,
  View,
  Text,
  TextInput,
  Alert,
  StyleSheet,
  Platform,
  FlatList
} from "react-native";
import { useFonts, ChakraPetch_400Regular, ChakraPetch_600SemiBold,
  ChakraPetch_700Bold } from "@expo-google-fonts/chakra-petch";
import { useState, useEffect } from "react";
import Header from "../components/header/header";
import Footer from "../components/footer/footer";

//Imports do projeto
import api from "../services/api";
import colors from "../theme/colors";
import ImageHeader from "../components/header/imageHeader";
import { MaterialIcons } from "@expo/vector-icons";
import { MaterialCommunityIcons } from "@expo/vector-icons";
import ModalCustom from "../components/modal/modal";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function Menu({navigation}){

    const[user, setUser] = useState(null)
    const [classes, setClasses] = useState([]);
    const [modalVisible, setModalVisible] = useState(true)

    const getClasses = async () => {
        try {
            const response = await api.getClassesUser()
            setClasses(response.data.data)
        } 
            catch (error) {
            console.log("Erro na requisição:", error)
        }
    }

    async function handleNavigationStudents(target) {

        await AsyncStorage.setItem("@classStudentId", JSON.stringify(target))

        navigation.navigate("StudentsScreen")
    }

    useEffect(() => {

        async function loadUser() {
            const storedUser = await AsyncStorage.getItem("@loggedUser");

            if(storedUser){
                const parsedUser = JSON.parse(storedUser)
                setUser(parsedUser)
            }
        }

        getClasses();
        loadUser();
    }, [])

    const [fontsLoaded] = useFonts({
        ChakraPetch_400Regular,
        ChakraPetch_600SemiBold,
        ChakraPetch_700Bold
    });

    if (!fontsLoaded || !user) {
        return null;
    }

    const closeModal = () => {
        setModalVisible(false)
    }
    
    return(
        <View style={styles.overlay}>
            
            {user.first_login === 1 && (
                <ModalCustom 
                    modal={{visible: modalVisible, type: "firstAuth"}}
                    firstIcon="🔑"
                    messageButton="Atualizar Senha"
                    onClose={closeModal}
                    modalType="firstAuthPass"
                    target={user}
                    topBorderColor={colors.primaryBlue}
                />
            )}
            <Header/>

            <TouchableOpacity style={styles.iconLogout} onPress={() => navigation.navigate("Login")}>
                <MaterialIcons name="logout" size={40} color={colors.primaryBlue}/>
            </TouchableOpacity>
            {user.user_type === "admin" && (
            <TouchableOpacity style={styles.iconNot} onPress={() => navigation.navigate("LogsScreen")}>
                <MaterialCommunityIcons name="bell-ring-outline" size={40} color={colors.primaryBlue}/>
            </TouchableOpacity>
            )}

            <View style={styles.viewIcon}>
                <MaterialIcons name="account-circle" size={100} color={colors.black}/>
                <Text style={styles.textSize1}>Olá, {user.user_name}</Text>
                <Text style={styles.textSize2}>{user.user_type.toUpperCase()}</Text>
            </View>

            {user.user_type === "admin" && (
                <View style={{width:"100%", alignItems:"center", marginTop:20}}>

                    <TouchableOpacity style={styles.button} onPress={ () => navigation.navigate("Register")}>
                        <Text style={styles.buttonText}>Adicionar Usuários</Text>
                    </TouchableOpacity>  

                    <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("User")}>
                        <Text style={styles.buttonText}>Listar Usuários</Text>
                    </TouchableOpacity>  

                    <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("CourseScreen")}>
                        <Text style={styles.buttonText}>Listar Cursos</Text>
                    </TouchableOpacity>  

                    <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("ClassScreen")}>
                        <Text style={styles.buttonText}>Listar Turmas</Text>
                    </TouchableOpacity>  

                    <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("AllIncidentsScreen")}>
                        <Text style={styles.buttonText}>Listar Ocorrências</Text>
                    </TouchableOpacity>  

                </View>
                
            )}
            {user.user_type === "regular" && (
                <View>
                    <Text style={[styles.textSize1, {alignSelf:"center", marginTop:"10%"}]}>Minhas turmas</Text>
                <FlatList
                    data={classes}
                    keyExtractor={(item) => item.class_id.toString()}
                    renderItem={({item}) => (
                        <View style={[styles.viewRow, {justifyContent:"center"}]}>
                        
                        <TouchableOpacity style={[styles.button, {width:"90%"}]} onPress={() => handleNavigationStudents(item)}>
                            <Text style={styles.buttonText}>{item.class_name} - {item.course_name}</Text>
                        </TouchableOpacity>
            
                        </View>
                    )} 
                    />
                </View>
            )}


            <Footer/>
        </View>
    );
}

const styles = StyleSheet.create({
    background: {
        flex:1,
    },
    overlay: {
        flex: 1,
        backgroundColor: colors.white, // controla o quão escuro fica
        alignItems: "center",
    },
    viewRow: {
        flex: 1,
        flexDirection: "row"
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

    viewIcon: {
        width:"100%", 
        flexDirection:"row", 
        marginTop:20 
    },

    buttonText: {
        color:colors.white,
        alignSelf:"center",
        fontWeight: 'bold',
    },
    textSize1: {
        marginLeft:'0%',
        width:"70%",
        alignSelf:"flex-start",
        marginTop: 22,
        color: colors.black,
        fontFamily: "ChakraPetch_600SemiBold",
        fontSize:27
    },
    textSize2: {
        position:"absolute",
        marginTop:90,
        marginLeft:"7.5%",
        alignSelf:"flex-start",
        color: colors.black,
        fontFamily: "ChakraPetch_600SemiBold"
    },
    iconLogout: {
        position:"absolute",
        marginTop:"14%",
        marginRight:"75%",
        backgroundColor:colors.white,
        padding:8,
        borderRadius:20
    },
    iconNot: {
        position:"absolute",
        marginTop:"14%",
        marginRight:"40%",
        backgroundColor:colors.white,
        padding:8,
        borderRadius:20
    }
});