import {
  ImageBackground,
  TouchableOpacity,
  View,
  Text,
  TextInput,
  Alert,
  StyleSheet,
  Modal,
  KeyboardAvoidingView,
  Platform
} from "react-native";
import colors from "../../theme/colors";
import api from "../../services/api";
import { useEffect, useState } from "react";
import { useFonts, ChakraPetch_400Regular, ChakraPetch_600SemiBold,
  ChakraPetch_700Bold } from "@expo-google-fonts/chakra-petch";

export default function ModalCustom({modal, firstIcon, iconError = "❌", messageButton, onClose, modalType = "text", topBorderColor = "", onConfirm, target=null}) {

    const [pass, setNewPass] = useState({user_password: "", password: ""})
    const [userToEdit, setUserToEdit] = useState({user_cpf: "", user_email: "", user_name: ""})
    const [courseToEdit, setCourseToEdit] = useState({course_name: ""})
    const [classToEdit, setClassToEdit] = useState({class_name: ""})
    const [studentToEdit, setStudentToEdit] = useState({student_cpf: "", student_name: "", fk_class_id: ""})
    const [incidentToEdit, setIncidentToEdit] = useState({incident_type: "", incident_description: ""})
    const [mensagem, setMensagem] = useState("");
    const [tipoMensagem, setTipoMensagem] = useState(""); 

    const [fontsLoaded] = useFonts({
        ChakraPetch_400Regular,
        ChakraPetch_600SemiBold,
        ChakraPetch_700Bold
    });

    useEffect(() => {
        if (modalType === "editUser" && target) {
            setUserToEdit({
                user_name: target.user_name ?? "",
                user_cpf: target.user_cpf ?? "",
                user_email: target.user_email ?? ""
            });
        }
        else if(modalType === "editCourse" && target){
            setCourseToEdit({
                course_name: target.course_name ?? ""
            })
        }
        else if(modalType === "editClass" && target) {
            setClassToEdit({
                class_name: target.class_name ?? ""
            })
        }
        else if(modalType === "editStudent" && target) {
            setStudentToEdit({
                student_name: target.student_name ?? "",
                student_cpf: target.student_cpf ?? "",
                fk_class_id: target.fk_class_id ?? ""
            })
        }
        else if(modalType === "editIncident" && target) {
            setIncidentToEdit({
                incident_type: target.incident_type ?? "",
                incident_description: target.incident_description ?? "",
            })
        }
        
    }, [target]);

    if (!fontsLoaded) {
        return null;
    }

  if(modalType === "text") {
        return(
            <Modal
            visible={modal.visible}
            transparent={true}
            animationType="fade"
            >
            <View style={styles.overlayModal}> 
                <View style={styles.modalContainer}> 

                    <View style={[styles.topBorder, {backgroundColor: modal.type === "success" ? topBorderColor || colors.success : colors.error}]}/> 

                    <Text style={styles.icon}>
                        {modal.type === "success" ? firstIcon || "📧" : iconError || "❌"}
                    </Text>

                    <Text style={styles.message}>
                        {modal.message}
                    </Text>

                    <TouchableOpacity style={styles.buttonModal} onPress={onClose}>
                        <Text style={styles.buttonModalText}>{messageButton}</Text>
                    </TouchableOpacity>

                </View>
            </View>
        </Modal>
        )
  }
  else if(modalType === "firstAuthPass") {

    function onChange(name, value) {
        setNewPass({ ...pass, [name]: value });
    }

    async function newPass(){
        try {
            const response = await api.attPass({user_password: pass.user_password, password: pass.password});
            
            setMensagem(response.data.message);
            setTipoMensagem("sucesso");

            setTimeout(() => {
                setMensagem("")
            }, 3000);

            setTimeout(() => {
                onClose()
            }, 2000);

        } catch (error) {
            
            setMensagem(error.response.data.message || "Erro interno do servidor");
            setTipoMensagem("erro");

            setTimeout(() => {
                setMensagem("")
            }, 5000);

            console.log(error.response.data.message);
        }
    }

    return(
        <Modal
            visible={modal.visible}
            transparent={true}
            animationType="fade"
            >
            <View style={styles.overlayModal}> 
                <View style={styles.modalContainer}> 

                    <View style={[styles.topBorder, {backgroundColor: topBorderColor}]}/> 

                    <Text style={styles.icon}>
                        {firstIcon}
                    </Text>

                    <View>
                        <Text style={styles.firstTextModal}>Bem-vindo ao CEI !</Text>
                        <Text style={styles.secTextModal}>Escolha uma nova senha inesquecível !!</Text>
                    </View>

                    {mensagem !== "" && (
                        <View style={[styles.boxMensagem, tipoMensagem === "erro" ? styles.erroBox : styles.sucessoBox]}>
                            <Text style={styles.textMensagem}>
                                {mensagem}
                            </Text>
                        </View>
                    )}

                    <TextInput
                        style={styles.input}
                        placeholder="Senha Atual ( Enviada por EMAIL 📧)"
                        placeholderTextColor={colors.gray}
                        value={pass.password}
                        onChangeText={(value) => onChange("password", value)}
                    />

                    <TextInput
                        style={styles.input}
                        placeholder="Digite uma nova senha"
                        placeholderTextColor={colors.gray}
                        value={pass.user_password}
                        onChangeText={(value) => onChange("user_password", value)}
                    />

                    <TouchableOpacity style={styles.buttonModal} onPress={newPass}>
                        <Text style={styles.buttonModalText}>{messageButton}</Text>
                    </TouchableOpacity>

                </View>
            </View>
        </Modal>
    )
  }
  else if(modalType === "decisionModal") {
    return(
        <Modal
        visible={modal.visible}
        transparent={true}
        animationType="fade"
        >
        <View style={styles.overlayModal}> 
            <View style={styles.modalContainer}> 

                <View style={[styles.topBorder, {backgroundColor: modal.type === "success" ? topBorderColor || colors.success : colors.error}]}/> 

                <Text style={styles.icon}>
                    {firstIcon ? firstIcon : "🗑"}
                </Text>

                <Text style={styles.message}>
                    {modal.message}
                </Text>

                <View style={{flexDirection:"row", gap:10}}>
                    <TouchableOpacity style={[styles.buttonModal, {backgroundColor: colors.error, width:"40%"}]} onPress={onClose}>
                        <Text style={[styles.buttonModalText, {textAlign:"center"}]}>Fechar</Text>
                    </TouchableOpacity>

                    <TouchableOpacity style={[styles.buttonModal, {backgroundColor: colors.success, width:"40%", }]} onPress={onConfirm}>
                        <Text style={[styles.buttonModalText, {textAlign:"center"}]}>{messageButton}</Text>
                    </TouchableOpacity>
                </View>
            </View>
        </View>
    </Modal>
    )
  }
  else if(modalType === "editUser") {

    function onChangeEditUser(name, value) {
        setUserToEdit({ ...userToEdit, [name]: value });
    }


    const dataToSend = {
        user_name: userToEdit.user_name || target?.user_name || "", 
        user_cpf: userToEdit.user_cpf || target?.user_cpf || "",
        user_email: userToEdit.user_email || target?.user_email || ""
    }

    async function editUser(){
        try {
            const response = await api.editUser(target.user_id, dataToSend);
            
            setMensagem(response.data.message);
            setTipoMensagem("sucesso");

            setTimeout(() => {
                setMensagem("")
            }, 3000);

            setTimeout(() => {
                onClose()
            }, 2000);

        } catch (error) {
            
            setMensagem(error.response.data.message || "Erro interno do servidor");
            setTipoMensagem("erro");

            setTimeout(() => {
                setMensagem("")
            }, 5000);

            console.log(error.response.data.message);
        }
    }

    async function handleResetPass() {
        try {
            const response = await api.resetPass(target.user_id)

            setMensagem(response.data.message)
            setTipoMensagem("sucesso")

            setTimeout(() => {
                setMensagem("")
            }, 3000);

            setTimeout(() => {
                onClose()
            }, 2000);

        } catch (error) {
            setMensagem(error.response?.data?.message || "Erro")
            setTipoMensagem("erro")

            setTimeout(() => {
                setMensagem("")
            }, 5000);

        }
    }

    return(
        <Modal
            visible={modal.visible}
            transparent={true}
            animationType="fade"
            >
            <KeyboardAvoidingView
                style={styles.overlayModal}
                behavior={Platform.OS === "ios" ? "padding" : "height"}
            >
                <View style={styles.modalContainer}> 

                    <View style={[styles.topBorder, {backgroundColor: topBorderColor}]}/> 

                    <Text style={styles.icon}>
                        {firstIcon}
                    </Text>

                    <View>
                        <Text style={styles.firstTextModal}>Editar o usuário:</Text>
                        <Text style={styles.secTextModal}>{userToEdit.user_name ?? ""}</Text>
                    </View>

                    {mensagem !== "" && (
                        <View style={[styles.boxMensagem, tipoMensagem === "erro" ? styles.erroBox : styles.sucessoBox]}>
                            <Text style={styles.textMensagem}>
                                {mensagem}
                            </Text>
                        </View>
                    )}

                    <TextInput
                        style={styles.input}
                        placeholder={userToEdit.user_cpf}
                        placeholderTextColor={colors.gray}
                        value={userToEdit.user_cpf}
                        onChangeText={(value) => onChangeEditUser("user_cpf", value)}
                    />
                    <View style={{flexDirection:"row", width:"50%", justifyContent:"center", gap:"2%"}}>
                        <TextInput
                            style={styles.input}
                            placeholder="Resetar Senha -->"
                            placeholderTextColor={colors.gray}
                            editable={false}
                        />
                        <TouchableOpacity style={[styles.buttonModal, {justifyContent:"center", borderRadius:15}]} onPress={() => handleResetPass()}>
                            <Text style={styles.buttonModalText}>Nova Senha</Text>
                        </TouchableOpacity>
                    </View>

                    <TextInput
                        style={styles.input}
                        placeholder={userToEdit.user_name}
                        placeholderTextColor={colors.gray}
                        value={userToEdit.user_name}
                        onChangeText={(value) => onChangeEditUser("user_name", value)}
                    />
                    
                    <TextInput
                        style={styles.input}
                        placeholder={userToEdit.user_email}
                        placeholderTextColor={colors.gray}
                        value={userToEdit.user_email}
                        onChangeText={(value) => onChangeEditUser("user_email", value)}
                    />
                    

                    <TouchableOpacity style={styles.buttonModal} onPress={editUser}>
                        <Text style={styles.buttonModalText}>{messageButton}</Text>
                    </TouchableOpacity>

                </View>
            </KeyboardAvoidingView>
        </Modal>
    )
  }
  else if(modalType === "editCourse") {
    function onChangeEditCourse(name, value) {
        setCourseToEdit({ ...courseToEdit, [name]: value });
    }

    const dataToSend = {
        course_name: courseToEdit.course_name || target?.course_name || "", 
    }

    async function editCourse(){
        try {
            const response = await api.editCourse(target.course_id, dataToSend);
            
            setMensagem(response.data.message);
            setTipoMensagem("sucesso");

            setTimeout(() => {
                setMensagem("")
            }, 3000);

            setTimeout(() => {
                onClose()
            }, 2000);

        } catch (error) {
            
            setMensagem(error.response.data.message || "Erro interno do servidor");
            setTipoMensagem("erro");

            setTimeout(() => {
                setMensagem("")
            }, 5000);

            console.log(error.response.data.message);
        }
    }


    return(
        <Modal
            visible={modal.visible}
            transparent={true}
            animationType="fade"
            >
            <KeyboardAvoidingView
                style={styles.overlayModal}
                behavior={Platform.OS === "ios" ? "padding" : "height"}
            >
                <View style={styles.modalContainer}> 

                    <View style={[styles.topBorder, {backgroundColor: topBorderColor}]}/> 

                    <Text style={styles.icon}>
                        {firstIcon}
                    </Text>

                    <View>
                        <Text style={styles.firstTextModal}>Editar o Curso:</Text>
                        <Text style={styles.secTextModal}>{courseToEdit.course_name ?? ""}</Text>
                    </View>

                    {mensagem !== "" && (
                        <View style={[styles.boxMensagem, tipoMensagem === "erro" ? styles.erroBox : styles.sucessoBox]}>
                            <Text style={styles.textMensagem}>
                                {mensagem}
                            </Text>
                        </View>
                    )}

                    <TextInput
                        style={styles.input}
                        placeholder={courseToEdit.course_name}
                        placeholderTextColor={colors.gray}
                        value={courseToEdit.course_name}
                        onChangeText={(value) => onChangeEditCourse("course_name", value)}
                    />                  

                    <TouchableOpacity style={styles.buttonModal} onPress={editCourse}>
                        <Text style={styles.buttonModalText}>{messageButton}</Text>
                    </TouchableOpacity>

                </View>
            </KeyboardAvoidingView>
        </Modal>
    )
  }
  else if(modalType === "editClass") {
    function onChangeEditClass(name, value) {
        setClassToEdit({ ...classToEdit, [name]: value });
    }

    const dataToSend = {
        class_name: classToEdit.class_name || target?.class_name || "", 
    }

    async function editClass(){
        try {
            const response = await api.editClass(target.class_id, dataToSend);
            
            setMensagem(response.data.message);
            setTipoMensagem("sucesso");

            setTimeout(() => {
                setMensagem("")
            }, 3000);

            setTimeout(() => {
                onClose()
            }, 2000);

        } catch (error) {
            
            setMensagem(error.response.data.message || "Erro interno do servidor");
            setTipoMensagem("erro");

            setTimeout(() => {
                setMensagem("")
            }, 5000);

            console.log(error.response.data.message);
        }
    }


    return(
        <Modal
            visible={modal.visible}
            transparent={true}
            animationType="fade"
            >
            <KeyboardAvoidingView
                style={styles.overlayModal}
                behavior={Platform.OS === "ios" ? "padding" : "height"}
            >
                <View style={styles.modalContainer}> 

                    <View style={[styles.topBorder, {backgroundColor: topBorderColor}]}/> 

                    <Text style={styles.icon}>
                        {firstIcon}
                    </Text>

                    <View>
                        <Text style={styles.firstTextModal}>Editar a Turma:</Text>
                        <Text style={styles.secTextModal}>{classToEdit.class_name ?? ""}</Text>
                    </View>

                    {mensagem !== "" && (
                        <View style={[styles.boxMensagem, tipoMensagem === "erro" ? styles.erroBox : styles.sucessoBox]}>
                            <Text style={styles.textMensagem}>
                                {mensagem}
                            </Text>
                        </View>
                    )}

                    <TextInput
                        style={styles.input}
                        placeholder={classToEdit.class_name}
                        placeholderTextColor={colors.gray}
                        value={classToEdit.class_name}
                        onChangeText={(value) => onChangeEditClass("class_name", value)}
                    />                  

                    <TouchableOpacity style={styles.buttonModal} onPress={editClass}>
                        <Text style={styles.buttonModalText}>{messageButton}</Text>
                    </TouchableOpacity>

                </View>
            </KeyboardAvoidingView>
        </Modal>
    )
  }
  else if(modalType === "editStudent") {
    function onChangeEditStudent(name, value) {
        setStudentToEdit({ ...studentToEdit, [name]: value });
    }

    const dataToSend = {
        student_name: studentToEdit.student_name || target?.student_name || "", 
        student_cpf: studentToEdit.student_cpf || target?.student_cpf || "", 
        fk_class_id: studentToEdit.fk_class_id || target?.fk_class_id || "", 
    }

    async function editStudent(){
        try {
            console.log(dataToSend)
            const response = await api.editAlunos(target.student_id, dataToSend);
            
            setMensagem(response.data.message);
            setTipoMensagem("sucesso");

            setTimeout(() => {
                setMensagem("")
            }, 3000);

            setTimeout(() => {
                onClose()
            }, 2000);

        } catch (error) {
            
            setMensagem(error.response.data.message || "Erro interno do servidor");
            setTipoMensagem("erro");

            setTimeout(() => {
                setMensagem("")
            }, 5000);

            console.log(error.response.data.message);
        }
    }


    return(
        <Modal
            visible={modal.visible}
            transparent={true}
            animationType="fade"
            >
            <KeyboardAvoidingView
                style={styles.overlayModal}
                behavior={Platform.OS === "ios" ? "padding" : "height"}
            >
                <View style={styles.modalContainer}> 

                    <View style={[styles.topBorder, {backgroundColor: topBorderColor}]}/> 

                    <Text style={styles.icon}>
                        {firstIcon}
                    </Text>

                    <View>
                        <Text style={styles.firstTextModal}>Editar o Aluno:</Text>
                        <Text style={styles.secTextModal}>{studentToEdit.student_name ?? ""}</Text>
                    </View>

                    {mensagem !== "" && (
                        <View style={[styles.boxMensagem, tipoMensagem === "erro" ? styles.erroBox : styles.sucessoBox]}>
                            <Text style={styles.textMensagem}>
                                {mensagem}
                            </Text>
                        </View>
                    )}

                    <TextInput
                        style={[styles.input, {height:"20%"}]}
                        placeholder="A foto de aluno aparecerá aqui"
                        placeholderTextColor={colors.gray}
                        editable={false}
                    />  

                    <TextInput
                        style={styles.input}
                        placeholder={studentToEdit.student_cpf}
                        placeholderTextColor={colors.gray}
                        value={studentToEdit.student_cpf}
                        maxLength={11}
                        onChangeText={(value) => onChangeEditStudent("student_cpf", value)}
                    />  

                    <TextInput
                        style={styles.input}
                        placeholder={studentToEdit.student_name}
                        placeholderTextColor={colors.gray}
                        value={studentToEdit.student_name}
                        onChangeText={(value) => onChangeEditStudent("student_name", value)}
                    />  

                    <TextInput
                        style={styles.input}
                        placeholder={studentToEdit.fk_class_id.toString()}
                        placeholderTextColor={colors.gray}
                        value={studentToEdit.fk_class_id.toString()}
                        onChangeText={(value) => onChangeEditStudent("fk_class_id", value)}
                    />  
                
                    <TouchableOpacity style={styles.buttonModal} onPress={editStudent}>
                        <Text style={styles.buttonModalText}>{messageButton}</Text>
                    </TouchableOpacity>

                </View>
            </KeyboardAvoidingView>
        </Modal>
    )
  }
  else if(modalType === "editIncident") {
    function onChangeEditIncident(name, value) {
        setIncidentToEdit({ ...incidentToEdit, [name]: value });
    }

    const dataToSend = {
        incident_type: incidentToEdit.incident_type || target?.incident_type || "", 
        incident_description: incidentToEdit.incident_description || target?.incident_description || "", 
    }

    async function editIncident(){
        try {
            console.log(dataToSend)
            const response = await api.editIncidents(target.incident_id, dataToSend);
            
            setMensagem(response.data.message);
            setTipoMensagem("sucesso");

            setTimeout(() => {
                setMensagem("")
            }, 3000);

            setTimeout(() => {
                onClose()
            }, 2000);

        } catch (error) {
            
            setMensagem(error.response.data.message || "Erro interno do servidor");
            setTipoMensagem("erro");

            setTimeout(() => {
                setMensagem("")
            }, 5000);

            console.log(error.response.data.message);
        }
    }


    return(
        <Modal
            visible={modal.visible}
            transparent={true}
            animationType="fade"
            >
            <KeyboardAvoidingView
                style={styles.overlayModal}
                behavior={Platform.OS === "ios" ? "padding" : "height"}
            >
                <View style={styles.modalContainer}> 

                    <View style={[styles.topBorder, {backgroundColor: topBorderColor}]}/> 

                    <Text style={styles.icon}>
                        {firstIcon}
                    </Text>

                    <View>
                        <Text style={styles.firstTextModal}>Editar a Ocorrência:</Text>
                        <Text style={styles.secTextModal}>{target?.incident_id ?? ""}</Text>
                    </View>

                    {mensagem !== "" && (
                        <View style={[styles.boxMensagem, tipoMensagem === "erro" ? styles.erroBox : styles.sucessoBox]}>
                            <Text style={styles.textMensagem}>
                                {mensagem}
                            </Text>
                        </View>
                    )}

                    <TextInput
                        style={styles.input}
                        placeholder={incidentToEdit.incident_type}
                        placeholderTextColor={colors.gray}
                        value={incidentToEdit.incident_type}
                        maxLength={50}
                        onChangeText={(value) => onChangeEditIncident("incident_type", value)}
                    />  

                    <TextInput
                        style={styles.input}
                        placeholder={incidentToEdit.incident_description}
                        placeholderTextColor={colors.gray}
                        value={incidentToEdit.incident_description}
                        onChangeText={(value) => onChangeEditIncident("incident_description", value)}
                    />  
                
                    <TouchableOpacity style={styles.buttonModal} onPress={editIncident}>
                        <Text style={styles.buttonModalText}>{messageButton}</Text>
                    </TouchableOpacity>

                </View>
            </KeyboardAvoidingView>
        </Modal>
    )
  }
}

