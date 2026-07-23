import {
  TouchableOpacity,
  View,
  Text,
  TextInput,
  Alert,
  StyleSheet,
  Platform,
  FlatList,
  Switch
} from "react-native";
import { useFonts, ChakraPetch_400Regular, ChakraPetch_600SemiBold,
  ChakraPetch_700Bold } from "@expo-google-fonts/chakra-petch";
import { useState, useEffect } from "react";
import Header from "../components/header/header";
import Footer from "../components/footer/footer";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { LinearGradient } from "expo-linear-gradient";

//Imports do projeto
import api from "../services/api";
import colors from "../theme/colors";
import { gradientColors } from "../theme/colors";
import ImageHeader from "../components/header/imageHeader";
import { MaterialIcons } from "@expo/vector-icons";
import ModalCustom from "../components/modal/modal";
import MidOverlayDefault from "../components/overlays/midOverlay";
import SearchInput from "../components/searchInput/SearchInput";

export default function StudentsScreen ({navigation}) {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState("");
  const [classId, setClassId] = useState(null);
  const [classe, setClasse] = useState({})
  const [userLogged, setUserLogged] = useState({})
  const [reload, setReload] = useState(0)

  const [modalDelete, openModalDelete] = useState({
    visible: false,
    type: "",
    message: ""
  })
  const[deleteStudent, setDeleteStudent] = useState(null)

  const [modalEdit, openModalEdit] = useState({
    visible: false,
    type: "",
    message: ""
  })
  const[editStudent, setEditStudent] = useState(null)

  async function getAlunosByClass(classId){
    try {
      const response = await api.getAlunosByClass(classId)
      setStudents(response.data.data)
    } 
    catch (error) {
      console.log("Erro na requisição:", error)
    }
  }

  const deleteStudents = async (student) => {
    try {
      await api.deleteAlunos(student.student_id)

      openModalDelete({
        visible: true,
        type: "success",
        message: response.data.message
      })

    } 
    catch (error) {
      openModalDelete({
        visible:true,
        type:"error",
        message: error.response.data.message
      })
      console.log(error)
    }
    finally {
      closeModalDelete()
      setDeleteStudent(null)
    }
  }

  async function handleNavigationIncidents(target) {
    await AsyncStorage.setItem("@studentIncidentId", JSON.stringify(target))

    navigation.navigate("IncidentsScreen")
  }

  const closeModalDelete = () => {
    openModalDelete({...modalDelete, visible:false});
    setReload((prev) => prev + 1)
  }

  const closeModalEdit = () => {
    openModalEdit({...modalEdit, visible:false});
    setReload((prev) => prev + 1)
  }

  const filteredStudents = students.filter((student) => {
    return student.student_name.toLowerCase().includes(search.toLowerCase())
  })

  useEffect(() => {
    async function loadClassId() {
        const classe = await AsyncStorage.getItem("@classStudentId")

        if (classe) {
            const parsed = JSON.parse(classe);
            setClassId(parsed.class_id);
            setClasse(parsed)
        }
    }
    loadClassId();
  }, [])

  useEffect(() => {
    async function loadUser() {
        const user = await AsyncStorage.getItem("@loggedUser")

        if (user) {
            const parsed = JSON.parse(user);
            setUserLogged(parsed)
        }
    }
    loadUser();
  }, [])

  useEffect(() => {
        if (classId) {
            getAlunosByClass(classId);
        }
  }, [classId, reload]);

  return(
    <MidOverlayDefault 
      navigation={navigation}
      title={`Alunos da turma ${classe.class_id}->`}
      subtitle="Adicionar um aluno a esta turma ? -->"
      goWhere="RegisterStudent"
      addButton = {userLogged.user_type === "admin" ? true : false}
      goWhereArrow={userLogged.user_type === "admin" ? "ClassScreen" : "Menu"}
    >
    
    <ModalCustom
        modal={modalDelete}
        messageButton={"Excluir"}
        onClose={() => closeModalDelete()}
        onConfirm={() => deleteStudents(deleteStudent)}
        topBorderColor={colors.error}
        modalType="decisionModal"
    />

    <ModalCustom 
        modal={modalEdit}
        firstIcon="✏"
        messageButton="Atualizar Aluno"
        onClose={closeModalEdit}
        modalType="editStudent"
        target={editStudent}
        topBorderColor={colors.warning}
    />

    <SearchInput value={search} onChange={setSearch} page="Estudantes -->"/>

    <View style={styles.container}>

      <FlatList
        data={filteredStudents}
        keyExtractor={(item) => item.student_id.toString()}
        numColumns={2}
        columnWrapperStyle={{
          justifyContent: "space-between",
          marginBottom: 12
        }}
        renderItem={({ item }) => {
          
          const randomGradient = gradientColors[item.student_id % gradientColors.length]
        
          return(
          <View style={styles.card}>

            <LinearGradient colors={randomGradient} style={styles.avatar}>
              <Text style={styles.avatarText}>
                {item.student_name[0].toUpperCase()}
              </Text>
            </LinearGradient>

            <Text style={styles.studentName}>
              {item.student_name}
            </Text>

            <View style={styles.actions}>

              <TouchableOpacity onPress={() => handleNavigationIncidents(item)}>
                <MaterialIcons
                  name="announcement"
                  size={30}
                  color={colors.primaryBlue}
                />
              </TouchableOpacity>

              {userLogged.user_type === "admin" && (
                <>
                  <TouchableOpacity
                    onPress={() => {
                      setEditStudent(item);
                      openModalEdit(prev => ({
                        ...prev,
                        visible: true
                      }));
                    }}
                  >
                    <MaterialIcons
                      name="edit"
                      size={30}
                      color={colors.warning}
                    />
                  </TouchableOpacity>

                  <TouchableOpacity
                    onPress={() => {
                      setDeleteStudent(item);
                      openModalDelete({
                        visible: true,
                        message: `Você deseja deletar o aluno: ${item.student_name} ?`,
                      });
                    }}
                  >
                    <MaterialIcons
                      name="delete"
                      size={30}
                      color={colors.error}
                    />
                  </TouchableOpacity>
                </>
              )}

            </View>

          </View>

        )}}
/>
    </View>
    </MidOverlayDefault>
  )
}


const styles = StyleSheet.create({

  container: {
    marginTop:10,
    width:"97%",
    height:"70%",
  },

  card: {
  width: "48%",
  backgroundColor: colors.white,
  borderRadius: 18,
  padding: 15,
  alignItems: "center",
  borderWidth: 1,
  borderColor: "#ddd",
},

avatar: {
  width: 70,
  height: 70,
  borderRadius: 35,
  backgroundColor: colors.primaryBlue,

  justifyContent: "center",
  alignItems: "center",
},

avatarText: {
  color: colors.white,
  fontSize: 28,
  fontWeight: "bold",
},

studentName: {
  marginTop: 10,
  fontSize: 16,
  fontWeight: "bold",
  textAlign: "center",
},

actions: {
  flexDirection: "row",
  gap: 10,
  marginTop: 15,
},

  viewRow: {
    flex: 1,
    flexDirection: "row",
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
  
  textCircleRegular: {
    marginTop:10,
    padding: 12,
    borderWidth: 1.5,
    borderColor: colors.black,
    justifyContent:"center",
    borderRadius: 12,
    width:"70%"
  },

  switchCircle: {
    marginTop:10,
    padding: 12,
    borderWidth: 1.5,
    borderColor: colors.black,
    justifyContent:"center",
    borderRadius: 12,
    width:"25%"
  },

})