import {
  TouchableOpacity,
  View,
  Text,
  TextInput,
  Alert,
  StyleSheet,
  Platform,
  FlatList,
  Switch,
  Touchable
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
import ModalCustom from "../components/modal/modal";
import MidOverlayDefault from "../components/overlays/midOverlay";
import AsyncStorage from "@react-native-async-storage/async-storage";

export default function AssignUsersCourse ({navigation}) {

    const [users, setUsers] = useState([]);
    const [selectedUsers, setSelectedUsers] = useState([])
    const [courseId, setCourseId] = useState(null)
    const[modal, openModal] = useState({
        visible: false,
        type: "",
        message: ""
    })

    const getUsers = async () => {

        try {
            const response = await api.getUsers()
            setUsers(response.data.data)
        } 
            catch (error) {
            console.log("Erro na requisição:", error)
        }

    }

    const handleToggleUser = (userId) => {
        setSelectedUsers((prev) => {
            if (prev.includes(userId)) {
                return prev.filter(id => id !== userId);
            } else {
                return [...prev, userId];
            }
        });
    };

    const assignUsers = async () => {
        try {
            const response = await api.assignUser(Number(courseId), {user_ids: selectedUsers})

            openModal({
                visible: true,
                type: "success",
                message: response.data.message
            })
        }
        catch(error) {
            openModal({
                visible: true,
                type: "error",
                message: error.response.data.message
            })

            console.log(error);
        }
    }

    const closeModal = () => {
        openModal({ ...modal, visible: false });

        if(modal.type === "success"){
            navigation.navigate("CourseScreen")
        }
    };

    useEffect(() => {
        async function loadCourseId() {
            const id = await AsyncStorage.getItem("@courseId")
            setCourseId(id)
        }
        loadCourseId();
        getUsers();
    }, [])

  return(
    <MidOverlayDefault 
      navigation={navigation}
      title="Atribuir turma a um docente responsável ->"
      subtitle="Deseja atribuir turma a um docente ? |"
    >
        <View style={{marginTop:"10%"}}>

            <ModalCustom
                modal={modal}
                firstIcon="🖼"
                iconError="❌"
                messageButton="OK"
                onClose={() => closeModal()}
            />

            <FlatList
                data={users}
                keyExtractor={(item) => item.user_id.toString()}
                renderItem={({item}) => (
                    <View style={styles.viewRow}>
                    
                        <TouchableOpacity style={styles.checkCircle} onPress={() => handleToggleUser(item.user_id)}>
                            <MaterialIcons
                                name={selectedUsers.includes(item.user_id) ? "check-box" : "check-box-outline-blank"}
                                size={28}
                                color={selectedUsers.includes(item.user_id) ? colors.primaryBlue : colors.black}
                            />
                        </TouchableOpacity>

                        <View style={styles.textCircle}>
                            <Text>{item.user_name}</Text>
                        </View>
                    
                    </View>
                )}
            />

            <TouchableOpacity style={styles.button} onPress={assignUsers}>
                <Text style={styles.buttonText}>Atribuir Docentes</Text>
            </TouchableOpacity>

        </View>
    </MidOverlayDefault>
  )
}


const styles = StyleSheet.create({

  container: {
    marginTop:10,
    width:"97%",
    height:"80%",
  },

  viewRow: {
    flex: 1,
    flexDirection: "row",
    justifyContent:"center",
  },  

  textCircle: {
    marginTop:10,
    padding: 12,
    borderWidth: 1.5,
    borderColor: colors.black,
    justifyContent:"center",
    borderRadius: 12,
    width:"60%"
  },

  checkCircle: {
    marginTop:10,
    padding: 12,
    borderWidth: 1.5,
    borderColor: colors.black,
    justifyContent:"center",
    borderRadius: 12,
    width:"25%"
  },
  
  button: {
    position:"absolute",
    width: '80%',
    height:"8%",

    top:"70%",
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

})