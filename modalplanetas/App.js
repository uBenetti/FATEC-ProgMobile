import { useState } from "react";
import {
  View,
  Text,
  Button,
  StyleSheet,
  Modal,
  Image,
} from "react-native";

export default function App() {
  const [planetaSelecionado, setPlanetaSelecionado] = useState(null);

  const planetas = [
    {
      nome: "Terra",
      dias: "365 dias",
      descricao: "A Terra é o terceiro planeta do Sistema Solar.",
      imagem: require("./assets/Terra.jpg"),
    },

    {
      nome: "Vênus",
      dias: "225 dias",
      descricao: "Vênus é o segundo planeta do Sistema Solar.",
      imagem: require("./assets/Venus.jpg"),
    },

    {
      nome: "Marte",
      dias: "687 dias",
      descricao: "Marte é o quarto planeta do Sistema Solar.",
      imagem: require("./assets/Marte.jpg"),
    },
  ];

  return (
    <View style={estilos.app}>

      <Button
        title="Terra"
        onPress={() => setPlanetaSelecionado(planetas[0])}
      />

      <Button
        title="Vênus"
        onPress={() => setPlanetaSelecionado(planetas[1])}
      />

      <Button
        title="Marte"
        onPress={() => setPlanetaSelecionado(planetas[2])}
      />

      <Modal
        visible={planetaSelecionado !== null}
        animationType="slide"
        transparent={true}
      >
        <View style={estilos.modal}>

          {planetaSelecionado && (
            <>
              <Text style={estilos.titulo}>
                {planetaSelecionado.nome}
              </Text>

              <Image
                source={planetaSelecionado.imagem}
                style={estilos.imagem}
              />

              <Text style={estilos.texto}>
                {planetaSelecionado.dias}
              </Text>

              <Text style={estilos.texto}>
                {planetaSelecionado.descricao}
              </Text>

              <Button
                title="Fechar modal"
                onPress={() => setPlanetaSelecionado(null)}
              />
            </>
          )}

        </View>
      </Modal>

    </View>
  );
}

const estilos = StyleSheet.create({
  app: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 15,
  },

  modal: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "red",
    padding: 30,
  },

  titulo: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 20,
  },

  imagem: {
    width: 250,
    height: 250,
    margin: 20,
    resizeMode: "contain",
  },

  texto: {
    fontSize: 18,
    margin: 10,
    textAlign: "center",
  },
});