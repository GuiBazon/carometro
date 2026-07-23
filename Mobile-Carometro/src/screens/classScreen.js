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

//Imports do projeto
import api from "../services/api";
import colors from "../theme/colors";
import ImageHeader from "../components/header/imageHeader";
import { MaterialIcons } from "@expo/vector-icons";
import ModalCustom from "../components/modal/modal";
import MidOverlayDefault from "../components/overlays/midOverlay";
import SearchInput from "../components/searchInput/SearchInput";

export default function ClassScreen ({navigation}) {
  const [classes, setClasses] = useState([]);
  const [reload, setReload] = useState(0);
  const [search, setSearch] = useState("")
  const [classToDelete, setClassToDelete] = useState(null)
  const [classToEdit, setClassToEdit] = useState(null)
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

  const getClasses = async () => {
    try {
      const response = await api.getAllClasses()
      setClasses(response.data.data)
    } 
    catch (error) {
      console.log("Erro na requisição:", error)
    }
  }

  const deleteClass = async (classId) => {
    try {
      await api.deleteClass(classId)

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
      setClassToEdit(null)
    }
  }

  async function handleNavigationStudents(target) {

    await AsyncStorage.setItem("@classStudentId", JSON.stringify(target))

    navigation.navigate("StudentsScreen")
  }

  const closeModalEdit = () => {
    openModalEdit({...modalEdit, visible:false});
    setReload((prev) => prev + 1)
  }

  const closeModalDelete = () => {
    openModalDelete({...modalDelete, visible:false});
    setReload((prev) => prev + 1)
  }

  const filteredClasses = classes.filter((classe) => {
    return classe.class_name.toLowerCase().includes(search.toLowerCase())
  })

  useEffect(() => {
    getClasses();
  }, [reload])

  return(
    <MidOverlayDefault 
      navigation={navigation}
      title="Turmas/Cursos Cadastrados"
      subtitle="Clique em uma turma para visualizar os alunos"
      goWhereArrow={"Menu"}
    >

    <ModalCustom
        modal={modalDelete}
        messageButton={"Excluir"}
        onClose={() => closeModalDelete()}
        onConfirm={() => deleteClass(classToDelete)}
        topBorderColor={colors.error}
        modalType="decisionModal"
    />

    <ModalCustom 
        modal={modalEdit}
        firstIcon="✏"
        messageButton="Atualizar Classe"
        onClose={closeModalEdit}
        modalType="editClass"
        target={classToEdit}
        topBorderColor={colors.warning}
    />

    <SearchInput value={search} onChange={setSearch} page="Turmas -->"/>

    <View style={styles.container}>

      <View style={{flexDirection:"row", justifyContent:"space-between", marginLeft:"20%", marginRight:"10%"}}>
        <Text>NOME</Text>
        <Text>AÇÕES</Text>
      </View>
      
      <FlatList
        data={filteredClasses}
        keyExtractor={(item) => item.class_id.toString()}
        renderItem={({item}) => (
          <View style={styles.viewRow}>
            
            <View style={styles.textCircle}>
              <TouchableOpacity onPress={() => handleNavigationStudents(item)}>
                <Text>{item.class_name} - {item.course_name}</Text>
              </TouchableOpacity>
            </View>

            <View style={[styles.viewRow, styles.actionCircle]}>

              <TouchableOpacity onPress={() => {setClassToEdit(item); openModalEdit({
                visible:true
              })}}>
                <MaterialIcons name="edit" size={37} color={colors.warning}/>
            </TouchableOpacity>

              <TouchableOpacity onPress={() => {setClassToDelete(item.class_id); openModalDelete({
                visible:true, 
                message: `Você deseja deletar a Turma: ${item.class_name} ?`, 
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
    width:"70%"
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