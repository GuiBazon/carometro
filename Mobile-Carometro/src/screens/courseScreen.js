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

//Imports do projeto
import api from "../services/api";
import colors from "../theme/colors";
import ImageHeader from "../components/header/imageHeader";
import { MaterialIcons } from "@expo/vector-icons";
import ModalCustom from "../components/modal/modal";
import MidOverlayDefault from "../components/overlays/midOverlay";
import AsyncStorage from "@react-native-async-storage/async-storage";
import SearchInput from "../components/searchInput/SearchInput";

export default function CourseScreen ({navigation}) {
  const [course, setCourse] = useState([]);
  const [reload, setReload] = useState(0);
  const [search, setSearch] = useState("")
  const [courseToDelete, setCourseToDelete] = useState(null)
  const [courseToEdit, setCourseToEdit] = useState(null)
  const [modalDelete, openModalDelete] = useState({
    visible: false,
    type: "",
    message: ""
  })
  const [modalEdit, openModalEdit] = useState({
    visible: false,
    type: "",
    message: ""
  })

  const getCourses = async () => {
    try {
      const response = await api.getAllCourses()
      setCourse(response.data.data)
    } 
    catch (error) {
      console.log("Erro na requisição:", error)
    }
  }

  const deleteCourse = async (courseId) => {
    try {
      await api.deleteCourse(courseId)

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
      setDeleteUser(null)
    }
  }

  const closeModalEdit = () => {
    openModalEdit({...modalEdit, visible:false});
    setReload((prev) => prev + 1)
  }

  async function handleNavigateRegisterClass (course_id) {
    await AsyncStorage.setItem('@course_id', course_id)

    navigation.navigate("RegisterClass")
  }

  async function handleNavigateAssignUsersCourse (course_id){
    await AsyncStorage.setItem('@courseId', course_id)

    navigation.navigate("AssignUsersCourse")
  }

  const closeModalDelete = () => {
    openModalDelete({...modalDelete, visible:false});
    setReload((prev) => prev + 1)
  }

  const filteredCourses = course.filter((course) => {
    return course.course_name.toLowerCase().includes(search.toLowerCase())
  })

  useEffect(() => {
    getCourses();
  }, [reload])

  return(
    <MidOverlayDefault 
      navigation={navigation}
      title="Cursos Criados ->"
      subtitle="Deseja criar um novo CURSO ? -->"
      addButton = {true}
      goWhere="RegisterCourse"
      goWhereArrow="Menu"
    >

    <ModalCustom
        modal={modalDelete}
        messageButton={"Excluir"}
        onClose={() => closeModalDelete()}
        onConfirm={() => deleteCourse(courseToDelete)}
        topBorderColor={colors.error}
        modalType="decisionModal"
    />

    <ModalCustom 
        modal={modalEdit}
        firstIcon="✏"
        messageButton="Atualizar Curso"
        onClose={closeModalEdit}
        modalType="editCourse"
        target={courseToEdit}
        topBorderColor={colors.warning}
    />

    <SearchInput value={search} onChange={setSearch} page="Cursos -->"/>

    <View style={styles.container}>

      <View style={{flexDirection:"row", justifyContent:"space-between", marginLeft:"20%", marginRight:"0%"}}>
        <Text>NOME</Text>
        <Text>AÇÕES</Text>
      </View>
      
      <FlatList
        data={filteredCourses}
        keyExtractor={(item) => item.course_id.toString()}
        renderItem={({item}) => (
          <View style={styles.viewRow}>
            
            <View style={styles.textCircle}>
              <Text>{item.course_name}</Text>
            </View>

            <View style={[styles.viewRow, styles.actionCircle]}>

              <TouchableOpacity onPress={() => handleNavigateRegisterClass(String(item.course_id))}>
                <MaterialIcons name="add" size={37} color={colors.success}/>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleNavigateAssignUsersCourse(String(item.course_id))}>
                <MaterialIcons name="person" size={37} color={colors.primaryBlue}/>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => {setCourseToEdit(item); openModalEdit({
                visible:true
              })}}>
                <MaterialIcons name="edit" size={37} color={colors.warning}/>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => {setCourseToDelete(item.course_id); openModalDelete({
                visible:true, 
                message: `Você deseja deletar o Curso: ${item.course_name} ?`, 
              })}}>
                <MaterialIcons name="delete" size={37} color={colors.error}/>
              </TouchableOpacity>

            </View>

          </View>
        )} 
      />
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
    flexDirection: "row"
  },  

  textCircle: {
    marginTop:10,
    padding: 12,
    borderWidth: 1.5,
    borderColor: colors.black,
    justifyContent:"center",
    borderRadius: 12,
    width:"50%"
  },

  actionCircle: {
    marginTop:10,
    padding: 12,
    borderWidth: 1.5,
    borderColor: colors.black,
    justifyContent:"center",
    borderRadius: 12,
    width:"25%"
  },

})