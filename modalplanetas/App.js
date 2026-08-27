import { useState } from "react";

import {  View,  Text,  Button,  StyleSheet,  Modal,  Image,  ScrollView,  Pressable  } from "react-native";

export default function App() {
  const [planetaSelecionado, setPlanetaSelecionado] = useState(null);

  const planetas = [
    {
      nome: "Terra",
      dias: "365 dias",
      descricao:
        "A Terra é o terceiro planeta do Sistema Solar.",
      imagem: require("./assets/Terra.jpg"),
    },

    {
      nome: "Vênus",
      dias: "225 dias",
      descricao:
        "Vênus é o segundo planeta do Sistema Solar.",
      imagem: require("./assets/Venus.jpg"),
    },

    {
      nome: "Marte",
      dias: "687 dias",
      descricao:
        "Marte é o quarto planeta do Sistema Solar.",
      imagem: require("./assets/Marte.jpg"),
    },
  ];

  return (
    <View style={estilos.container}>
      <Text style={estilos.nome}>
        Pedro Benetti - 4ªDSM
      </Text>

      <Text style={estilos.titulo}>
        Sistema Solar
      </Text>

      <Text style={estilos.descricao}>
        Alguns dos planetas do Sistema Solar.
      </Text>

      <ScrollView contentContainerStyle={estilos.lista}>

        {planetas.map((planeta) => (

          <Pressable
            key={planeta.nome}
            style={estilos.card}
            onPress={() => setPlanetaSelecionado(planeta)}
          >

            <Image
              source={planeta.imagem}
              style={estilos.imagemCard}
            />

            <Text style={estilos.nomePlaneta}>
              {planeta.nome}
            </Text>

          </Pressable>

        ))}

      </ScrollView>

      <Modal
        visible={planetaSelecionado !== null}
        animationType="slide"
        transparent={true}
      >

        <View style={estilos.fundoModal}>

          <View style={estilos.modal}>

            {planetaSelecionado && (

              <>
                <Text style={estilos.tituloModal}>
                  {planetaSelecionado.nome}
                </Text>

                <Image
                  source={planetaSelecionado.imagem}
                  style={estilos.imagemModal}
                />

                <Text style={estilos.dias}>
                  Dias: {planetaSelecionado.dias}
                </Text>

                <Text style={estilos.descricaoModal}>
                  {planetaSelecionado.descricao}
                </Text>

                <Button
                  title="Fechar"
                  onPress={() => setPlanetaSelecionado(null)}
                />

              </>

            )}

          </View>

        </View>

      </Modal>

    </View>
  );
}

const estilos = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: "#101820",
    paddingTop: 60,
  },

  titulo: {
    fontSize: 32,
    fontWeight: "bold",
    color: "white",
    textAlign: "center",
  },

  descricao: {
    fontSize: 16,
    color: "white",
    textAlign: "center",
    marginTop: 10,
    marginBottom: 20,
  },

  lista: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 15,
    padding: 15,
  },

  card: {
    width: 150,
    height: 180,
    backgroundColor: "#1c2730",
    borderRadius: 15,
    alignItems: "center",
    justifyContent: "center",
  },

  imagemCard: {
    width: 110,
    height: 110,
    resizeMode: "contain",
  },

  nomePlaneta: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 10,
  },

  fundoModal: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.7)",
    justifyContent: "center",
    alignItems: "center",
  },

  modal: {
    width: "85%",
    backgroundColor: "white",
    borderRadius: 20,
    padding: 25,
    alignItems: "center",
  },

  tituloModal: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 15,
  },

  imagemModal: {
    width: 220,
    height: 220,
    resizeMode: "contain",
  },

  dias: {
    fontSize: 20,
    fontWeight: "bold",
    marginTop: 15,
  },

  descricaoModal: {
    fontSize: 16,
    textAlign: "center",
    marginVertical: 20,
  },

  nome:{
    fontSize: 20,
    fontWeight: "bold",
    color: "blue",
    textAlign: "center",
  }

});
