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
import SearchInput from "../components/searchInput/SearchInput";

export default function UserScreen ({navigation}) {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("")
  const [reload, setReload] = useState(0);
  const [modal, openModal] = useState({
    visible: false,
    type: "",
    message: ""
  })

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

  const[deleteUser, setDeleteUser] = useState(null)
  const[editUser, setEditUser] = useState(null)

  const getUsers = async () => {
    try {
      const response = await api.getUsers()
      setUsers(response.data.data)
    } 
    catch (error) {
      console.log("Erro na requisição:", error)
    }
  }

  const deleteUsers = async (user) => {
    try {
      await api.deleteUsers(user.user_id)

      openModal({
        visible: true,
        type: "success",
        message: response.data.message
      })

    } 
    catch (error) {
      openModal({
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

    const closeModal = () => {
        openModal({...modal, visible:false});
    }

    const closeModalDelete = () => {
      openModalDelete({...modalDelete, visible:false});
      setReload((prev) => prev + 1)
    }

    const closeModalEdit = () => {
      openModalEdit({...modalEdit, visible:false});
      setReload((prev) => prev + 1)
    }

    const filteredUsers = users.filter((user) => {
      return user.user_name.toLowerCase().includes(search.toLowerCase())
    })

  const toggleAdmin = async (user) => {
    try {
      const newType = user.user_type === "admin" ? "regular" : "admin";

      const response = await api.editUser(user.user_id, {user_type: newType})

      openModal({
        visible: true,
        type: "success",
        message: response.data.message
      })

      setReload((prev) => prev+1)
    } 
    catch(error) {
      console.log(error)

      openModal({
        visible: true,
        type: "error",
        message: error.response.data.message
      })

    }
  }

  useEffect(() => {
    getUsers();
  }, [reload])

  return(
    <MidOverlayDefault 
      navigation={navigation}
      title="Usuários Cadastrados ->"
      subtitle="Deseja adicionar um novo usuário ? -->"
      goWhere="Register"
      addButton = {true}
    >

    <ModalCustom
      modal={modal}
      firstIcon = "🌀"
      messageButton={"Ok"}
      onClose={() => closeModal()}
      topBorderColor={colors.primaryBlue}
    />

    <ModalCustom
      modal={modalDelete}
      messageButton={"Excluir"}
      onClose={() => closeModalDelete()}
      onConfirm={() => deleteUsers(deleteUser)}
      topBorderColor={colors.error}
      modalType="decisionModal"
    />

    <ModalCustom 
      modal={modalEdit}
      firstIcon="✏"
      messageButton="Atualizar Usuário"
      onClose={closeModalEdit}
      modalType="editUser"
      target={editUser}
      topBorderColor={colors.warning}
    />

    <SearchInput value={search} onChange={setSearch} page="Usuário -->"/>

    <View style={styles.container}>

      <View style={{flexDirection:"row", justifyContent:"space-between", marginLeft:"20%"}}>
        <Text>NOME</Text>
        <Text>ADMIN</Text>
        <Text>AÇÕES</Text>
      </View>
      
      <FlatList
        data={filteredUsers}
        keyExtractor={(item) => item.user_id.toString()}
        renderItem={({item}) => (
          <View style={styles.viewRow}>
            
            <View style={styles.textCircle}>
              <Text>{item.user_name}</Text>
            </View>

            <View style={styles.switchCircle}>
              <Switch
                trackColor={{false: colors.lightGray, true: colors.lightGray}}
                thumbColor={item.user_type === "admin" ? colors.primaryBlue : colors.black}
                ios_backgroundColor={colors.lightGray}
                onValueChange={() => toggleAdmin(item)}
                value={item.user_type === "admin"}
              />
            </View>

            <View style={[styles.viewRow, styles.switchCircle]}>

              <TouchableOpacity onPress={() => {setEditUser(item); openModalEdit(prev => ({...prev, visible:true}))}}>
                <MaterialIcons name="edit" size={37} color={colors.warning}/>
              </TouchableOpacity>

              <TouchableOpacity onPress={() => {setDeleteUser(item); openModalDelete({
                visible:true, 
                message: `Você deseja deletar o usuário:${item.user_name} ?`, 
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