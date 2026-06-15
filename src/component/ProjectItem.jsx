import { useRouter } from "expo-router";
import { useState } from "react";
import { Button, Modal, Pressable, StyleSheet, Text, View } from "react-native";
import { SafeAreaProvider, SafeAreaView } from "react-native-safe-area-context";
import { useAuth } from "../provider/AuthProvider";
import { deleteProject } from "../services/projects";

export default function ProjectItem({ project }) {
  const router = useRouter();
  const [modalVisible, setModalVisible] = useState(false);
  const authContext = useAuth();

  const onDetailPress = () => {
    router.replace(`detail/${project.id}`);
  };

  const onDelete = async ()=>{
    await deleteProject({accessToken:authContext.accessToken, id:project.id })
  }
  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Modal
          animationType="slide"
          transparent={true}
          visible={modalVisible}
          onRequestClose={() => {
            Alert.alert("Modal has been closed.");
            setModalVisible(!modalVisible);
          }}
        >
          <View style={styles.centeredView}>
            <View style={styles.modalView}>
              <Text style={styles.modalText}>
                Êtes vous sur de vouloir supprimer le projet {project.name} ?
              </Text>
              <Text style={styles.modalText,{fontWeight: 100, paddingBottom: 20}}>(Cela est irréversible.)</Text>
              <View style={styles.modalButtonsContainer}>
                <Pressable
                  style={[styles.button, styles.buttonContinueDelete]}
                  onPress={() => {
                    onDelete();
                    setModalVisible(!modalVisible);

                  }}
                >
                  <Text style={styles.textStyle}>Supprimer</Text>
                </Pressable>
                <Pressable
                  style={[styles.button, styles.buttonCancel]}
                  onPress={() => setModalVisible(!modalVisible)}
                >
                  <Text style={styles.textStyle}>Annuler</Text>
                </Pressable>
              </View>
            </View>
          </View>
        </Modal>
        <Text style={styles.text}>{project.name}</Text>
        <View style={styles.buttonsContainer}>
          <Button title="Details" onPress={onDetailPress}></Button>
          <Pressable
            style={[styles.button, styles.buttonOpen]}
            onPress={() => setModalVisible(true)}
          >
            <Text style={styles.textStyle}>Supprimmer le projet</Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    display: "flex",
    justifyContent: "space-between",
    backgroundColor: "#ffd99d",
    paddingVertical: 50,
    paddingHorizontal: 10,
    gap: "10"
  },
  buttonsContainer: {
    gap: 10,
    flexDirection:"row"
  },
  text: {
    fontWeight: 600,
  },
  centeredView: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  modalView: {
    margin: 20,
    backgroundColor: "white",
    borderRadius: 20,
    padding: 35,
    alignItems: "center",
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  button: {
    borderRadius: 20,
    padding: 10,
    elevation: 2,
  },
  buttonOpen: {
    backgroundColor: "#ff0000",
  },
  buttonCancel: {
    backgroundColor: "#b8b8b8",
  },
  buttonContinueDelete: {
    backgroundColor: "#ab0000",
  },
  textStyle: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
  modalText: {
    marginBottom: 15,
    textAlign: "center",
  },
  modalButtonsContainer:{
    flexDirection: "row",
    gap: 30
  }
});