const styles = StyleSheet.create({
  overlayModal: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "center",
    alignItems: "center"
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

  firstTextModal: {
        fontSize: 30,
        marginTop: 10,
        color: colors.black,
        fontFamily:"ChakraPetch_600SemiBold",
        textAlign:"center"
},
 
  secTextModal: {
    fontSize: 15,
    marginTop: 3,
    color: colors.black,
    fontFamily:"ChakraPetch_400Regular",
    textAlign:"center"
  },

  erroBox: {
      backgroundColor: colors.error,
  },

  sucessoBox: {
      backgroundColor: colors.success,
  },
  
  topBorder: {
      width: "100%",
      height: 5,
      borderTopLeftRadius: 10,
      borderTopRightRadius: 10,
      position: "absolute",
      top: 0,
      left: 0
  },

  icon: {
      fontSize: 40,
      marginBottom: 10
  },

  modalContainer: {
      width: "80%",
      backgroundColor: colors.white,
      borderRadius: 10,
      padding: 20,
      alignItems: "center",
      elevation: 5
  },

  message: {
      textAlign: "center",
      marginBottom: 20
  },

  buttonModal: {
      backgroundColor: colors.primaryBlue,
      paddingVertical: 10,
      paddingHorizontal: 25,
      borderRadius: 5,
      marginTop: 30
  },

  buttonModalText: {
      color: "#fff",
      fontWeight: "bold"
  },

  input: {
    width: '95%',
    borderWidth: 1,
    marginTop: 30,
    paddingHorizontal: 10,
    paddingVertical: 18,
    backgroundColor: colors.white,
    borderRadius:20,
  },
})